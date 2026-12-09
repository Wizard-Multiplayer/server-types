export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Rotation3 {
  pitch: number;
  yaw: number;
  roll: number;
}

export interface ColorRGBA {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export type HouseName = "Gryffindor" | "Hufflepuff" | "Ravenclaw" | "Slytherin" | (string & {});
export type Gender = "male" | "female" | "toggle" | (string & {});
export type Pronoun = "wizard" | "witch" | (string & {});
export type VoiceGender = "male" | "female" | (string & {});
export type VoiceListenMode = "all" | "whitelist" | "none" | 0 | 1 | 2;

/** 0=Clear, 1=Cloudy, 2=Rain, 3=Storm, 4=Snow, 5=Fog */
export type WeatherId = 0 | 1 | 2 | 3 | 4 | 5 | number;

/** 0=Unset, 1=Fall, 2=Winter, 3=Spring, 4=Summer */
export type SeasonId = 0 | 1 | 2 | 3 | 4 | "fall" | "winter" | "spring" | "summer";

export type AvatarPresetType =
  | "EYEBROWCOLOR"
  | "EYEBROWSHAPE"
  | "EYECOLOR"
  | "FACEMARKING0"
  | "FACEMARKING1"
  | "FACEMARKING2"
  | "FACEMARKING3"
  | "MAKEUP_EYELINER"
  | "MAKEUP_EYESHADOW"
  | "MAKEUP_LIP"
  | "MAKEUP_BLUSH"
  | "HAIRCOLOR"
  | "HAIRSTYLE"
  | "HEADSTYLE"
  | "SKINCOLOR"
  | (string & {});

export type SpellName =
  | "Accio"
  | "ArrestoMomentum"
  | "AvadaKedavra"
  | "Confringo"
  | "Confundo"
  | "Conjuration"
  | "Crucio"
  | "Depulso"
  | "Descendo"
  | "Diffindo"
  | "Disillusionment"
  | "Distraction"
  | "Expelliarmus"
  | "Expulso"
  | "FiendFyreSimple"
  | "Flipendo"
  | "Glacius"
  | "Imperius"
  | "Incendio"
  | "Invisibility"
  | "Levioso"
  | "Lumos"
  | "Obliviate"
  | "Oppugno"
  | "Protego"
  | "Reparo"
  | "Revelio"
  | "Stinging"
  | "Stupefy"
  | "StupefyHeavy"
  | "Transformation"
  | "Vanishment"
  | "Wingardium"
  | (string & {});

export type BroomId =
  | "BroomHouse"
  | "BroomSilverArrow"
  | "BroomNightDancer"
  | "BroomEmberDash"
  | "BroomSkyScythe"
  | (string & {});

export type BodyShapeKey =
  | "headWidth"
  | "headDepth"
  | "headHeight"
  | "headSize"
  | "hairScale"
  | "bodyWidth"
  | "bodyDepth"
  | "bodyHeight"
  | "upperWidth"
  | "upperDepth"
  | "lowerWidth"
  | "lowerDepth"
  | "armWidth"
  | (string & {});

export type FieldGuideTab =
  | "inventory"
  | "gear"
  | "character"
  | "talents"
  | "quests"
  | "map"
  | "mail"
  | "owlpost"
  | "collections"
  | "challenges"
  | "settings"
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8;

export interface WandInfo {
  style?: string;
  wood?: string;
  core?: string;
  length?: number | string;
  flex?: string;
}

export interface CharacterProfile {
  gender?: Gender;
  pronoun?: Pronoun;
  voice?: VoiceGender;
  voicePitch?: number;
  house?: HouseName;
  name?: string;
  firstName?: string;
  lastName?: string;
  scale?: number;
  characterId?: string;
  fullBodyPreset?: string;
  presets?: Record<string, string>;
  outfit?: string;
  addOnMeshes?: Record<string, string>;
  gear?: string[];
  hoodUp?: boolean;
  wandStyle?: string;
  wandInfo?: WandInfo;
  colors?: Array<{ mesh: string; param: string; r: number; g: number; b: number; a?: number }>;
  scalars?: Array<{ mesh: string; param: string; value: number }>;
  boneSliders?: Record<string, number>;
  rebuild?: boolean;
}

export interface CharacterCustomizationSnapshot {
  gender: string;
  pronoun: string;
  voice: string;
  voicePitch: number;
  house: string;
  firstName: string;
  lastName: string;
  scale: number;
  characterId: string;
  outfit: string;
  fullBodyPreset: string;
  hoodUp: boolean;
  wandStyle: string;
  wandInfo: WandInfo;
  presets: Record<string, string>;
}

export interface DoorTarget {
  name?: string;
  guidHash?: number;
  x?: number;
  y?: number;
  z?: number;
}

export interface DoorOpts {
  playerId?: number;
  direction?: number;
  sync?: boolean;
  includeHouseDoors?: boolean;
}

export interface ModelCreateOptions {
  file: string;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  pitch?: number;
  yaw?: number;
  roll?: number;
  scale?: number | Vector3;
  unitScale?: number;
  upAxis?: "y" | "z";
  collision?: boolean;
  visible?: boolean;
  twoSided?: boolean;
  dimension?: number;
  color?: string | ColorRGBA;
  texture?: string;
  material?: string;
  brightness?: number;
}

export interface ModelInfo {
  id: number;
  file: string;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: Vector3;
  collision: boolean;
  visible: boolean;
  dimension: number;
}

export interface ObjectCreateOptions {
  model: string;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  scale?: number;
  collision?: boolean;
  visible?: boolean;
  dimension?: number;
}

export interface ObjectInfo {
  id: number;
  model: string;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  collision: boolean;
  visible: boolean;
  dimension: number;
}

export interface NpcCreateOptions {
  name?: string;
  x?: number;
  y?: number;
  z?: number;
  yaw?: number;
  meshes?: string[];
  anim?: string;
  interactRadius?: number;
  interactLabel?: string;
}

export interface ZoneCreateOptions {
  type?: "sphere" | "box";
  x: number;
  y: number;
  z: number;
  radius?: number;
  width?: number;
  depth?: number;
  height?: number;
  dimension?: number;
  name?: string;
  data?: unknown;
}

/** Formats a player display name with their network ID, e.g. `Harry (#1)`. */
export function formatWizardTag(name?: string, id?: number): string {
  return `${name || "Wizard"} (#${id || 0})`;
}

/** Returns 3D distance in meters between two UE4 world positions (100 cm = 1 m). */
export function distance3D(a: Partial<Vector3>, b: Partial<Vector3>): number {
  const dx = (a.x || 0) - (b.x || 0);
  const dy = (a.y || 0) - (b.y || 0);
  const dz = (a.z || 0) - (b.z || 0);
  return Math.sqrt(dx * dx + dy * dy + dz * dz) / 100.0;
}

/** Clamps a numeric value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Rolls an N-sided die (minimum 2 sides). */
export function rollDice(sides = 6): number {
  const n = Math.max(2, Number(sides) || 6);
  return 1 + Math.floor(Math.random() * n);
}

/** Picks a random element from an array, or null if empty. */
export function pickRandom<T>(arr: readonly T[]): T | null {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}
