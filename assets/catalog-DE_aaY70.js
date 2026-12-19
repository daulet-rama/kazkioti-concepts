const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diagram-DzmVR2Zi.js","./diagram-BG1Y-lJ4.css"])))=>i.map(i=>d[i]);
import{a as C,_ as V}from"./index-rM_gDIHT.js";import{m as T}from"./models-Bw3qlOEU.js";import{piece as q}from"./pieces-BbqvpJkg.js";import{s as H,a as I,t as a,r as h,e as s,p as j,b,i as x,c as M,m as f,d as y,f as R,g as z,h as B,j as k,k as U}from"./rentgen-B458dwIU.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./search-KbSdyWGk.js";import"./index-BmzcEUQb.js";import"./index-DdiYEUla.js";import"./sheet-BITWPPC2.js";const D=()=>document.documentElement.lang,O=({pos:t,posText:n})=>t==="*"?n:a("Поз. "+n,n+"-позиция"),L=(t,n)=>a("Стр. "+t,t+"-парақ")+(n?" · "+O(n):""),F=()=>a("Узел","Торап"),P=()=>f(a("Отдельного артикула в каталоге нет","Каталогта жеке артикулы жоқ")),N=()=>a("Этого узла в 3D нет. Место смотрите на схеме","Бұл торап 3D-де жоқ. Орнын сызбадан қараңыз"),A=()=>a("3D по фото и схемам, форма деталей приблизительная","3D фото мен сызбалар бойынша жасалған, бөлшектердің пішіні шамамен берілген"),G=()=>`<p class="translation">${a("Названия переведены с заводского каталога, механик их ещё не сверял. Артикулы точные","Атаулар зауыт каталогынан аударылған, механик әлі тексермеген. Артикулдар дәл")}</p>`;function J(t,n){if(t.view.absent)return N();if(t.view.exact)return"";const o=s(n.name);return a("Показан узел «"+o+"». Сама деталь на схеме","Торап көрсетілген: «"+o+"». Бөлшектің өзі сызбада")+", "+s(O(t.place).toLowerCase())}function E(t,n){return!t||t===1?"":`<section class="scheme">
    ${b("expand",`<strong>${a("Схема","Сызба")}</strong><span>${s(L(t,n))}</span>${x("expand",18)}`,null,"scheme-caption")}
    <div data-t="diagram" data-page="${t}" data-pos="${n?n.pos:""}"></div>
    <div class="scheme-tools">${k("less","minus",a("Уменьшить","Кішірейту"))}${k("reset","rotate-ccw",a("Исходный масштаб","Бастапқы масштаб"))}${k("more","plus",a("Увеличить","Үлкейту"))}</div>
    <div class="matches"></div>
    ${n?.conflict?f(a("Номера на схеме и в таблице расходятся. Сверьте с механиком.","Сызба мен кестедегі нөмірлер әртүрлі. Механиктен нақтылаңыз.")):""}
  </section>`}async function ot(t,n,o,i){const{createDiagram:l}=await V(async()=>{const{createDiagram:r}=await import("./diagram-DzmVR2Zi.js");return{createDiagram:r}},__vite__mapDeps([0,1]),import.meta.url);if(!t.isConnected)return;const{page:c,pos:u}=t.dataset,d=l(t,{page:+c,lang:D(),theme:{ink:"#17212a",accent:"#ee3437",paper:"#fff",font:"Onest Variable, sans-serif"}}),e=t.querySelector(".diagram"),{width:m,height:g}=e.viewBox.baseVal;return t.style.setProperty("--sheet-ratio",`${m} / ${g}`),D()==="kk"&&e.setAttribute("aria-label",`Сызба, ${c}-парақ`),u&&u!=="*"&&d.select(u),t.clientHeight<=70&&d.zoom(2.3),d.on("pick",async r=>{let $;try{({default:$}=await V(()=>import("./parts-BSwRtuWg.js"),[],import.meta.url))}catch{t.isConnected&&i();return}if(!t.isConnected)return;const v=Object.keys($).filter(_=>$[_].occurrences.some(w=>w.page===+c&&w.pos===+r));if(v.length===1)return o(v[0],+c,+r);const p=t.parentElement.querySelector(".matches");p.innerHTML=(v.length?G():"")+v.map(_=>{const w=n.part(_,{page:+c,pos:+r}),S=s(w.name)+j(w.place)+(w.code?`<small>${s(w.code)}</small>`:"");return h("position",S,"circle-dot","",`data-id="${s(_)}" data-page="${c}" data-pos="${r}"`)}).join(""),p.scrollIntoView({block:"nearest"})}),d}function it(t,n,o,i,l){if(!t.length)return`<div class="empty">${x("search",34)}<h2>${a("Совпадений нет","Ештеңе табылмады")}</h2>
    ${f(a("Проверьте артикул или введите часть названия.","Артикулды тексеріңіз немесе атаудың бір бөлігін енгізіңіз."))}${y({name:i})}</div>${R()}`;const c=e=>t.filter(m=>m.type===e).length,u=[["part",a("Деталей","Бөлшектер")],["unit",a("Узлов","Тораптар")],["model",a("Моделей","Модельдер")]].filter(([e])=>c(e)).map(([e,m])=>m+" "+c(e)).join("   ·   "),d=t[0];return`<div class="totals${l?" partial":""}" role="status">${l?a("Точного совпадения нет. Похожее:","Дәл сәйкестік жоқ. Ұқсастары:"):n?a("Точное совпадение","Дәл сәйкестік"):u}</div>`+(c("part")?G():"")+t.map((e,m)=>{const g=e.catalogue?a("Каталог запчастей","Қосалқы бөлшектер каталогы"):e.scheme?L(e.scheme.page):e.type==="unit"?F():e.type==="model"?e.power+" "+a("л.с.","а.к."):a("Деталь","Бөлшек"),r=e.type==="model"?e.thumbnail:e.view.exact?z(e.view).src:null,$=e.type==="unit"?a("Связанный узел","Қатысты торап"):a("Связанная деталь","Қатысты бөлшек");return`<button data-t="result" data-act="hit" data-index="${m}" data-result="${s(e.id)}" id="hit-${m}" class="hit">
        <span class="mini">${r?`<img src="${r}" alt="" loading="lazy">`:x(e.catalogue?"list-filter":e.type==="unit"?"box":"cog",23)}</span>
        <span class="match">
        ${e.corrected?`<small>${s(e.corrected.from)} → ${s(e.corrected.to)}</small>`:""}
        ${e.requested&&e.type!=="model"?`<small>${s(e.requested)} · ${a("В каталоге нет отдельной позиции.","Каталогта жеке нөмірі жоқ.")} ${$}</small>`:""}
        <strong>${s(e.scheme?e.scheme[D()]:e.name)}</strong>
        ${j(e.place)}
        <small>${e.type==="part"&&e.code?s(e.code)+" · ":""}${g}</small>
        ${e.notice?`<small>${s(e.notice)}</small>`:""}</span>
        ${x("chevron-right",18)}</button>`}).join("")+(n&&d.type==="part"?E(d.page,d.place)+(d.view.absent?f(N()):h("unit",F()+" · "+s(o.unit(d.unit).name),"box","",`data-id="${d.unit}"`)):"")}function ct(t,n){const o=n.unit(t.unit),i=t.incompleteCode||t.ambiguous||t.doubt,{place:l}=t,c=J(t,o),u=c?`<p class="clarify">${c}</p>`:"",d=`<div class="article-id">
      ${t.code?b("copy",s(t.code)+x("copy",18),null,"code",`data-t="copy" title="${a("Скопировать артикул","Артикулды көшіру")}"`):P()}
      <span>${s(l.qtyText)}${M(t)}</span>
    </div>${j(l)}`;return`<article data-t="part" class="${t.name.length>36?"long-name":""}">
    <h1>${s(t.name)}</h1>
    ${l.noteText?d+u:u+d}
    ${i?f(a("Проверьте обозначение и позицию в каталоге перед заказом.","Тапсырыс алдында каталогтағы белгі мен позицияны тексеріңіз.")):""}
    ${E(l.page,l)}
    ${y(t)}
    <div class="placement">${a("Для DF804E и DF904E","DF804E және DF904E үшін")}
    ${f(a("Перед заказом сверьте серийный номер.","Тапсырыс алдында сериялық нөмірін тексеріңіз."))}</div>
    ${t.view.absent?"":h("unit",F()+" · "+s(o.name),"box","",`data-id="${t.unit}"`)}
    <h3>${a("Места установки","Орнату орындары")} · ${t.occurrences.length}</h3>
    ${t.occurrences.map(e=>b("position",`<span>${s([L(e.page,e),e.qtyText].filter(Boolean).join(" · "))}${j(e)}<small>${s(e.original)}</small></span>`,e.page===l.page&&e.pos===l.pos?"circle-check":"circle-dot","line",`data-id="${s(t.id)}" data-page="${e.page}" data-pos="${e.pos}"`)).join("")}
    </article>`}function rt(t,n){return`<div class="pair">${b("show",t==="isolated"?a("Собрать","Жинау"):t==="locate"?a("Общий вид","Жалпы көрініс"):a("Показать на тракторе","Тракторда көрсету"),"tractor","primary",'data-t="show"')}
    ${n?b("isolate",t==="isolated"?a("На схеме","Сызбада"):a("Отдельно","Бөлек"),"box","soft",'data-t="isolate"'):""}</div>`}function K(t,n){const o=n!=null?H[n][3]:Object.keys(C);return`<div class="index">${n!=null?`<h1>${I(n)}</h1>`:""}
    <div class="totals">${a("Узлов","Тораптар")} ${o.length} · ${a("С разборкой","Бөлшектенеді")} ${o.filter(i=>C[i].split).length}</div>
    ${o.map(i=>{const l=t.unit(i);return h("unit",s(l.name),l.split?"layers":"box","",`data-id="${i}" data-t="unit"`)}).join("")}</div>`}function lt(t,n,o){const{doors:i,hood:l,amount:c,engine:u,xray:d}=n,e=T.find(r=>r.id==="df904"),m=[[a("Двигатель","Қозғалтқыш"),e.engine],[a("Мощность","Қуат"),e.power+" "+a("л.с.","а.к.")],[a("Привод","Жетек"),e.drive],[a("Передачи","Берілістер"),e.gearbox],[a("Бак","Бак"),e.tank+" л"],[a("Масса","Салмақ"),e.mass.toLocaleString("ru-RU")+" кг"]],g=(r,$,v,p)=>b(r,$,v,"toggle",`data-t="${r}" aria-pressed="${!!p}"`);return`<div class="machine">
    <span class="machine-brand">${s(e.brand)}</span>
    <h1>DF904E</h1>
    ${o?`<div class="angles">${["overview","sideView","backView","engine"].map((r,$)=>b("still",`<img src="./variants/rentgen/${r}.webp" alt="${[a("Спереди","Алдынан"),a("Сбоку","Жанынан"),a("Сзади","Артынан"),a("Двигатель","Қозғалтқыш")][$]}">`,null,"",`data-id="${r}" aria-pressed="${r===(n.still||"overview")}"`)).join("")}</div>`:`<div class="switches">${g("hood",a("Капот","Капот"),"hood",l)}${g("doors",a("Двери","Есіктер"),"door-open",i)}</div>
    <div class="machine-range">${B(c)}</div>
    <div class="switches">${g("engine",a("Под капот","Қозғалтқыш"),"fan",u)}${g("xray",a("Рентген","Рентген"),"scan",d)}</div>`}
    <details id="units"><summary>${x("box")}${a("Каталог узлов","Тораптар тізімі")}<b>${Object.keys(C).length}</b>${x("chevron-down",18)}</summary>${K(t)}</details>
    ${h("photo",a("Сравнить с фото","Фотомен салыстыру"),"image")}
    ${o?h("no3d",a("Включить 3D","3D қосу"),"box"):h("png",a("Сохранить PNG","PNG сақтау"),"download","",'data-t="png"')}
    <h3>${a("Характеристики DF904","DF904 сипаттамалары")}</h3>
    ${e.notice?f(s(e.notice[D()])):""}
    <dl>${m.map(([r,$])=>`<div><dt>${r}</dt><dd>${s($)}</dd></div>`).join("")}</dl>
    ${h("spec",a("Все характеристики","Барлық сипаттамалар"),"gauge")}
    ${f(A())}
    ${y({model:"DF904E"})}
  </div>`}function Q(t){const n=new Map;for(const o of t.nodes){const i=q(o,D());i&&!n.has(i.name)&&n.set(i.name,o)}return`<p class="spread-hint">${U()}</p>
    <div class="piece-list">${Array.from(n,([o,i])=>b("piece",s(o),null,"toggle",`data-id="${i}"`)).join("")}</div>`}function dt(t,n){return`<article class="piece"><h1>${s(t.name)}</h1>
    ${t.refs.length?t.refs.map(({code:o,page:i,pos:l})=>{const c=n.part(o,{page:i,pos:l})?.place;return`<div class="unit-code">${s(o)}</div>${j(c)}
        ${h("position",a("Карточка детали","Бөлшек картасы"),"box","",`data-id="${s(o)}" data-page="${i}" data-pos="${l}"`)}
        ${y({name:t.name,code:o,place:c})}`}).join(""):P()+y(t)}
    </article>`}function $t(t,n,o,i,l){const c=t.pages.includes(n.page)?n.page:t.page,u=t.schemes.find(p=>p.page===c),d=t.pages.length>1?`<div class="pages">
    <span class="sub">${a("Страницы","Парақтар")}</span>
    ${t.pages.map(p=>b("page",p,null,p===c?"soft":"",`data-page="${p}" aria-label="${a("Страница "+p,p+"-парақ")}" aria-current="${p===c?"page":"false"}"`)).join("")}
  </div>`:"",e=h("units",a("Все узлы","Барлық тораптар"),"list-filter");if(u?.absent){const p=u[D()];return`<article class="unit-card">
      <h1>${s(p)}</h1>
      <p class="clarify">${N()}</p>
      ${d}${E(c)}${y({name:p})}${e}
    </article>`}const{name:m,codeName:g,schematic:r}=t,$=i?null:t.code,v=$&&l.part($)?.place;return`<article class="unit-card">
    <h1>${s(m)}</h1>
    ${i?`<strong class="context">${s(i)}</strong>`:""}
    ${$?`<div class="unit-code">${g?"<small>"+s(g)+":</small> ":""}${s($)}</div>`:P()}
    ${j(v)}
    ${!o&&n.split?Q(t):""}
    ${r?f(a("Условная модель, показывает устройство узла","Шартты модель, тораптың құрылысын көрсетеді")):""}
    ${$?"":y({name:i||m})}
    ${d}
    ${E(c)}
    ${$?y({name:g||m,code:$,place:v}):""}
    <p>${s(t.description[D()])}</p>
    ${r?"":h("photo",a("Сравнить с фото","Фотомен салыстыру"),"image")}
    ${o?"":h("png",a("Сохранить PNG","PNG сақтау"),"download","",'data-t="png"')}
    ${e}
    ${r?"":f(A())}
  </article>`}export{K as catalog,ot as mountScheme,rt as partActions,ct as partCard,dt as pieceCard,it as results,lt as tractor,$t as unitCard};
