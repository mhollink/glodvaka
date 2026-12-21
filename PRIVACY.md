# GLÓÐVAKA Privacy Notice

**Last updated: 21 December 2026**

GLÓÐVAKA is an offline-first, single-player idle role-playing game. Privacy and the ability to play without an internet
connection are important design principles of the game.

This notice explains what information is stored on your device, what is processed when you use optional accounts and
cloud saves, what information is shared with our service providers, and how you can manage your data.

## 1. Who is responsible for your data?

GLÓÐVAKA is an independently developed game. Its operator and data controller is **[FULL LEGAL NAME]**, based in the
Netherlands.

For privacy questions, requests or objections, please contact [contact@glodvaka.com](mailto:contact@glodvaka.com). Please do not include
sensitive personal information in public GitHub issues.

The game's source code is available at [github.com/mhollink/glodvaka](https://github.com/mhollink/glodvaka).

## 2. Local gameplay and storage

GLÓÐVAKA does not require an account to play. Your character, skills, equipment, inventory, bank, active activities and
saved progress are stored locally in your browser using IndexedDB. This information is used to operate the game and
calculate your progression, including while you are away.

The progressive web application (PWA) also caches application files and assets on your device so that the game can be
played offline after the necessary files have been downloaded. Your analytics preference is stored locally so that your
choice can be remembered.

Your save files are not uploaded to our analytics provider. If you choose to use an account and cloud synchronization,
your progression is also stored on the GLÓÐVAKA server as described below. You can continue playing locally without
an account or an internet connection.

Local data remains on your device until it is removed or replaced, for example when you reset the game, clear the
application's site data, or your browser removes stored data. Clearing site data can permanently delete your saved
progress and reset your analytics preference.

These storage mechanisms are used to provide the requested game functionality and remember your choices, not to create
an advertising profile.

## 3. Optional accounts and cloud synchronization

### Authentication

You can create an optional account using an email address and password, or sign in with Google. We use Firebase
Authentication, provided by Google, for registration, sign-in, email verification, password reset and session management.

Firebase processes the information needed for authentication, such as your email address, account identifier, sign-in
credentials and technical information including IP addresses and browser information. When signing in with Google,
basic profile information, such as your display name and email address, may also be available to the game. Your password
is managed by Firebase Authentication and is not stored in the GLÓÐVAKA game-save database.

The browser stores authentication session information to keep you signed in. For authenticated requests, the GLÓÐVAKA
API receives and verifies a Firebase ID token and uses the Firebase account identifier to identify your internal
GLÓÐVAKA account. We store the mapping between the authentication provider's identifier and the internal account ID.

### Cloud saves and backups

When you associate your local progression with an account, the GLÓÐVAKA API stores a copy of your game save in our
database. This includes your gameplay progression, inventory, bank, equipment, skills, quests, in-game location,
current activities and other information contained in the save. We also store:

- Your internal account ID and the associated authentication provider identifier.
- Save identifiers, schema versions and revision numbers.
- Device identifiers and device names used for synchronization and save comparison.
- Creation and update timestamps for accounts, saves and backup records.
- Copies of previous or discarded progression, retained for conflict resolution and recovery.

These records are used to synchronize progression, avoid conflicting updates, let you continue on another device and
recover previously discarded progression. The game remains single-player; your saves are not made publicly available
to other players. Cloud saves are stored in the GLÓÐVAKA database, not in Firebase or PostHog.

If you play offline, the game stores progression locally and attempts to synchronize eligible changes when you reconnect.
When independent local and cloud saves exist, you can choose which progression to continue. Backup copies can be
created when resolving a conflict or restoring previous progression.

Signing out does not delete your account, cloud saves or local progression. Disabling gameplay analytics does not disable
account authentication or cloud synchronization.

### Requesting deletion

Self-service deletion of accounts and cloud saves is not currently available. You may request deletion of your cloud
progression and backups, or deletion of your account and its associated cloud data, by emailing
[contact@glodvaka.com](mailto:contact@glodvaka.com) from the address associated with your account, where possible.
We may need to verify your identity before processing the request. Do not include your password, authentication token
or complete game save in your email.

We will explain the effect of deleting cloud data or an account before carrying out the requested deletion. Cloud
deletion does not automatically erase copies of your progression on your own devices. You may remove local copies via
the browser or device's site-data settings. Clearing local data can permanently remove unsynchronized progression.

