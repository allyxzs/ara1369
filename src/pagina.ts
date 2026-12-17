// pagina.ts — trilingual costume-table page (EN default / PT / ES).
// Metaphor: a costume table — clickable fabric/colour swatches, phase
// ribbons, carnival-purple dark premium glass dashboard. No external
// resources, no CDN; all strings come from DICIONARIOS below.

export const DICIONARIOS = {
  en: {
    title: "Popular Festival Atelier", kicker: "ARA 1369 · costume table",
    subtitle: "Plan your own original festival-inspired project: phases, budget, reused materials, palette and accessibility — on one table.",
    respect: "Inspiration is not copying. Do not reproduce sacred or restricted symbols, costumes or rituals; credit and consult the communities of origin. This atelier plans your original project.",
    swatches: "Fabric & colour swatches — click one", swatchHint: "Click a swatch to inspect it",
    formTitle: "Project brief", name: "Project name", inspiration: "Inspiration (your generic label)",
    audience: "Audience", budget: "Budget", days: "Days available", participants: "Participants",
    materials: "Materials — one per line: name | cost | reused",
    palette: "Palette — hex colours, comma separated",
    accessibility: "Accessibility — comma separated",
    demoBtn: "Load fictional demo", designBtn: "Design the plan",
    readiness: "Readiness", perParticipant: "Budget / participant",
    reuse: "Material reuse", remaining: "Remaining after materials",
    phases: "Phase ribbons", warnings: "Warnings", checklist: "Checklist",
    noWarnings: "No warnings — the table is tidy.", fictional: "Fictional demo data",
    phase_listen: "Listen & credit", phase_design: "Design & palette",
    phase_make: "Make costumes & props", phase_rehearse: "Rehearse & accessibility check",
    phase_celebrate: "Celebrate & wrap up",
    check_credit_and_consult: "Credit the inspiration and consult its community of origin",
    check_confirm_audience_needs: "Confirm audience needs with the people coming",
    check_sketch_original_designs: "Sketch original designs of your own",
    check_test_palette_contrast: "Test palette contrast in daylight and at night",
    check_sort_reused_materials: "Sort reused materials before buying anything",
    check_fit_and_movement_test: "Fit and movement test for every costume",
    check_accessibility_walkthrough: "Accessibility walkthrough of the whole route",
    check_rehearse_flow_and_timing: "Rehearse flow, timing and exits",
    check_welcome_and_signage: "Welcome point and clear signage",
    check_return_reuse_and_thank: "Return, reuse, store and thank everyone",
    warn_over_budget: "Materials cost more than the budget",
    warn_budget_tight: "Materials use most of the budget",
    warn_no_accessibility: "Accessibility list is empty",
    warn_thin_accessibility: "Few accessibility items — aim for five",
    warn_short_deadline: "Very short deadline",
    warn_crowded_schedule: "Many participants per day",
    warn_no_materials: "No materials listed yet",
    warn_low_reuse: "Low material reuse",
    warn_empty_palette: "No palette colours yet",
    warn_palette_too_wide: "Palette is wide — eight colours or fewer read better",
    warn_no_inspiration_label: "Name the inspiration in your own words and credit its source",
    tone_light: "light tone", tone_dark: "dark tone", daysShort: "d",
    footer: "Local and private · 127.0.0.1:13690 · zero dependencies · your brief never leaves this machine",
    error: "Could not design the plan: ",
  },
  pt: {
    title: "Ateliê de Festas Populares", kicker: "ARA 1369 · mesa de fantasias",
    subtitle: "Planeje o seu projeto original inspirado em festas: fases, orçamento, materiais reaproveitados, paleta e acessibilidade — numa mesa só.",
    respect: "Inspiração não é cópia. Não reproduza símbolos, trajes ou rituais sagrados ou restritos; credite e consulte as comunidades de origem. Este ateliê planeja o seu projeto original.",
    swatches: "Amostras de tecido e cor — clique numa", swatchHint: "Clique numa amostra para inspecionar",
    formTitle: "Brief do projeto", name: "Nome do projeto", inspiration: "Inspiração (seu rótulo genérico)",
    audience: "Público", budget: "Orçamento", days: "Dias disponíveis", participants: "Participantes",
    materials: "Materiais — um por linha: nome | custo | reaproveitado",
    palette: "Paleta — cores hex, separadas por vírgula",
    accessibility: "Acessibilidade — separada por vírgula",
    demoBtn: "Carregar demo fictícia", designBtn: "Desenhar o plano",
    readiness: "Prontidão", perParticipant: "Orçamento / participante",
    reuse: "Reuso de materiais", remaining: "Restante após materiais",
    phases: "Faixas de fases", warnings: "Avisos", checklist: "Checklist",
    noWarnings: "Sem avisos — a mesa está arrumada.", fictional: "Dados fictícios da demo",
    phase_listen: "Escutar & creditar", phase_design: "Desenho & paleta",
    phase_make: "Confeccionar fantasias & adereços", phase_rehearse: "Ensaiar & checar acessibilidade",
    phase_celebrate: "Celebrar & encerrar",
    check_credit_and_consult: "Credite a inspiração e consulte a comunidade de origem",
    check_confirm_audience_needs: "Confirme as necessidades do público com quem vem",
    check_sketch_original_designs: "Desenhe criações originais suas",
    check_test_palette_contrast: "Teste o contraste da paleta de dia e à noite",
    check_sort_reused_materials: "Separe os materiais reaproveitados antes de comprar",
    check_fit_and_movement_test: "Teste de vestir e de movimento de cada fantasia",
    check_accessibility_walkthrough: "Percurso de acessibilidade por todo o trajeto",
    check_rehearse_flow_and_timing: "Ensaie fluxo, tempos e saídas",
    check_welcome_and_signage: "Ponto de boas-vindas e sinalização clara",
    check_return_reuse_and_thank: "Devolva, reaproveite, guarde e agradeça a todos",
    warn_over_budget: "Materiais custam mais que o orçamento",
    warn_budget_tight: "Materiais usam quase todo o orçamento",
    warn_no_accessibility: "Lista de acessibilidade vazia",
    warn_thin_accessibility: "Poucos itens de acessibilidade — mire cinco",
    warn_short_deadline: "Prazo muito curto",
    warn_crowded_schedule: "Muitos participantes por dia",
    warn_no_materials: "Nenhum material listado ainda",
    warn_low_reuse: "Reuso de materiais baixo",
    warn_empty_palette: "Nenhuma cor na paleta ainda",
    warn_palette_too_wide: "Paleta larga demais — oito cores ou menos leem melhor",
    warn_no_inspiration_label: "Nomeie a inspiração com suas palavras e credite a fonte",
    tone_light: "tom claro", tone_dark: "tom escuro", daysShort: "d",
    footer: "Local e privado · 127.0.0.1:13690 · zero dependências · seu brief nunca sai desta máquina",
    error: "Não foi possível desenhar o plano: ",
  },
  es: {
    title: "Taller de Fiestas Populares", kicker: "ARA 1369 · mesa de disfraces",
    subtitle: "Planifica tu proyecto original inspirado en fiestas: fases, presupuesto, materiales reutilizados, paleta y accesibilidad — en una sola mesa.",
    respect: "La inspiración no es copia. No reproduzcas símbolos, trajes ni rituales sagrados o restringidos; acredita y consulta a las comunidades de origen. Este taller planifica tu proyecto original.",
    swatches: "Muestras de tela y color — haz clic en una", swatchHint: "Haz clic en una muestra para inspeccionarla",
    formTitle: "Brief del proyecto", name: "Nombre del proyecto", inspiration: "Inspiración (tu etiqueta genérica)",
    audience: "Público", budget: "Presupuesto", days: "Días disponibles", participants: "Participantes",
    materials: "Materiales — uno por línea: nombre | costo | reutilizado",
    palette: "Paleta — colores hex, separados por comas",
    accessibility: "Accesibilidad — separada por comas",
    demoBtn: "Cargar demo ficticia", designBtn: "Diseñar el plan",
    readiness: "Preparación", perParticipant: "Presupuesto / participante",
    reuse: "Reutilización de materiales", remaining: "Restante tras materiales",
    phases: "Cintas de fases", warnings: "Avisos", checklist: "Lista de verificación",
    noWarnings: "Sin avisos — la mesa está ordenada.", fictional: "Datos ficticios de la demo",
    phase_listen: "Escuchar y acreditar", phase_design: "Diseño y paleta",
    phase_make: "Confeccionar disfraces y utilería", phase_rehearse: "Ensayar y revisar accesibilidad",
    phase_celebrate: "Celebrar y cerrar",
    check_credit_and_consult: "Acredita la inspiración y consulta a su comunidad de origen",
    check_confirm_audience_needs: "Confirma las necesidades del público con quienes vienen",
    check_sketch_original_designs: "Dibuja creaciones originales tuyas",
    check_test_palette_contrast: "Prueba el contraste de la paleta de día y de noche",
    check_sort_reused_materials: "Separa los materiales reutilizados antes de comprar",
    check_fit_and_movement_test: "Prueba de ajuste y movimiento de cada disfraz",
    check_accessibility_walkthrough: "Recorrido de accesibilidad por toda la ruta",
    check_rehearse_flow_and_timing: "Ensaya flujo, tiempos y salidas",
    check_welcome_and_signage: "Punto de bienvenida y señalización clara",
    check_return_reuse_and_thank: "Devuelve, reutiliza, guarda y agradece a todos",
    warn_over_budget: "Los materiales cuestan más que el presupuesto",
    warn_budget_tight: "Los materiales usan casi todo el presupuesto",
    warn_no_accessibility: "Lista de accesibilidad vacía",
    warn_thin_accessibility: "Pocos ítems de accesibilidad — apunta a cinco",
    warn_short_deadline: "Plazo muy corto",
    warn_crowded_schedule: "Muchos participantes por día",
    warn_no_materials: "Ningún material listado todavía",
    warn_low_reuse: "Reutilización de materiales baja",
    warn_empty_palette: "Ningún color en la paleta todavía",
    warn_palette_too_wide: "Paleta demasiado amplia — ocho colores o menos se leen mejor",
    warn_no_inspiration_label: "Nombra la inspiración con tus palabras y acredita su fuente",
    tone_light: "tono claro", tone_dark: "tono oscuro", daysShort: "d",
    footer: "Local y privado · 127.0.0.1:13690 · cero dependencias · tu brief nunca sale de esta máquina",
    error: "No se pudo diseñar el plan: ",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1369 · Popular Festival Atelier</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#F5F0FF;
background:radial-gradient(900px 500px at 85% -10%,#4C1D95 0,transparent 60%),
radial-gradient(700px 420px at -10% 30%,#831843 0,transparent 55%),#160B2E;min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
nav{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.pill{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:999px;
padding:7px 14px;font-size:13px;backdrop-filter:blur(8px)}
.langs{display:flex;gap:6px}.langs button{cursor:pointer;border-radius:999px;padding:7px 14px;
border:1px solid rgba(255,255,255,.25);background:transparent;color:#EDE9FE;font-weight:700}
.langs button.on{background:#F472B6;color:#2A0A1E;border-color:#F472B6}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 8px;line-height:1.05}
h1 .neon{color:#FACC15;text-shadow:0 0 22px rgba(250,204,21,.55)}
.sub{color:#CDBEF2;max-width:720px;font-size:17px}
.respect{border-left:4px solid #22D3EE;background:rgba(34,211,238,.09);border-radius:12px;
padding:12px 16px;color:#D9F6FD;max-width:820px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-top:18px}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:22px;
padding:18px;backdrop-filter:blur(10px);box-shadow:0 18px 40px rgba(0,0,0,.35)}
.card h2{margin:0 0 12px;font-size:18px}
.swatches{display:flex;flex-wrap:wrap;gap:10px}
.swatch{width:74px;height:92px;border-radius:12px;border:2px solid rgba(255,255,255,.35);cursor:pointer;
position:relative;overflow:hidden;padding:0}
.swatch::after{content:"";position:absolute;inset:0;
background:repeating-linear-gradient(45deg,rgba(255,255,255,.14) 0 4px,transparent 4px 9px)}
.swatch.sel{border-color:#FACC15;box-shadow:0 0 0 3px rgba(250,204,21,.4)}
#swatchInfo{margin-top:12px;color:#EDE9FE;font-weight:600;min-height:22px}
label{display:block;font-size:13px;color:#CDBEF2;margin:10px 0 4px}
input,textarea{width:100%;border-radius:12px;border:1px solid rgba(255,255,255,.22);
background:rgba(10,4,28,.65);color:#fff;padding:10px 12px;font:inherit}
.row{display:flex;flex-wrap:wrap;gap:12px}.row>div{flex:1 1 110px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.btn{cursor:pointer;border:0;border-radius:999px;padding:12px 20px;font-weight:800;font-size:15px}
.btn.main{background:linear-gradient(90deg,#7C3AED,#F472B6);color:#fff}
.btn.ghost{background:rgba(255,255,255,.1);color:#EDE9FE;border:1px solid rgba(255,255,255,.25)}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.num{background:rgba(10,4,28,.55);border-radius:16px;padding:14px}
.num b{display:block;font-size:34px;color:#FACC15}.num span{color:#CDBEF2;font-size:13px}
.ribbon{margin:10px 0}.ribbon .lab{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:14px}
.bar{height:20px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:4px}
.bar i{display:block;height:100%;border-radius:999px}
ul{margin:6px 0;padding-left:20px;color:#EDE9FE}li{margin:5px 0}
.warn{color:#FDE68A}.badge{display:inline-block;background:#FACC15;color:#3A2A00;border-radius:999px;
padding:2px 10px;font-size:12px;font-weight:800;margin-left:8px}
footer{color:#9D8BC7;font-size:13px;margin-top:22px}
</style>
</head>
<body>
<div class="wrap">
<nav><span class="pill" data-i18n="kicker"></span>
<span class="langs">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
</span></nav>
<h1><span data-i18n="title"></span> <span class="neon">✂</span></h1>
<p class="sub" data-i18n="subtitle"></p>
<p class="respect" data-i18n="respect"></p>

<div class="grid">
<section class="card">
<h2 data-i18n="swatches"></h2>
<div class="swatches" id="swatches"></div>
<div id="swatchInfo"></div>
</section>

<section class="card">
<h2 data-i18n="formTitle"></h2>
<label data-i18n="name"></label><input id="f-name">
<label data-i18n="inspiration"></label><input id="f-inspiration">
<label data-i18n="audience"></label><input id="f-audience">
<div class="row">
<div><label data-i18n="budget"></label><input id="f-budget" type="number" min="0"></div>
<div><label data-i18n="days"></label><input id="f-days" type="number" min="1"></div>
<div><label data-i18n="participants"></label><input id="f-participants" type="number" min="1"></div>
</div>
<label data-i18n="materials"></label><textarea id="f-materials" rows="5"></textarea>
<label data-i18n="palette"></label><input id="f-palette">
<label data-i18n="accessibility"></label><input id="f-accessibility">
<div class="btns">
<button class="btn main" id="btn-design" data-i18n="designBtn"></button>
<button class="btn ghost" id="btn-demo" data-i18n="demoBtn"></button>
</div>
<div id="err" class="warn"></div>
</section>
</div>

<div class="grid">
<section class="card"><div class="nums" id="nums"></div></section>
<section class="card"><h2 data-i18n="phases"></h2><div id="ribbons"></div></section>
<section class="card"><h2 data-i18n="warnings"></h2><div id="warnings"></div>
<h2 style="margin-top:18px" data-i18n="checklist"></h2><ul id="checklist"></ul></section>
</div>
<footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
var D=JSON.parse(document.getElementById("i18n-data").textContent);
var lang=localStorage.getItem("ara1369-lang") || "en";
if(!D[lang])lang="en";
var plan=null,selected=-1;
var CORES=["#A78BFA","#F472B6","#7C3AED","#22D3EE","#FACC15"];
function t(k){return D[lang][k]||k;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  document.title="ARA 1369 · "+t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on",b.getAttribute("data-lang")===lang);});
  if(plan)render(plan);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click",function(){lang=b.getAttribute("data-lang");
    localStorage.setItem("ara1369-lang",lang);applyLang();});});
function render(p){
  plan=p;
  var sw=document.getElementById("swatches");sw.innerHTML="";
  p.palette.forEach(function(c,i){
    var b=document.createElement("button");b.className="swatch"+(i===selected?" sel":"");
    b.style.background=c.hex;b.title=c.hex;
    b.addEventListener("click",function(){selected=i;render(p);});
    sw.appendChild(b);});
  var info=document.getElementById("swatchInfo");
  if(selected>=0&&p.palette[selected]){var c=p.palette[selected];
    info.textContent=c.hex+" · "+t("tone_"+c.tone)+" · L="+c.luminance;}
  else info.textContent=t("swatchHint");
  var nums=[[p.readinessScore+"/100","readiness"],[p.costPerParticipant,"perParticipant"],
    [p.reuseIndexPct+"%","reuse"],[p.budgetRemaining,"remaining"]];
  document.getElementById("nums").innerHTML=nums.map(function(n){
    return '<div class="num"><b>'+esc(n[0])+'</b><span>'+esc(t(n[1]))+'</span></div>';}).join("");
  document.getElementById("ribbons").innerHTML=p.phases.map(function(f,i){
    return '<div class="ribbon"><div class="lab"><span>'+esc(t("phase_"+f.id))+'</span><span>'+
      f.days+t("daysShort")+" · "+f.budgetSharePct+"% · "+f.budgetAmount+
      '</span></div><div class="bar"><i style="width:'+Math.max(6,f.budgetSharePct*2)+
      '%;background:'+CORES[i]+'"></i></div></div>';}).join("");
  document.getElementById("warnings").innerHTML=p.warnings.length?
    "<ul>"+p.warnings.map(function(w){
      return '<li class="warn">['+esc(w.severity)+"] "+esc(t("warn_"+w.code))+" — "+esc(w.detail)+"</li>";}).join("")+"</ul>"
    :"<p>"+esc(t("noWarnings"))+"</p>";
  document.getElementById("checklist").innerHTML=p.checklist.map(function(c){
    return "<li>"+esc(t("check_"+c.id))+"</li>";}).join("");
}
function fillForm(p){
  document.getElementById("f-name").value=p.name;
  document.getElementById("f-inspiration").value=p.inspiration;
  document.getElementById("f-audience").value=p.audience;
  document.getElementById("f-budget").value=p.budget;
  document.getElementById("f-days").value=p.days;
  document.getElementById("f-participants").value=p.participants;
  document.getElementById("f-materials").value=p.materials.map(function(m){
    return m.name+" | "+m.cost+(m.reused?" | reused":"");}).join("\\n");
  document.getElementById("f-palette").value=p.palette.map(function(c){return c.hex;}).join(", ");
  document.getElementById("f-accessibility").value=p.accessibility.join(", ");
}
function loadDemo(){
  fetch("/api/demo").then(function(r){return r.json();}).then(function(p){
    selected=-1;fillForm(p);render(p);
    document.getElementById("err").innerHTML=esc(t("fictional"))+'<span class="badge">demo</span>';
  });
}
document.getElementById("btn-demo").addEventListener("click",loadDemo);
document.getElementById("btn-design").addEventListener("click",function(){
  var mats=document.getElementById("f-materials").value.split("\\n").filter(function(l){return l.trim();})
    .map(function(l){var a=l.split("|").map(function(x){return x.trim();});
      return {name:a[0],cost:Number(a[1]||0),reused:/reus|reaprov|reutil/i.test(a[2]||"")};});
  var brief={name:document.getElementById("f-name").value,
    inspiration:document.getElementById("f-inspiration").value,
    audience:document.getElementById("f-audience").value,
    budget:Number(document.getElementById("f-budget").value),
    days:Number(document.getElementById("f-days").value),
    participants:Number(document.getElementById("f-participants").value),
    materials:mats,
    palette:document.getElementById("f-palette").value.split(",").map(function(x){return x.trim();}).filter(Boolean),
    accessibility:document.getElementById("f-accessibility").value.split(",").map(function(x){return x.trim();}).filter(Boolean)};
  fetch("/api/design",{method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify(brief)}).then(function(r){return r.json();}).then(function(p){
      if(p.error){document.getElementById("err").textContent=t("error")+p.error;return;}
      document.getElementById("err").textContent="";selected=-1;render(p);});
});
applyLang();loadDemo();
</script>
</body>
</html>
`;
}
