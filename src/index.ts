import type { ServerMp } from "./server";

export * from "./shared";
export * from "./server";

declare global {
  const mp: ServerMp;
}
