# GLÓÐVAKA

**An offline-first, Norse-inspired idle RPG.**

Explore a world shaped by ancient traditions, forgotten places and untamed wilderness. Train your skills, gather
resources, craft equipment and face increasingly challenging enemies.

GLÓÐVAKA is a single-player idle RPG focused on interconnected skills, meaningful progression and exploration. Become an
adventurer at your own pace, discovering new opportunities as your journey unfolds.

## Features

- **Skill progression** — Train gathering, production and combat skills to unlock new activities and opportunities.
- **World exploration** — Travel between settlements, resource sites and dangerous locations.
- **Resource gathering** — Collect materials through activities such as woodcutting, mining and fishing.
- **Production** — Process resources into food, materials and equipment.
- **Combat** — Fight enemies, manage equipment and food supplies, and collect loot.
- **Automated logistics** — Automatically travel, deposit resources and restock supplies while performing activities.
- **Offline progression** — Continue progressing while the game is closed.
- **Offline-first gameplay** — Play without an active internet connection, with progress stored locally on your device.
- **Progressive Web App** — Install the game directly on supported desktop and mobile devices.

## Development status

GLÓÐVAKA is currently in early development.

The core gameplay systems are in place, but the world, available content and progression mechanics will continue to
expand. Game balance, mechanics and save formats may change during development.

![The 8 initially planned expansions (AI generated image)](roadmap.png)

## Technology

GLÓÐVAKA is built as a TypeScript monorepo, separating game mechanics, content and presentation.

- TypeScript
- React
- Material UI
- Zustand
- Vite
- IndexedDB
- Workbox
- Vitest
- Biome
- pnpm workspaces

## Project structure

| Module             | Responsibility                                                |
| ------------------ | ------------------------------------------------------------- |
| `apps/web`         | Web application, game runtime, persistence and user interface |
| `packages/domain`  | Core game models, definitions and contracts                   |
| `packages/engine`  | Game simulation and gameplay mechanics                        |
| `packages/content` | Skills, items, activities, monsters and world definitions     |
| `tooling`          | Development utilities and game balancing tools                |

The simulation engine is independent of the web application, allowing game mechanics to be tested and developed without
relying on a browser or user interface.

## Getting started

### Prerequisites

- Node.js 24 or newer
- pnpm 12

### Installation

Clone the repository:

```bash
git clone https://github.com/mhollink/glodvaka.git
cd glodvaka
```

Install the dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

### Available commands

| Command          | Description                                  |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Start the development server                 |
| `pnpm build`     | Create a production build                    |
| `pnpm test`      | Run automated tests                          |
| `pnpm typecheck` | Run TypeScript checks                        |
| `pnpm check`     | Run linting and formatting checks            |
| `pnpm format`    | Apply formatting and lint fixes              |
| `pnpm verify`    | Run the complete local verification workflow |

### Testing offline support

Progressive Web App support is enabled in production builds.

```bash
pnpm build
pnpm --dir apps/web preview
```

Once the application has been loaded and its assets have been cached, it can be played without an internet connection.

## Feedback

Bug reports, suggestions and gameplay feedback are welcome through the GitHub issue tracker.

## Privacy

GLÓÐVAKA stores your game progress locally on your device and uses limited, cookieless gameplay analytics to help
improve the game.

Analytics can be disabled at any time through the in-game settings without affecting gameplay or offline progression.

See [PRIVACY.md](./PRIVACY.md) for information about data collection, storage and your privacy rights.

## License

The software source code of GLÓÐVAKA is licensed under the [Mozilla Public License 2.0](./LICENSE).

Original game content, lore, artwork, branding and other creative assets are not covered by the software license and
remain subject to their respective rights notices.

See [NOTICE.md](./NOTICE.md) for the full licensing scope and exceptions.

Third-party dependencies and assets remain subject to their respective licenses.
