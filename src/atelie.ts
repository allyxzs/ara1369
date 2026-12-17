// atelie.ts — core of ARA 1369 Popular Festival Atelier
// (Ateliê de Festas Populares). Turns a project brief you write into a
// plan: phases with day/budget allocation, cost per participant,
// material-reuse index, palette swatches, accessibility coverage,
// checklist and warnings. It invents nothing about real festivals:
// "inspiration" is a generic label supplied by the user, and the plan
// is for the user's own original project. Inspiration is not copying —
// see the cultural-respect note in the READMEs.

export class ErroAtelie extends Error {}

export interface MaterialEntrada {
  name: string;
  reused?: boolean;
  cost?: number;
}

export interface BriefEntrada {
  name: string;
  inspiration?: string;
  audience?: string;
  budget: number;
  days: number;
  participants: number;
  materials?: MaterialEntrada[];
  palette?: string[];
  accessibility?: string[];
}

export interface Fase {
  id: string;
  days: number;
  daySharePct: number;
  budgetSharePct: number;
  budgetAmount: number;
}

export interface Aviso {
  code: string;
  severity: "high" | "medium" | "low";
  detail: string;
}

export interface Plano {
  referenceDate: string;
  name: string;
  inspiration: string;
  audience: string;
  budget: number;
  days: number;
  participants: number;
  phases: Fase[];
  materials: { name: string; reused: boolean; cost: number }[];
  materialsCost: number;
  budgetUsedPct: number;
  budgetRemaining: number;
  costPerParticipant: number;
  materialsPerParticipant: number;
  reuseIndexPct: number;
  reusedCount: number;
  materialCount: number;
  palette: { hex: string; luminance: number; tone: "light" | "dark" }[];
  accessibility: string[];
  accessibilityScore: number;
  readinessScore: number;
  checklist: { id: string; phase: string }[];
  warnings: Aviso[];
}

// Phase template: id, share of days (%), share of budget (%).
export const FASES: { id: string; dayShare: number; budgetShare: number }[] = [
  { id: "listen", dayShare: 15, budgetShare: 10 },
  { id: "design", dayShare: 20, budgetShare: 15 },
  { id: "make", dayShare: 35, budgetShare: 45 },
  { id: "rehearse", dayShare: 15, budgetShare: 10 },
  { id: "celebrate", dayShare: 15, budgetShare: 20 },
];

export const CHECKLIST: { id: string; phase: string }[] = [
  { id: "credit_and_consult", phase: "listen" },
  { id: "confirm_audience_needs", phase: "listen" },
  { id: "sketch_original_designs", phase: "design" },
  { id: "test_palette_contrast", phase: "design" },
  { id: "sort_reused_materials", phase: "make" },
  { id: "fit_and_movement_test", phase: "make" },
  { id: "accessibility_walkthrough", phase: "rehearse" },
  { id: "rehearse_flow_and_timing", phase: "rehearse" },
  { id: "welcome_and_signage", phase: "celebrate" },
  { id: "return_reuse_and_thank", phase: "celebrate" },
];

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function num(v: unknown, field: string, min: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min)
    throw new ErroAtelie(`${field} must be a number >= ${min}`);
  return v;
}
function str(v: unknown, field: string, required = false): string {
  if (v === undefined || v === null) {
    if (required) throw new ErroAtelie(`${field} is required`);
    return "";
  }
  if (typeof v !== "string") throw new ErroAtelie(`${field} must be a string`);
  const s = v.trim();
  if (required && !s) throw new ErroAtelie(`${field} must not be empty`);
  return s;
}
function strList(v: unknown, field: string): string[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v) || v.some((x) => typeof x !== "string"))
    throw new ErroAtelie(`${field} must be an array of strings`);
  return v.map((x) => (x as string).trim()).filter(Boolean);
}

/** Largest-remainder split of `total` whole days across phase shares. */
export function repartirDias(total: number, shares: number[]): number[] {
  const raw = shares.map((s) => (total * s) / 100);
  const base = raw.map((v) => Math.floor(v));
  let left = total - base.reduce((a, b) => a + b, 0);
  const order = raw
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (const { i } of order) {
    if (left <= 0) break;
    base[i] += 1;
    left -= 1;
  }
  return base;
}

export function luminancia(hex: string): number {
  const m = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) throw new ErroAtelie(`palette colour must be #RRGGBB, got: ${hex}`);
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return round2(
    0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255),
  );
}

