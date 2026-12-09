# @wizard-multiplayer/server

Official TypeScript definitions and SDK utilities for **Wizard Multiplayer (WizMP)** QuickJS server scripts (`scripts/server/`).

## Installation

```bash
npm install --save-dev @wizard-multiplayer/server
```

## Usage

```ts
import { createCommandRouter, formatWizardTag } from "@wizard-multiplayer/server";

mp.events.on("server:onPlayerJoin", (ev) => {
  mp.chat.broadcast("Server", `${formatWizardTag(ev.name, ev.id)} joined Hogwarts.`);
});

createCommandRouter(mp, {
  ping: ({ playerId }) => {
    mp.chat.send(playerId, "Server", "Pong!");
  },
});
```

Or add `"types": ["@wizard-multiplayer/server"]` to your server `tsconfig.json` for ambient `mp` typing without explicit imports.

## Links

- Client package: [`@wizard-multiplayer/client`](https://www.npmjs.com/package/@wizard-multiplayer/client)
- Public Server Scripts: [Wizard-Multiplayer/server-scripts](https://github.com/Wizard-Multiplayer/server-scripts)
- Website: [wizmp.online](https://wizmp.online)
