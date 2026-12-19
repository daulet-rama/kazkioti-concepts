import{m as J}from"./models-Bw3qlOEU.js";import{e as q,d as N}from"./rentgen-Ck7WIGaY.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./index-DquszPCt.js";import"./search-Co_T2izX.js";import"./pieces-BbqvpJkg.js";import"./index-BmzcEUQb.js";import"./index-DdiYEUla.js";import"./sheet-BITWPPC2.js";const w=[...J].sort((o,m)=>o.power-m.power),P=[...new Set(w.map(o=>o.power))],H=o=>o.toLocaleString("ru-RU")+" ₸",b=o=>o.name.slice(o.brand.length+1),O=o=>o?.toLowerCase().replace(/^df(804|904)e$/,"df$1").replace(/^df804$/,"dongfeng-df804");function K(o){const m={"Сухое, одинарное":"Құрғақ, бір дискілі","Сухое, двухдисковое":"Құрғақ, екі дискілі","Двойное, сухое":"Қосарлы, құрғақ",Автоматическое:"Автоматты"},c=o("л.с.","а.к.");return{hp:c,prices:[[o("Цена без НДС","ҚҚС-сыз бағасы"),e=>H(e.price)],[o("Субсидия","Субсидия"),e=>H(e.subsidy)],[o("С субсидией, без НДС","Субсидиямен, ҚҚС-сыз"),e=>H(e.subsidizedPrice)]],key:[[o("Мощность","Қуаты"),e=>`${e.power} ${c}`],[o("Привод","Жетек"),e=>e.drive],[o("Масса","Салмақ"),e=>`${e.mass.toLocaleString("ru-RU")} кг`]],other:[[o("Двигатель","Қозғалтқыш"),e=>e.engine],[o("Цилиндры","Цилиндр саны"),e=>e.cylinders],[o("Объём двигателя","Қозғалтқыш көлемі"),e=>`${e.displacement} см³`],[o("Топливный бак","Отын багы"),e=>`${e.tank} л`],[o("Передачи","Берілістер"),e=>e.gearbox==="Бесступенчатая"?o(e.gearbox,"Сатысыз"):e.gearbox],[o("Трансмиссия","Трансмиссия"),e=>e.transmission.startsWith("Электрическая")?o("Электрическая","Электрлі"):o("Механическая","Механикалық")],[o("Сцепление","Ілініс"),e=>o(e.clutch,m[e.clutch])],[o("Обороты ВОМ","ҚАБ айналымы"),e=>o(e.pto,e.pto.replace("об/мин","айн/мин"))],[o("Длина","Ұзындығы"),e=>`${e.length} мм`],[o("Ширина","Ені"),e=>`${e.width} мм`],[o("Высота","Биіктігі"),e=>`${e.height} мм`],[o("Колёсная база","Дөңгелек базасы"),e=>e.wheelbase&&`${e.wheelbase} мм`]]}}function Q(o,m,c,{lang:e,compare:E,icon:h,go:x,saveComparison:v,closeComparison:u}){const l=V(E);l.length||l.push(o);const D=()=>w.filter(a=>!l.includes(a)).sort((a,$)=>Math.abs(a.power-l[0].power)-Math.abs($.power-l[0].power))[0];l.length<2&&l.push(D());const s=document.createElement("dialog");s.className="model-comparison",s.setAttribute("aria-labelledby","compare-title"),s.innerHTML=`
    <div class="compare-top">
      <h2 id="compare-title">${c("Сравнение","Салыстыру")}</h2>
      <button class="compare-size"></button>
      <button class="compare-close" autofocus aria-label="${c("Закрыть","Жабу")}">${h("x",22)}</button>
    </div>
    <div class="compare-grid" tabindex="0" role="region" aria-label="${c("Характеристики","Сипаттамалары")}">
      <div class="compare-selectors"></div>
      <div class="compare-open"></div>
      <div class="compare-notices"></div>
      <dl></dl>
    </div>
    <div class="compare-contact"></div>`;const M=s.querySelector(".compare-size"),r=s.querySelector(".compare-selectors"),L=s.querySelector(".compare-open");function S(a){const $=l.length;s.style.setProperty("--columns",$),M.innerHTML=$===2?h("plus",16)+c("Добавить","Қосу"):h("minus",16)+c("Убрать третью","Үшіншісін алып тастау"),r.innerHTML=l.map((i,y)=>`
      <label>
        <img src="${i.thumbnail}" alt="">
        <span class="model-dropdown">
          <select aria-label="${c("Модель","Модель")} ${y+1}" data-index="${y}">
            ${w.map(n=>`<option value="${n.id}" ${i===n?"selected":l.includes(n)?"disabled":""}>${q(n.name)}</option>`).join("")}
          </select>
          <strong aria-hidden="true">${b(i)}</strong>
          ${h("chevron-down",16)}
        </span>
      </label>`).join(""),L.innerHTML=l.map(i=>`
      <button data-open="${i.id}" aria-label="${c(`Открыть ${b(i)}`,`${b(i)} моделін ашу`)}">
        ${c("Открыть","Ашу")} ${h("arrow-up-right",16)}
      </button>`).join(""),s.querySelector(".compare-notices").innerHTML=l.filter(i=>i.notice).map(i=>`<p><strong>${b(i)}</strong> · ${q(i.notice[e])}</p>`).join(""),s.querySelector("dl").innerHTML=m.map(([i,y])=>`
      <div><dt>${i}</dt>${l.map(n=>`<dd>${y(n)??"—"}</dd>`).join("")}</div>`).join(""),s.querySelector(".compare-contact").innerHTML=N({model:l.map(b).join(", ")});const f=l.map(i=>i.id).join(",");E!==f&&(E=f,v(f)),a!=null&&r.querySelector(`[data-index="${a}"]`).focus({preventScroll:!0})}return r.onchange=({target:a})=>{const $=a.dataset.index;l[$]=w.find(f=>f.id===a.value),S($)},M.onclick=()=>{l.length===2?l.push(D()):l.pop(),S()},L.onclick=a=>{const $=a.target.closest("[data-open]");$&&x("models",{model:$.dataset.open})},s.querySelector(".compare-close").onclick=()=>u(),s.oncancel=a=>{a.preventDefault(),u()},s.onclick=a=>{a.target===s&&u()},S(),document.body.append(s),s.showModal(),s}function V(o){return[...new Set(o.split(",").map(O))].map(c=>w.find(e=>e.id===c)).filter(Boolean).slice(0,3)}function ie(o){const{panel:m,scene:c,lang:e,model:E,power:h,go:x,icon:v,mobile:u,no3d:l,compare:D,openComparison:s,fail:M}=o,r=(t,p)=>e==="kk"?p:t,{hp:L,prices:S,key:a,other:$}=K(r),f=P.includes(+h)?+h:0,i=w.filter(t=>!f||t.power===f),y=O(E)||"df904",n=i.find(t=>t.id===y)||i[0],F=n.id==="df904",G=n.notice?r("В 3D доступен DF904E.","3D тек DF904E үшін бар."):r(`На фото ${b(n)}. В 3D доступен DF904E.`,`${b(n)} фотосы. 3D тек DF904E үшін бар.`),T=t=>t.filter(([,p])=>p(n)!=null).map(([p,k])=>`<div><dt>${p}</dt><dd>${k(n)}</dd></div>`).join(""),z=`
    <div class="model-strip${f?" filtered":""}">
      <button class="model-prev" aria-label="${u?r("Предыдущая модель","Алдыңғы модель"):r("Предыдущие модели","Алдыңғы модельдер")}">${v("chevron-left",26)}</button>
      <div class="model-track" role="group" aria-label="${r("Модели","Модельдер")}">
        ${i.map(t=>`
          <button id="model-${t.id}" data-t="model" data-model="${t.id}" aria-pressed="${n===t}">
            <img src="${t.thumbnail}" alt="">
            <strong>${b(t)}</strong>
            <span>${t.power} ${L}</span>
            <span>${H(t.price)}</span>
            <span class="model-tax">${r("без НДС","ҚҚС-сыз")}</span>
          </button>`).join("")}
      </div>
      <button class="model-next" aria-label="${u?r("Следующая модель","Келесі модель"):r("Следующие модели","Келесі модельдер")}">${v("chevron-right",26)}</button>
    </div>`;c.innerHTML=`
    ${F?"":`
      <div class="model-photo">
        <div class="model-frame"><img src="${n.thumbnail}" alt="${n.notice?"":q(n.name)}"></div>
        <span>${G}</span>
      </div>`}
    ${u?"":z}`;const j=c.querySelector(".model-frame img");if(j){const t=new Image;t.alt=j.alt,t.src=n.photo,t.decode().then(()=>j.replaceWith(t)).catch(()=>{j.isConnected&&M()})}m.innerHTML=`
    <div class="model-info">
      <div class="model-tools">
        <label class="model-dropdown">
          <select data-t="power" aria-label="${a[0][0]}">
            <option value="">${r("Любая мощность","Кез келген қуат")}</option>
            ${P.map(t=>`<option value="${t}" ${f===t?"selected":""}>${t} ${L}</option>`).join("")}
          </select>
          ${v("chevron-down",18)}
        </label>
        <button data-t="compare" aria-haspopup="dialog">${v("columns-2",18)} ${r("Сравнить","Салыстыру")}</button>
      </div>
      ${u?z:""}
      <div class="model-name">
        <span>${q(n.brand)}</span>
        <h1 ${b(n).length>6?'class="model-long"':""}>${b(n)}</h1>
      </div>
      ${n.notice?`<p class="model-notice">${q(n.notice[e])}</p>`:""}
      <dl class="model-stats">${T(a)}</dl>
      <dl class="model-prices">${T(S)}</dl>
      <div class="model-actions">
        ${N({model:b(n)})}
        ${F?`<button id="model-inspect" data-inspect>${v("box",20)} ${l?r("Обзор DF904E","DF904E шолуы"):r("Открыть DF904E в 3D","DF904E моделін 3D-де ашу")}</button>`:""}
      </div>
      <h3>${r("Характеристики","Сипаттамалары")}</h3>
      <dl class="model-specs">${T($)}</dl>
    </div>`;const d=(u?m:c).querySelector(".model-track"),g=d.querySelector('[aria-pressed="true"]'),W=d.previousElementSibling,R=d.nextElementSibling,A=m.querySelector('[data-t="power"]');function C(){W.disabled=u?!g.previousElementSibling:d.scrollLeft<2,R.disabled=u?!g.nextElementSibling:d.scrollLeft+d.clientWidth>=d.scrollWidth-2}function U(t){if(u){(t<0?g.previousElementSibling:g.nextElementSibling)?.click();return}d.scrollBy({left:t*d.clientWidth*.85,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}W.onclick=()=>U(-1),R.onclick=()=>U(1),d.onscroll=C,d.onkeydown=t=>{const p=t.target.closest("[data-model]");if(!p)return;const k={ArrowLeft:p.previousElementSibling,ArrowRight:p.nextElementSibling,Home:d.firstElementChild,End:d.lastElementChild}[t.key];k&&(t.preventDefault(),k.focus())};const B=new ResizeObserver(()=>{const t=getComputedStyle(g).scrollSnapAlign==="start";d.scrollLeft=g.offsetLeft-(t?0:(d.clientWidth-g.offsetWidth)/2),C()});B.observe(d),d.onclick=t=>{const p=t.target.closest("[data-model]");!p||g===p||(x("models",{model:p.dataset.model,power:f||void 0}),t.detail||(u?m:c).querySelector('[data-model][aria-pressed="true"]')?.focus({preventScroll:!0}))},A.onchange=()=>{const t=+A.value,p=!t||n.power===t?n:w.find(k=>k.power===t);x("models",{model:p.id,power:t||void 0}),m.querySelector('[data-t="power"]')?.focus({preventScroll:!0})},m.querySelector('[data-t="compare"]').onclick=()=>s();const I=D?Q(n,[...S,...a,...$],r,o):null;return F&&(m.querySelector("[data-inspect]").onclick=()=>x("tractor")),()=>{B.disconnect(),I?.close(),I?.remove()}}export{ie as renderModels};
