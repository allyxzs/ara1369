// demo.ts — deterministic offline demo with FICTIONAL data, fixed date,
// plus the trilingual text report used by the CLI (--lang en|pt|es).
import { projetar } from "./atelie.ts";
import type { BriefEntrada, Plano } from "./atelie.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const BRIEF_DEMO: BriefEntrada = {
  name: "Neighbourhood Parade Atelier (fictional)",
  inspiration: "generic street-festival colours (fictional label)",
  audience: "families and neighbours (fictional)",
  budget: 4800,
  days: 21,
  participants: 60,
  materials: [
    { name: "reclaimed cotton fabric", reused: true, cost: 120 },
    { name: "leftover ribbon rolls", reused: true, cost: 40 },
    { name: "cardboard from local shops", reused: true, cost: 0 },
    { name: "reused wooden dowels", reused: true, cost: 60 },
    { name: "donated sequin trim", reused: true, cost: 25 },
    { name: "new water-based paint", reused: false, cost: 380 },
    { name: "new elastic and fasteners", reused: false, cost: 210 },
    { name: "new paper lanterns (plain)", reused: false, cost: 540 },
  ],
  palette: ["#7C3AED", "#F472B6", "#FACC15", "#22D3EE", "#A3E635", "#FFF7ED"],
  accessibility: ["step-free route", "seating along the route", "quiet corner", "large-print programme"],
};

export function executarDemo(): Plano {
  return projetar(BRIEF_DEMO, DATA_REFERENCIA);
}

const L: Record<Lang, Record<string, string>> = {
  en: {
    title: "ARA 1369 Popular Festival Atelier", demo: "demo (fictional project)",
    inspiration: "Inspiration (your label)", audience: "Audience",
    budget: "Budget", days: "days", participants: "participants",
    perParticipant: "budget per participant", materials: "Materials",
    reused: "reused", reuse: "reuse index", remaining: "remaining after materials",
    accessibility: "Accessibility", readiness: "Readiness score",
    phases: "Phases (days / budget share / amount)", warnings: "Warnings",
    none: "none", checklist: "Checklist items",
    respect: "Inspiration is not copying: do not reproduce sacred or restricted symbols, costumes or rituals; credit and consult the communities of origin. This atelier plans your own original project.",
    phase_listen: "Listen & credit", phase_design: "Design & palette",
    phase_make: "Make costumes & props", phase_rehearse: "Rehearse & accessibility check",
    phase_celebrate: "Celebrate & wrap up",
  },
  pt: {
    title: "ARA 1369 Ateliê de Festas Populares", demo: "demo (projeto fictício)",
    inspiration: "Inspiração (seu rótulo)", audience: "Público",
    budget: "Orçamento", days: "dias", participants: "participantes",
    perParticipant: "orçamento por participante", materials: "Materiais",
    reused: "reaproveitados", reuse: "índice de reuso", remaining: "restante após materiais",
    accessibility: "Acessibilidade", readiness: "Nota de prontidão",
    phases: "Fases (dias / % do orçamento / valor)", warnings: "Avisos",
    none: "nenhum", checklist: "Itens do checklist",
    respect: "Inspiração não é cópia: não reproduza símbolos, trajes ou rituais sagrados ou restritos; credite e consulte as comunidades de origem. Este ateliê planeja o seu projeto original.",
    phase_listen: "Escutar & creditar", phase_design: "Desenho & paleta",
    phase_make: "Confeccionar fantasias & adereços", phase_rehearse: "Ensaiar & checar acessibilidade",
    phase_celebrate: "Celebrar & encerrar",
  },
  es: {
    title: "ARA 1369 Taller de Fiestas Populares", demo: "demo (proyecto ficticio)",
    inspiration: "Inspiración (tu etiqueta)", audience: "Público",
    budget: "Presupuesto", days: "días", participants: "participantes",
    perParticipant: "presupuesto por participante", materials: "Materiales",
    reused: "reutilizados", reuse: "índice de reutilización", remaining: "restante tras materiales",
    accessibility: "Accesibilidad", readiness: "Puntuación de preparación",
    phases: "Fases (días / % del presupuesto / importe)", warnings: "Avisos",
    none: "ninguno", checklist: "Ítems de la lista",
    respect: "La inspiración no es copia: no reproduzcas símbolos, trajes ni rituales sagrados o restringidos; acredita y consulta a las comunidades de origen. Este taller planifica tu proyecto original.",
    phase_listen: "Escuchar y acreditar", phase_design: "Diseño y paleta",
    phase_make: "Confeccionar disfraces y utilería", phase_rehearse: "Ensayar y revisar accesibilidad",
    phase_celebrate: "Celebrar y cerrar",
  },
};

export function relatorio(p: Plano, lang: Lang = "en", titulo?: string): string {
  const t = L[lang];
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${p.referenceDate})`,
    `${p.name}`,
    `${t.inspiration}: ${p.inspiration || "-"} · ${t.audience}: ${p.audience || "-"}`,
    `${t.budget}: ${p.budget} · ${p.days} ${t.days} · ${p.participants} ${t.participants} · ${t.perParticipant}: ${p.costPerParticipant}`,
    `${t.materials}: ${p.materialsCost} (${p.budgetUsedPct}% · ${t.remaining}: ${p.budgetRemaining}) · ${p.reusedCount}/${p.materialCount} ${t.reused} · ${t.reuse}: ${p.reuseIndexPct}%`,
    `${t.accessibility}: ${p.accessibilityScore}/100 (${p.accessibility.join(", ") || "-"}) · ${t.readiness}: ${p.readinessScore}/100`,
    `Palette: ${p.palette.map((c) => c.hex).join(" ") || "-"}`,
    "",
    `${t.phases}:`,
    ...p.phases.map((f) => `  ${t["phase_" + f.id].padEnd(38)} ${String(f.days).padStart(3)}d  ${String(f.budgetSharePct).padStart(3)}%  ${f.budgetAmount}`),
    "",
    `${t.warnings}: ${p.warnings.length || t.none}`,
    ...p.warnings.map((w) => `  [${w.severity}] ${w.code} — ${w.detail}`),
    `${t.checklist}: ${p.checklist.length}`,
    "",
    t.respect,
  ];
  return lines.join("\n") + "\n";
}