export function projetar(input: unknown, referenceDate = "2026-12-17"): Plano {
  let brief: Record<string, unknown>;
  if (input && typeof input === "object" && !Array.isArray(input)) {
    const obj = input as Record<string, unknown>;
    const inner = obj.project ?? obj.brief ?? obj;
    if (!inner || typeof inner !== "object" || Array.isArray(inner))
      throw new ErroAtelie("brief must be a JSON object");
    brief = inner as Record<string, unknown>;
  } else {
    throw new ErroAtelie("brief must be a JSON object");
  }

  const name = str(brief.name, "name", true);
  const inspiration = str(brief.inspiration, "inspiration");
  const audience = str(brief.audience, "audience");
  const budget = num(brief.budget, "budget", 0);
  const days = Math.round(num(brief.days, "days", 1));
  const participants = Math.round(num(brief.participants, "participants", 1));
  const accessibility = strList(brief.accessibility, "accessibility");

  const rawMaterials = brief.materials ?? [];
  if (!Array.isArray(rawMaterials)) throw new ErroAtelie("materials must be an array");
  const materials = rawMaterials.map((m, i) => {
    if (!m || typeof m !== "object") throw new ErroAtelie(`materials[${i}] must be an object`);
    const o = m as Record<string, unknown>;
    return {
      name: str(o.name, `materials[${i}].name`, true),
      reused: o.reused === true,
      cost: o.cost === undefined ? 0 : num(o.cost, `materials[${i}].cost`, 0),
    };
  });

  const palette = strList(brief.palette, "palette").map((hex) => {
    const lum = luminancia(hex);
    return { hex: hex.toUpperCase(), luminance: lum, tone: (lum > 0.35 ? "light" : "dark") as "light" | "dark" };
  });

  const daySplit = repartirDias(days, FASES.map((f) => f.dayShare));
  const phases: Fase[] = FASES.map((f, i) => ({
    id: f.id,
    days: daySplit[i],
    daySharePct: f.dayShare,
    budgetSharePct: f.budgetShare,
    budgetAmount: round2((budget * f.budgetShare) / 100),
  }));

  const materialsCost = round2(materials.reduce((a, m) => a + m.cost, 0));
  const reusedCount = materials.filter((m) => m.reused).length;
  const reuseIndexPct = materials.length ? round2((reusedCount / materials.length) * 100) : 0;
  const budgetUsedPct = budget > 0 ? round2((materialsCost / budget) * 100) : materialsCost > 0 ? 100 : 0;
  const accessibilityScore = Math.round(clamp((accessibility.length / 5) * 100, 0, 100));

  const warnings: Aviso[] = [];
  if (materialsCost > budget)
    warnings.push({ code: "over_budget", severity: "high", detail: `materials ${materialsCost} > budget ${budget}` });
  else if (budget > 0 && budgetUsedPct > 80)
    warnings.push({ code: "budget_tight", severity: "medium", detail: `materials use ${budgetUsedPct}% of budget` });
  if (accessibility.length === 0)
    warnings.push({ code: "no_accessibility", severity: "high", detail: "accessibility list is empty" });
  else if (accessibility.length < 3)
    warnings.push({ code: "thin_accessibility", severity: "low", detail: `${accessibility.length} accessibility item(s); aim for 5` });
  if (days < 7)
    warnings.push({ code: "short_deadline", severity: "high", detail: `${days} day(s) for ${participants} participant(s)` });
  else if (participants / days > 8)
    warnings.push({ code: "crowded_schedule", severity: "medium", detail: `${round2(participants / days)} participants per day` });
  if (materials.length === 0)
    warnings.push({ code: "no_materials", severity: "medium", detail: "no materials listed yet" });
  else if (reuseIndexPct < 30)
    warnings.push({ code: "low_reuse", severity: "low", detail: `reuse index ${reuseIndexPct}%` });
  if (palette.length === 0)
    warnings.push({ code: "empty_palette", severity: "low", detail: "no palette colours yet" });
  else if (palette.length > 8)
    warnings.push({ code: "palette_too_wide", severity: "low", detail: `${palette.length} colours; 8 or fewer read better` });
  if (!inspiration)
    warnings.push({ code: "no_inspiration_label", severity: "low", detail: "name the inspiration in your own words and credit its source" });

  const readinessScore = Math.round(clamp(
    0.3 * accessibilityScore +
      0.25 * reuseIndexPct +
      0.25 * (budget > 0 ? clamp(100 - Math.max(0, budgetUsedPct - 60), 0, 100) : 50) +
      0.2 * clamp((days / 21) * 100, 0, 100),
    0, 100,
  ));

  return {
    referenceDate, name, inspiration, audience, budget, days, participants,
    phases, materials, materialsCost, budgetUsedPct,
    budgetRemaining: round2(budget - materialsCost),
    costPerParticipant: round2(budget / participants),
    materialsPerParticipant: round2(materialsCost / participants),
    reuseIndexPct, reusedCount, materialCount: materials.length,
    palette, accessibility, accessibilityScore, readinessScore,
    checklist: CHECKLIST, warnings,
  };
}
