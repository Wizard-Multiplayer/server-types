import type {
  AvatarPresetType,
  BodyShapeKey,
  CharacterCustomizationSnapshot,
  CharacterProfile,
  DoorOpts,
  DoorTarget,
  Gender,
  HouseName,
  ModelCreateOptions,
  ModelInfo,
  NpcCreateOptions,
  ObjectCreateOptions,
  ObjectInfo,
  Pronoun,
  Vector3,
  VoiceGender,
  VoiceListenMode,
  WandInfo,
  WeatherId,
  ZoneCreateOptions,
} from "./shared";

export interface ServerPlayer {
  id: number;
  name: string;
  ip: string;
  x: number;
  y: number;
  z: number;
  dimension?: number;
  getIp(): string;
  getDimension(): number;
  setDimension?(dim: number): void;
  getPvp(): boolean;
  setPvp(enabled: boolean): void;
  getTeam(): number;
  setTeam(teamId: number): void;
}

export interface ServerNpc {
  id: number;
  name: string;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface ServerZone {
  id: number;
  type: "sphere" | "box";
  name: string;
  x: number;
  y: number;
  z: number;
  radius?: number;
  width?: number;
  depth?: number;
  height?: number;
  dimension: number;
  data: unknown;
  playersInside: number[];
}

export interface ServerInfo {
  port: number;
  playerCount: number;
  uptimeSec: number;
  modPackCount: number;
  downloadQueueCount: number;
}

export interface ServerWorldState {
  time: number;
  weather: WeatherId;
  valid: boolean;
}

export interface ServerVoiceConfig {
  enabled: boolean;
  defaultSpatial: boolean;
  minDistance: number;
  maxDistance: number;
}

export interface ServerVoicePlayerEffects {
  reverb?: number;
  muffle?: number;
  volume?: number;
  minDistance?: number;
  maxDistance?: number;
  spatial?: boolean;
  muted?: boolean;
}

export interface ServerVoiceListenerEffects {
  reverb?: number;
  muffle?: number;
}

export interface ServerLockedDoor {
  name?: string;
  guidHash?: number;
  x?: number;
  y?: number;
  z?: number;
}

export interface ServerEventMap {
  "server:onPlayerJoin": (ev: { id: number; name: string; ip: string }) => void;
  "server:onPlayerQuit": (ev: { id: number; name: string; reason?: string }) => void;
  "server:onSpawn": (ev: { id: number; name: string; x: number; y: number; z: number }) => void;
  "server:onNpcInteract": (ev: { npcId: number; npcName: string; playerName: string }) => void;
  "server:onPlayerDeath": (ev: {
    id: number;
    name: string;
    killerId?: number;
    killerName?: string;
    spell?: string;
  }) => void;
  "server:onSpellCast": (ev: { id: number; name: string; spell: string; eventType: 0 | 1 | 2 }) => void;
  "server:onChat": (ev: { id: number; playerId?: number; name: string; text: string }) => void;
  "server:onDoorToggle": (ev: {
    playerId: number;
    playerName: string;
    name: string;
    guidHash: number;
    x: number;
    y: number;
    z: number;
    open: boolean;
    direction: number;
  }) => void;
  "server:onPlayerHit": (ev: {
    attackerId: number;
    attackerName: string;
    victimId: number;
    victimName: string;
    spell: string;
    damage: number;
    blocked: boolean;
    isKill: boolean;
  }) => void;
  "server:onVoiceData": (player: ServerPlayer, pcmBuffer: ArrayBuffer, sampleRate: number) => void;
  "server:onZoneEnter": (ev: {
    zoneId: number;
    name: string;
    data: unknown;
    playerId: number;
    player: ServerPlayer;
  }) => void;
  "server:onZoneExit": (ev: {
    zoneId: number;
    name: string;
    data: unknown;
    playerId: number;
    player: ServerPlayer;
  }) => void;
}

export interface ServerMp {
  chat: {
    broadcast(sender: string, text: string): void;
    send(playerId: number, sender: string, text: string): void;
  };
  doors: {
    close(target?: DoorTarget, opts?: DoorOpts): void;
    closeAll(opts?: DoorOpts): void;
    getAutoUnlock(): boolean;
    getLocked(): ServerLockedDoor[];
    lock(target: DoorTarget, opts?: DoorOpts): void;
    open(target?: DoorTarget, opts?: DoorOpts): void;
    openAll(opts?: DoorOpts): void;
    setAutoUnlock(enabled: boolean, opts?: DoorOpts): void;
    unlock(target: DoorTarget, opts?: DoorOpts): void;
    unlockAll(opts?: DoorOpts): void;
  };
  events: {
    emit(name: string, ...args: unknown[]): void;
    emitAllClients(name: string, data?: unknown): void;
    emitClient(playerId: number, name: string, data?: unknown): void;
    emitDimension(dim: number, name: string, data?: unknown): void;
    off<K extends keyof ServerEventMap>(name: K, fn: ServerEventMap[K]): void;
    off(name: string, fn: (...args: any[]) => void): void;
    on<K extends keyof ServerEventMap>(name: K, fn: ServerEventMap[K]): void;
    on(name: string, fn: (...args: any[]) => void): void;
  };
  log(...args: unknown[]): void;
  models: {
    clear(): void;
    create(opts?: ModelCreateOptions): number;
    destroy(id: number): void;
    get(id: number): ModelInfo | null;
    getAll(): ModelInfo[];
    list(): string[];
    setCollision(id: number, collision: boolean): void;
    setDimension(id: number, dimension: number): void;
    setPosition(id: number, x: number, y: number, z: number): void;
    setRotation(id: number, rx: number, ry: number, rz: number): void;
    setScale(id: number, sx: number | Vector3, sy?: number, sz?: number): void;
    setVisible(id: number, visible: boolean): void;
    spawn(opts?: ModelCreateOptions): number;
  };
  npcs: {
    clear(): void;
    create(opts?: NpcCreateOptions): number;
    destroy(id: number): void;
    get(id: number): ServerNpc | null;
    getAll(): ServerNpc[];
    moveTo(id: number, x: number, y: number, z: number, speed?: number): void;
    playAnim(id: number, anim: string, loop?: boolean): void;
    setName(id: number, name: string): void;
    setPosition(id: number, x: number, y: number, z: number, yaw?: number | null): void;
    setRotation(id: number, yaw: number): void;
  };
  objects: {
    clear(): void;
    create(opts?: ObjectCreateOptions): number;
    destroy(id: number): void;
    get(id: number): ObjectInfo | null;
    getAll(): ObjectInfo[];
    setCollision(id: number, collision: boolean): void;
    setDimension(id: number, dimension: number): void;
    setPosition(id: number, x: number, y: number, z: number): void;
    setRotation(id: number, rx: number, ry: number, rz: number): void;
    setScale(id: number, scale: number): void;
    setVisible(id: number, visible: boolean): void;
  };
  players: {
    applyCharacter(id: number, profile?: CharacterProfile): void;
    clearBodyShape(id: number): void;
    clearMorphTargets(id: number): void;
    count(): number;
    damage(id: number, amount: number, attackerId?: number, spellName?: string): void;
    equipClothing(id: number, itemId: string, isGearId?: boolean): void;
    fastTravel(id: number, x: number, y: number, z: number, yaw?: number): void;
    fastTravelTo(id: number, locationId: string): void;
    get(id: number): ServerPlayer | null;
    getAll(): ServerPlayer[];
    getBoneSliders(id: number, timeoutMs?: number): Promise<string[]>;
    getByName(name: string): ServerPlayer | null;
    getCustomization(id: number, timeoutMs?: number): Promise<CharacterCustomizationSnapshot>;
    getDimension(id: number): number;
    getFullBodyPresets(id: number, gender?: string, includeHidden?: boolean, timeoutMs?: number): Promise<string[]>;
    getIp(id: number): string;
    getMorphTargets(id: number, timeoutMs?: number): Promise<string[]>;
    getPresets(
      id: number,
      type?: AvatarPresetType | "all",
      gender?: string,
      includeHidden?: boolean,
      timeoutMs?: number
    ): Promise<string[] | Record<string, string[]>>;
    getPresetTypes(): AvatarPresetType[];
    getPvp(id: number): boolean;
    getTeam(id: number): number;
    getWandStyles(id: number, timeoutMs?: number): Promise<string[]>;
    inDimension(dim: number): ServerPlayer[];
    kick(id: number, reason?: string): void;
    ragdollImpulse(id: number, vx: number, vy: number, vz: number, durationMs?: number, strength?: number): void;
    randomOutfit(id: number): void;
    rebuildAppearance(id: number): void;
    reloadCharacter(id: number): void;
    resetAppearanceColor(id: number, mesh: string, param: string): void;
    resetAppearanceScalar(id: number, mesh: string, param: string): void;
    respawn(id: number, x?: number, y?: number, z?: number): void;
    safeTeleport(id: number, x: number, y: number, z: number, yaw?: number): void;
    setAddOnMesh(id: number, type: string, name: string, resetMats?: boolean): void;
    setAppearanceColor(
      id: number,
      mesh: string,
      param: string,
      r: number,
      g: number,
      b: number,
      a?: number,
      resetMats?: boolean
    ): void;
    setAppearanceScalar(id: number, mesh: string, param: string, value: number, resetMats?: boolean): void;
    setBodyShape(id: number, key: BodyShapeKey, value: number): void;
    setBoneSlider(id: number, bone: string, value: number): void;
    setCharacterId(id: number, charId: string): void;
    setCharacterName(id: number, firstName: string, lastName?: string): void;
    setDimension(id: number, dim: number): void;
    setFullBodyPreset(id: number, preset: string, showDefaultGear?: boolean, forceSync?: boolean): void;
    setGender(id: number, gender: Gender): void;
    setHealthRecovery(id: number, enabled: boolean): void;
    setHealthRegen(id: number, enabled: boolean): void;
    setHood(id: number, up?: boolean): void;
    setHouse(id: number, house: HouseName): void;
    setInvincible(id: number, enabled: boolean): void;
    setMorphTarget(id: number, name: string, value: number): void;
    setName(id: number, name: string): void;
    setOutfit(id: number, outfit: string): void;
    setPieceFlipped(id: number, type: string, flipped?: boolean): void;
    setPreset(id: number, type: AvatarPresetType, preset: string, forceSync?: boolean): void;
    setPronoun(id: number, pronoun: Pronoun): void;
    setPvp(id: number, enabled: boolean): void;
    setRotation(id: number, yaw: number): void;
    setScale(id: number, scale: number): void;
    setTeam(id: number, teamId: number): void;
    setVoice(id: number, voice: VoiceGender): void;
    setVoicePitch(id: number, pitch: number): void;
    setWandInfo(id: number, info?: WandInfo): void;
    setWandStyle(id: number, style: string): void;
    setWandVisible(id: number, visible?: boolean): void;
    teleport(id: number, x: number, y: number, z: number): void;
    unequipClothing(id: number, slot?: number): void;
  };
  server: {
    getDownloadQueueCount(): number;
    getInfo(): ServerInfo;
    getUptime(): number;
  };
  storage: {
    get<T = unknown>(key: string, defaultValue?: T): T;
    has(key: string): boolean;
    keys(): string[];
    remove(key: string): boolean;
    set(key: string, value: unknown): void;
  };
  voice: {
    clearAllowedSpeakers(listener: number): void;
    clearPlayerEffects(speaker: number): void;
    getConfig(): ServerVoiceConfig;
    isAudioTapEnabled(): boolean;
    isEnabled(): boolean;
    isPlayerDeafened(player: number): boolean;
    isPlayerMuted(player: number): boolean;
    setAllowedSpeakers(listener: number, speakers: number[]): void;
    setAudioTap(enabled: boolean): void;
    setCanHear(listener: number, speaker: number, canHear: boolean): void;
    setDefaultRange(minDist: number, maxDist: number, defaultSpatial?: boolean): void;
    setEnabled(enabled: boolean): void;
    setGlobalSpeaker(player: number, enabled: boolean): void;
    setListenerEffects(listener: number, opts?: ServerVoiceListenerEffects): void;
    setListenMode(listener: number, mode: VoiceListenMode): void;
    setPlayerDeafened(player: number, deafened: boolean): void;
    setPlayerEffects(speaker: number, opts?: ServerVoicePlayerEffects): void;
    setPlayerMuted(player: number, muted: boolean): void;
  };
  world: {
    getFriendlyFire(): boolean;
    getPvp(): boolean;
    getState(): ServerWorldState;
    getTime(): number;
    getWeather(): WeatherId;
    setFriendlyFire(enabled: boolean): void;
    setPvp(enabled: boolean): void;
    setTime(hours: number): void;
    setWeather(weatherId: WeatherId): void;
    syncWeather(weatherId: WeatherId, hours?: number): void;
  };
  zones: {
    create(opts: ZoneCreateOptions): number;
    createBox(
      x: number,
      y: number,
      z: number,
      width?: number,
      depth?: number,
      height?: number,
      opts?: Partial<ZoneCreateOptions>
    ): number;
    createSphere(
      x: number,
      y: number,
      z: number,
      radius?: number,
      opts?: Partial<ZoneCreateOptions>
    ): number;
    destroy(id: number): void;
    get(id: number): ServerZone | null;
    getAll(): ServerZone[];
    getPlayersInside(id: number): number[];
    isPlayerInside(id: number, playerId: number): boolean;
  };
}

export type ServerCommandHandler = (ctx: {
  playerId: number;
  playerName: string;
  command: string;
  args: string[];
  rawText: string;
}) => void;

/**
 * Lightweight `/command` router for `server:onChat`.
 * Pass your global `mp` instance and a map of command names (without leading `/`) to handlers.
 */
export function createCommandRouter(
  serverMp: Pick<ServerMp, "events">,
  commands: Record<string, ServerCommandHandler>
): void {
  const table = new Map<string, ServerCommandHandler>();
  for (const [name, fn] of Object.entries(commands)) {
    table.set(name.replace(/^\//, "").toLowerCase(), fn);
  }
  serverMp.events.on("server:onChat", (ev) => {
    const raw = String(ev.text || "").trim();
    if (!raw.startsWith("/")) return;
    const parts = raw.slice(1).split(/\s+/);
    const cmd = (parts[0] || "").toLowerCase();
    const handler = table.get(cmd);
    if (!handler) return;
    handler({
      playerId: ev.playerId ?? ev.id,
      playerName: ev.name,
      command: cmd,
      args: parts.slice(1),
      rawText: raw,
    });
  });
}
