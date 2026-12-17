# ARA 1369 · Taller de Fiestas Populares

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo de ARA 1369">

**Una mesa de disfraces para tu proyecto original inspirado en fiestas.**
Entrégale un brief — nombre, tu etiqueta genérica de inspiración,
público, presupuesto, días, participantes, materiales, paleta,
accesibilidad — y planifica cinco fases con asignación de
días/presupuesto, costo por participante, índice de reutilización de
materiales, tonos de la paleta, cobertura de accesibilidad, puntuación
de preparación, lista de verificación y avisos honestos. Local, privado,
cero dependencias.

> **Respeto cultural.** La inspiración no es copia. No reproduzcas
> símbolos, trajes ni rituales sagrados o restringidos de ninguna
> comunidad; acredita y consulta a las comunidades de origen. Este
> taller planifica *tu proyecto original* — no contiene hechos sobre
> fiestas reales ni inventa ninguno; "inspiración" es una etiqueta
> genérica que tú escribes.

## Qué hace

- **Fases**: Escuchar y acreditar (15% de los días / 10% del
  presupuesto), Diseño y paleta (20/15), Confeccionar disfraces y
  utilería (35/45), Ensayar y revisar accesibilidad (15/10), Celebrar y
  cerrar (15/20). Los días se reparten por mayor resto y siempre suman
  tu total.
- **Dinero**: costo de materiales, % del presupuesto usado, restante
  tras materiales, presupuesto y materiales por participante.
- **Reutilización**: proporción de materiales marcados `reused`, como
  índice de reutilización.
- **Paleta**: cada muestra `#RRGGBB` recibe luminancia y tono claro/oscuro.
- **Accesibilidad**: puntuación de cobertura (5 ítems = 100) — una lista
  vacía es un aviso de severidad alta, nunca pasa en silencio.
- **Avisos**: presupuesto excedido, presupuesto ajustado, accesibilidad
  vacía/escasa, plazo corto, agenda saturada, sin materiales, baja
  reutilización, paleta vacía o demasiado amplia, etiqueta de
  inspiración ausente.
- **Lista de verificación**: 10 pasos, empezando por acreditar la
  inspiración y consultar a su comunidad de origen.

## Demo (datos ficticios, fecha fija 2026-12-17)

```console
$ ./bin/ara1369 demo --lang es
ARA 1369 Taller de Fiestas Populares — demo (proyecto ficticio) (2026-12-17)
Neighbourhood Parade Atelier (fictional)
Inspiración (tu etiqueta): generic street-festival colours (fictional label) · Público: families and neighbours (fictional)
Presupuesto: 4800 · 21 días · 60 participantes · presupuesto por participante: 80
Materiales: 1375 (28.65% · restante tras materiales: 3425) · 5/8 reutilizados · índice de reutilización: 62.5%
Accesibilidad: 80/100 (step-free route, seating along the route, quiet corner, large-print programme) · Puntuación de preparación: 85/100
Palette: #7C3AED #F472B6 #FACC15 #22D3EE #A3E635 #FFF7ED

Fases (días / % del presupuesto / importe):
  Escuchar y acreditar                     3d   10%  480
  Diseño y paleta                          4d   15%  720
  Confeccionar disfraces y utilería        8d   45%  2160
  Ensayar y revisar accesibilidad          3d   10%  480
  Celebrar y cerrar                        3d   20%  960

Avisos: ninguno
Ítems de la lista: 10
```

![Página mesa de disfraces](assets/print.png)

![Presupuesto por fase](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

```sh
./bin/ara1369 demo                          # demo ficticia
./bin/ara1369 demo --lang es                # informe en ES (en|pt|es)
./bin/ara1369 demo --json                   # demo en JSON
./bin/ara1369 design exemplo/projeto.json   # planifica tu brief
./bin/ara1369 design mio.json --json        # plan completo en JSON
./bin/ara1369 grafico                       # imprime assets/grafico.svg
./bin/ara1369 serve                         # http://127.0.0.1:13690/
make test                                   # node --test tests/*.test.ts
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

JSON del brief: `{name, inspiration, audience, budget, days, participants,
materials:[{name, reused, cost}], palette:["#RRGGBB"], accessibility:[...]}`
(también aceptado como `{"project": {...}}`). Mira `exemplo/projeto.json`.

## Página web y API

`serve` escucha **solo en 127.0.0.1:13690**. La página es una mesa de
disfraces morado carnaval: muestras de tela/color clicables, cintas de
fases, números grandes, formulario completo del brief. Interfaz en
**inglés (predeterminado), portugués y español** con selector visible;
la preferencia se guarda en `localStorage` y el `lang` del documento la sigue.

| Ruta | Qué |
|---|---|
| `GET /` | página mesa de disfraces trilingüe |
| `GET /api/health` | `{"ok":true,"agente":"ara1369","porta":13690}` |
| `GET /api/demo` | plan de la demo ficticia en JSON |
| `POST /api/design` | brief JSON → plan JSON (400 si es inválido) |

## Pruebas

`make test` ejecuta la suite de Node: matemática del núcleo (reparto de
fases, costo por participante, reutilización, luminancia), avisos,
validación, rutas del servidor y el contrato trilingüe (diccionarios
EN/PT/ES con el mismo conjunto de claves, selector + `localStorage` +
predeterminado EN en el HTML servido, los tres README existen y se
enlazan). `make check` también compara `assets/grafico.svg` con una
ejecución nueva de `grafico`.

## Privacidad y límites honestos

- Todo corre en tu máquina: sin llamadas de red, sin CDN, sin
  telemetría, sin cuenta. Tu brief nunca sale de `127.0.0.1`.
- Las proporciones de fases y los pesos de preparación son heurísticas
  de planificación, no producción profesional de eventos, presupuesto,
  seguridad ni certificación de accesibilidad. Verifica permisos,
  seguridad y accesibilidad con las personas y autoridades responsables.
- La moneda no tiene unidad — los números están en la unidad que pongas.
- No sabe nada sobre fiestas reales. Cualquier inspiración que nombres
  es tuya para acreditar, consultar y transformar en algo original.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Mira [LICENSE](LICENSE).