## 4. Gameplay analytics

GLÓÐVAKA uses PostHog to understand how the game is played and to guide development. Analytics is enabled by default in
production builds where analytics has been configured, subject to applicable law. You can disable it at any time using
the privacy settings described below.

The purpose of this processing is to improve game balance, content, usability and offline progression, and to understand
which parts of the game warrant further development.

The application explicitly limits the gameplay analytics events it submits to the following categories:

| Event                       | Information collected                                                                                                                     | Purpose                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Screen viewed               | Screen, selected skill, in-game region or node, map or list view                                                                          | Understand navigation and interface usage                     |
| Activity started            | Activity, skill, category, in-game location, entry point, combat style and whether food is configured, where applicable                   | Understand activity popularity and how activities are started |
| Activity ended              | Activity, in-game location, termination reason and blocking reason, where applicable                                                      | Identify gameplay bottlenecks                                 |
| Activity progressed         | Activity, elapsed selected-activity time, completed actions, banking trips, combat food consumed and whether progression occurred offline | Understand activity usage and game balance                    |
| Offline progression applied | Time away, simulated duration, return source, active activity, completed actions, banking trips and defeat status                         | Improve offline progression                                   |
| Player defeated             | Monster, activity and in-game location                                                                                                    | Improve combat balance                                        |
| Travel started              | In-game destination                                                                                                                       | Understand travel usage                                       |
| Region entered              | Previous and new in-game region and destination node                                                                                      | Understand world exploration                                  |

Not every property is present in every event. Activity progress is aggregated periodically rather than reporting every
simulation tick. In-game locations and regions refer to fictional places within GLÓÐVAKA, not your physical location.

PostHog's web SDK may also attach technical metadata to events, such as timestamps, browser and operating system
information, device type, screen or viewport dimensions, application URLs and SDK information. Network requests
necessarily involve processing IP addresses and other connection information.

We do not intentionally include names, email addresses, character names, save identifiers, complete inventories, save
files, or sensitive personal information in gameplay analytics events.

## 5. Cookieless measurement and privacy safeguards

GLÓÐVAKA is configured to use PostHog in cookieless mode, without persistent analytics identifiers stored in browser
cookies or local storage. With PostHog's server-side cookieless hashing enabled, the service uses technical connection
information and a daily changing salt to derive an identifier for short-term audience measurement. This allows events to
be associated within a day without maintaining a persistent player identifier across days. IP addresses are used in this
process and are stripped from event data before IP-based enrichment when this server mode is enabled.

Cookieless measurement does not mean that no personal data is processed. Technical information and event records may
still constitute personal data under applicable law.

The game is configured not to use automatic click capture, automatic pageview or page-leave events, session recordings,
heatmaps, surveys, web experiments, or person profiles. We do not use gameplay analytics to deliver personalized
advertising, sell player data, identify individual players across devices, or make decisions about individuals that have
legal or similarly significant effects.

## 6. Your analytics preference and right to object

You can disable gameplay analytics at any time:

1. Open **Settings** in GLÓÐVAKA.
2. Locate the **Privacy** section.
3. Turn off **Share gameplay analytics**.

You can enable analytics again using the same setting. Disabling analytics does not affect gameplay, saved progress or
offline functionality. The preference applies to the browser or installed web application in which you set it. You may
need to set it separately on other devices or after clearing site data.

Disabling analytics stops the application from submitting new gameplay analytics events. It does not automatically
delete data already received by PostHog; requests already in transmission may still complete. You may contact us to
exercise your data protection rights.

## 7. Legal basis

Where the General Data Protection Regulation (GDPR) applies, we rely on our legitimate interests under Article 6(1)(f)
to process limited gameplay analytics for the improvement and balancing of GLÓÐVAKA, where those interests are not
overridden by your rights and freedoms and where applicable rules allow this approach. We minimize the information
collected, avoid persistent player profiles and provide an accessible way to object.

Authentication, account management and cloud synchronization are processed to provide the optional services you request.
Technical processing necessary to provide the game and maintain its security is based on providing the requested service
or our legitimate interests in operating a reliable and secure service, as applicable. If applicable law requires
consent for a particular form of analytics or device access, we must obtain that consent before carrying out that
processing.

