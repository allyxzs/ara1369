// main.ts — CLI of ARA 1369 Popular Festival Atelier.
//   bin/ara1369 demo [--json] [--lang en|pt|es]
//   bin/ara1369 design exemplo/projeto.json [--json] [--lang en|pt|es]
//   bin/ara1369 grafico [file.svg]
//   bin/ara1369 serve [--porta 13690]
//   bin/ara1369 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { projetar, ErroAtelie } from "./atelie.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1369 · Popular Festival Atelier ${VERSAO}
A costume table for your own original festival-inspired project —
local and private.

Give it a brief (name, your generic inspiration label, audience,
budget, days, participants, materials, palette, accessibility) and it
plans phases with day/budget allocation, cost per participant,
material-reuse index, accessibility coverage, checklist and warnings.
Inspiration is not copying: do not reproduce sacred or restricted
symbols, costumes or rituals; credit and consult the communities of
origin. It knows nothing about real festivals by itself.

Usage:
  ./bin/ara1369 demo                            offline demo (fictional project)
  ./bin/ara1369 demo --json                     the same demo as JSON
  ./bin/ara1369 demo --lang pt                  report in Portuguese (en|pt|es)
  ./bin/ara1369 design exemplo/projeto.json     plan a brief from a JSON file
  ./bin/ara1369 design file.json --json         full plan as JSON
  ./bin/ara1369 grafico                         print assets/grafico.svg
  ./bin/ara1369 grafico out.svg                 write the chart to out.svg
  ./bin/ara1369 serve                           costume table at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1369 --version                       version
  ./bin/ara1369 help                            this help
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}
function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroAtelie("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1369 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "design" || cmd === "projetar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroAtelie("usage: ara1369 design <projeto.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroAtelie(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = projetar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2)
        : relatorio(plano, langDe(rest), `design of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroAtelie("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
