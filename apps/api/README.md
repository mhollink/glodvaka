# GLÓÐVAKA API

The PHP API stores cloud progression as JSON documents. Authentication is delegated to Firebase Auth.
Only the `public/` directory is a web document root.

## Development

Requirements: PHP 8.3 with PDO MySQL and Composer 2. Install dependencies:

```bash
composer install
composer verify
```

`composer verify` validates Composer configuration, runs the database-independent PHPUnit suite and performs PHPStan
analysis. Integration tests run separately using the real MariaDB schema, without contacting Firebase.

### MariaDB integration tests

Use a dedicated database named `glodvaka_test` (or another name ending in `_test`). Never use production or preproduction
database credentials. The account must have permission to apply migrations and read/write the test tables.

Example using a local MariaDB instance with the test database and user already created:

```bash
DB_HOST=127.0.0.1 DB_PORT=3306 DB_DATABASE=glodvaka_test \
  DB_USERNAME=glodvaka_test DB_PASSWORD=test-password \
  php -d variables_order=EGPCS vendor/bin/phinx migrate

GLODVAKA_TEST_DB_DSN='mysql:host=127.0.0.1;port=3306;dbname=glodvaka_test;charset=utf8mb4' \
  GLODVAKA_TEST_DB_USER=glodvaka_test GLODVAKA_TEST_DB_PASSWORD=test-password \
  composer test:integration
```

The tests use randomly named identities and remove only their own rows. Missing or non-test connection configuration
fails the integration suite instead of silently skipping it. Automated tests substitute the Firebase token verifier at
the dependency boundary; real Firebase sign-in and token verification should still be covered by deployment smoke tests.

## Configuration and deployment

`composer build` creates `dist/`, with production Composer dependencies and an optimized autoloader.
It includes the migration files, the example environment file and public entry point, but never copies the real `.env`.

Production release layout (FTP paths):

```text
/public_html/api/
  .env                      # created and maintained on the server
  .htaccess                 # deny direct access to private project files
  composer.json
  composer.lock
  phinx.php
  migrations/
  src/
  vendor/
  public/
    .htaccess
    index.php
```

Configure `api.glodvaka.com` to use `/public_html/api/public/` as its document root. On Apache 2.4 the supplied
.htaccess files require authorization and rewrite overrides to be enabled (AuthConfig and FileInfo). The project-root
file denies access to files outside public/, and public/.htaccess grants access to the actual API routes. Prefer a project
directory outside the primary site's public web root if your hosting configuration permits it. Verify that private
files, in particular .env, are not accessible through the primary domain or the API subdomain before release.

Create the server-side .env from .env.example, with the production Firebase project ID, database credentials and allowed
CORS origins. Set APP_DEBUG=false. Use a separate database and separate configuration for preproduction. Do not copy
production credentials to preproduction or GitHub Actions.

### CI/CD

Pull requests and pushes to main run the frontend checks and the reusable PHP API validation workflow in parallel.
The API workflow installs dependencies, runs unit tests and PHPStan, migrates a fresh MariaDB service, and runs the HTTP
integration tests, and verifies that the production distribution builds. It uses no production secrets.

Tag releases and manual production deployments reuse the same checks, package the production API distribution, then run
the existing frontend validation. Only after both have passed does the production job publish the API via FTPS to
`/public_html/api/`, verify `https://api.glodvaka.com/v1/health`, and publish the frontend to `/public_html/play/`.

The production environment reuses the existing `FTP_HOST`, `FTP_USER` and `FTP_PASSWORD` secrets. Also configure
the four frontend Firebase values in the production environment secrets: `VITE_FIREBASE_API_KEY`,
`VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID`. These browser configuration
values are included in the frontend bundle; never use Firebase Admin credentials or database credentials here.
The workflow sets `VITE_API_BASE_URL` to `https://api.glodvaka.com/v1`. Its Firebase project must match the server
configuration. The API has its own
FTP synchronization state file and does not clean the server directory or upload .env. Keep the existing server-side
configuration and do not enable dangerous-clean-slate.

Production migrations remain an intentional server-side operator step. The CI runner must not connect to production
MariaDB. Before deploying a release with a schema change, back up the database, review the migrations and run
`composer db:migrate` from the API project root on the server (or run the equivalent Phinx command using the same
secured database configuration). Coordinate any schema changes that cannot safely coexist with the running API.
For the initial cloud save release, the four migrations must already be applied.

After deployment, the public health endpoint checks that the PHP application starts; it does not verify database
connectivity or the real Firebase authentication flow. Perform an authenticated save/read smoke test using a dedicated
test account.

## Account deletion requests