## 8. Service providers and data transfers

We use PostHog Cloud as our analytics processor. The game is intended to send analytics to PostHog's EU Cloud endpoint,
with primary hosting in Frankfurt, Germany. PostHog and its authorized subprocessors process information to provide the
analytics service. Where international transfers of personal data are necessary, applicable safeguards such as adequacy
decisions or approved standard contractual clauses must be used. You may contact us for further information about
relevant safeguards.

We use Google Firebase Authentication to operate optional accounts. Firebase processes authentication-related
information as described in section 3 and may process that information outside your country. For details about
its processing and retention, see [Privacy and Security in Firebase](https://firebase.google.com/support/privacy/).
Google sign-in is also subject to [Google's privacy policy](https://policies.google.com/privacy).

Further information is available in [PostHog's privacy policy](https://posthog.com/privacy)
and [privacy documentation](https://posthog.com/docs/privacy).

Our hosting provider hosts the GLÓÐVAKA API and the database containing account mappings, cloud saves and backups.
When you access or update the game online, the hosting provider necessarily receives network requests, which may
include IP addresses, request times, browser information and requested resources. Such information may be used for
delivery, security and troubleshooting. Our hosting provider is **[HOSTING PROVIDER AND HOSTING REGION]**. Hosting logs
are retained **[HOSTING LOG RETENTION OR CRITERIA]**.

We do not sell gameplay analytics or share them with advertisers. Access to analytics is restricted to those authorized
to operate and develop the game, except where disclosure is required by law.

## 9. Data retention

Gameplay saves and preferences remain locally stored as described in section 2.

Account information in Firebase and the GLÓÐVAKA database is retained while your account is maintained, unless
removed in response to a deletion request or other applicable requirements. Firebase describes its own deletion
and retention practices in the privacy information linked in section 8.

Cloud saves and recovery backups remain stored while needed to provide synchronization and recovery. The current
release does not enforce a fixed automatic expiry period for game-save backups. You may request removal of cloud
data as described in section 3. Any retained hosting or database backups are subject to the applicable backup
retention arrangements: **[CONFIRM DATABASE/HOSTING BACKUP RETENTION AND DELETION PROCESS]**.

Raw analytics events are retained for **[CONFIRMED POSTHOG EVENT RETENTION PERIOD]**, subject to PostHog's deletion
schedule. We may retain aggregate statistics that no longer identify or relate to identifiable individuals for
historical comparisons and game development.

If you contact us about privacy, we retain your correspondence for as long as reasonably necessary to respond, resolve
the request and meet applicable legal obligations.

## 10. Your data protection rights

Where applicable, you have the right to request access to personal data, correction of inaccurate data, deletion,
restriction of processing and data portability where the legal conditions for portability are met. You also have the
right to object to processing based on legitimate interests, and to withdraw any consent you have given without
affecting earlier lawful processing.

**Right to object:** You may object to gameplay analytics at any time by switching it off in Settings or by contacting
us using the details in section 1.

Because GLÓÐVAKA does not require accounts and gameplay analytics is not linked to Firebase account identifiers, it may
not be possible to associate historical analytics events with you. If you use an account, you may request access to
or deletion of your account data and cloud progression as described in section 3. We will not collect additional identifying information
solely to identify you unless required to respond to a valid request. Where you provide information that enables us to
identify relevant records, we will handle your request in accordance with applicable law.

You also have the right to lodge a complaint with a competent data protection authority. In the Netherlands, this is
the [Autoriteit Persoonsgegevens](https://autoriteitpersoonsgegevens.nl/en). You may also contact the supervisory
authority in your country of residence or work, where applicable.

## 11. External services and links

Links to external websites, including GitHub, may lead to services with their own privacy practices. If you voluntarily
report an issue or provide feedback through an external service, that service's privacy policy also applies. Avoid
sharing personal information or save contents publicly unless necessary.

## 12. Changes to this notice

GLÓÐVAKA is under active development. We may update this notice when the game, its data processing or applicable
requirements change. The latest version will be available from the game's Settings page and the public source
repository. Material changes will be communicated as required by applicable law.

## 13. Contact

For questions about this notice or to exercise your privacy rights, contact [contact@glodvaka.com](mailto:contact@glodvaka.com).