Self-service deletion is not yet available. Players may contact contact@glodvaka.com. Verify the requester's identity,
coordinate removal of the requested cloud records, and ask the player to sign out of all devices before deletion.
For full account deletion, remove the Firebase account and invalidate its sessions. The API currently validates
Firebase ID tokens without a separate revocation lookup, so an already-issued valid token can remain usable until it
expires. Wait until it can no longer be accepted before removing the associated GLÓÐVAKA user record, whose foreign
keys cascade to identities, saves and backups. Verify the removal. Do not request passwords or ID tokens by email.

## Patreon account linking

Register an OAuth v2 client with the exact callback URI
`https://api.glodvaka.com/v1/patreon/callback` for production. Configure the
server-side environment (never Vite or GitHub repository contents):

- `PATREON_CLIENT_ID` and `PATREON_CLIENT_SECRET`
- `PATREON_REDIRECT_URI`: the registered API callback
- `PATREON_RETURN_URI`: a fixed HTTPS frontend URL without query/fragment, e.g.
  `https://play.glodvaka.com/`

Apply the Patreon OAuth state migration before using the endpoints. Missing
OAuth credentials do not disable existing Firebase authentication, saves,
connection lookup or disconnect.

The frontend must initiate `POST /v1/patreon/connect` with its existing Firebase
Bearer token **and** `credentials: 'include'`. The response contains only an
authorization URL. The browser receives a separate Secure, HttpOnly,
SameSite=Lax, host-only cookie (valid for ten minutes). Navigate the same browser
to the returned URL. The Patreon callback requires that cookie and its matching
unexpired, single-use state; it never requires or accepts a Firebase identity
from query parameters.

Use HTTPS on the frontend and API within the same site during browser testing.
A plain HTTP or cross-site localhost frontend may not be able to set this cookie;
use separate HTTPS development hosts and OAuth client configuration. Test installed
PWA behavior too, since an external browser with a separate cookie store will
not possess the initiating browser's cookie.

The API callback redirects to the configured frontend URL with a single
`patreon` result parameter: `connected`, `cancelled`, `invalid_state`,
`invalid_callback`, `already_connected`, or `provider_error`. The client
should display appropriate feedback, remove the parameter, then fetch
`GET /v1/patreon` to determine the actual current connection. A connect start
can also return a 409 (already connected) or 503 (OAuth configuration missing).

Player access tokens and refresh tokens are not stored. Membership verification is
not implemented by account linking. Keep API debug disabled in production, and
configure web server/proxy logging to omit the query string of the public
callback, which can contain one-time authorization codes and state values.
The integration suite replaces the HTTP transport and does not contact Patreon.

## Patreon campaign membership synchronization

Account linking still uses only the player's identity and does not retain player
OAuth tokens. Campaign synchronization instead uses the creator credentials,
independently of GLÓÐVAKA accounts. It saves only Patreon user/member IDs,
patron status, currently entitled tier IDs and server verification times.

Configure the following additional **server-side** values:

- `PATREON_CAMPAIGN_ID`: ID of the GLÓÐVAKA Patreon campaign.
- `PATREON_REGULAR_TIER_ID` and `PATREON_EARLY_SUPPORTER_TIER_ID`: the distinct
  numeric IDs of the two eligible tiers. Use IDs, not prices or names.
- `PATREON_CREATOR_TOKEN_FILE`: absolute path to the creator credential file.
  Place it in a dedicated directory outside **all** web document roots and
  deployment directories. The directory must have permissions `0700` and the
  JSON file `0600`, owned by the account running the synchronization process.

```json
{
  "access_token": "REPLACE_WITH_CREATOR_ACCESS_TOKEN",
  "refresh_token": "REPLACE_WITH_CREATOR_REFRESH_TOKEN"
}
```

The creator token needs access to the campaign member list (`campaigns.members`).
The creator client ID and secret are the existing `PATREON_CLIENT_ID` and
`PATREON_CLIENT_SECRET`.

A successful run prints the number of campaign members synchronized, not their
identities or credentials. Verify the two tables `patreon_memberships` and
`patreon_membership_sync` using your database administration tools. Rows are
independent of game accounts. A missing member can only be concluded from a
complete successful snapshot; a failed refresh preserves the previous snapshot
and timestamp.

After the manual test succeeds, configure a cron job every 15 minutes using the
absolute path to the deployed script and your host's PHP CLI executable
(compatible with the API's PHP version). Check cron errors. The same lock file
must be shared by all synchronization processes on this deployment. If Patreon
rejects the creator access token with HTTP 401, the job attempts one refresh,
atomically writes the replacement token pair, and tries again. If refreshing or
saving rotated credentials fails, investigate and, if necessary, replace the
private credential file with a current pair from the Patreon developer portal
while synchronization is stopped.

A complete snapshot replaces only the configured campaign's rows in a single
database transaction. Missing members are removed only after complete pagination.
No account connection or game save is modified. This is the data foundation;
game entitlement endpoints, webhook processing, on-demand refresh and frontend
membership state are subsequent changes.
