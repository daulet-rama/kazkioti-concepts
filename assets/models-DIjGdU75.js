import{m as X}from"./models-Bw3qlOEU.js";import{c as V}from"./contact-BG4K2OoX.js";import"./step-F9TpHmhF.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./index-CtCngjqt.js";import"./index-DdiYEUla.js";import"./index-BmzcEUQb.js";import"./menu-LAWyU0zb.js";import"./arrow-down-D5bx41Zj.js";import"./pieces-BbqvpJkg.js";const L=[...X].sort((t,i)=>t.power-i.power),B=[[40,90],[120,180],[210,260]],b=t=>t.name.replace(t.brand+" ",""),q=t=>t.toLocaleString("ru-RU")+" ₸",S=t=>L.find(i=>i.id===t||b(i).toLowerCase()===t?.toLowerCase());function M(t,i=!1){const l=i?"":`loading="lazy" srcset="${t.thumbnail} 480w, ${t.photo} 1200w"
    sizes="auto, (max-width: 700px) 88vw, (max-width: 1100px) 42vw, 27vw"`;return`<span class="fleet-photo" data-photo="${t.id}">
    <img src="${i?t.photo:t.thumbnail}" ${l} alt="${i&&t.id!=="dongfeng-1804"?t.name:""}" draggable="false">
  </span>`}function U(t){const i={Бесступенчатая:"Сатысыз",Механическая:"Механикалық",Механика:"Механикалық","Электрическая трансмиссия":"Электрлі трансмиссия","Сухое, одинарное":"Құрғақ, бір дискілі","Сухое, двухдисковое":"Құрғақ, қос дискілі","Двойное, сухое":"Қосарлы, құрғақ",Автоматическое:"Автоматты"},l=e=>t(e==="Механика"?"Механическая":e,i[e]||e);return[[t("Цена без НДС","ҚҚС-сыз баға"),e=>q(e.price)],[t("Субсидия","Субсидия"),e=>q(e.subsidy)],[t("С субсидией, без НДС","Субсидиямен, ҚҚС-сыз"),e=>q(e.subsidizedPrice)],[t("Мощность","Қуаты"),e=>e.power+t(" л. с."," а. к.")],[t("Двигатель","Қозғалтқыш"),e=>e.engine],[t("Цилиндры","Цилиндр саны"),e=>e.cylinders],[t("Объём двигателя","Қозғалтқыш көлемі"),e=>e.displacement+" см³"],[t("Топливный бак","Отын багы"),e=>e.tank+" л"],[t("Привод","Жетек"),e=>e.drive],[t("Трансмиссия","Трансмиссия"),e=>l(e.transmission.split(" / ")[0])],[t("Передачи","Берілістер"),e=>l(e.gearbox)],[t("ВОМ","Қуат алу білігі"),e=>t(e.pto,e.pto.replace("об/мин","айн/мин"))],[t("Сцепление","Ілініс"),e=>l(e.clutch)],[t("Длина","Ұзындығы"),e=>e.length+" мм"],[t("Ширина","Ені"),e=>e.width+" мм"],[t("Высота","Биіктігі"),e=>e.height+" мм"],[t("Колёсная база","Дөңгелек базасы"),e=>e.wheelbase&&e.wheelbase+" мм"],[t("Масса","Массасы"),e=>e.mass+" кг"]]}function re(t){const{root:i,t:l,icon:e,go:h,route:u,updateUrl:E,notify:W}=t,p=new Set((u.picked||"").split(",").filter(s=>L.some(n=>n.id===s)).slice(0,3)),Z=/^df804e$/i.test(u.model),w=S(Z?"dongfeng-df804":/^df904e$/i.test(u.model)?"df904":u.model),A=["1","diff"].includes(u.compare)&&p.size>=2&&!w,F=`<button class="fleet-link" data-fleet="list">${e("arrow-left")} ${l("Все тракторы","Барлық тракторлар")}</button>`,g=l("л. с.","а. к."),z=s=>p.has(s)?e("check",18)+l("В сравнении","Таңдалды"):e("plus",18)+l("Сравнить","Салыстыру"),T=s=>`<button class="fleet-pick" data-t="compare" data-pick="${s.id}"
    aria-pressed="${p.has(s.id)}" aria-label="${l("Сравнить","Салыстыру")} ${b(s)}">${z(s.id)}</button>`,C=`<button class="fleet-link" data-fleet="tractor">${e("box")} DF904E ${l("в 3D"," · 3D")}</button>`,H='<aside class="fleet-tray" hidden></aside>';function j(s){const n=s.notice?.[u.lang],a=A?`<strong>${b(s)}</strong> · `:"";return n?`<p class="fleet-note">${a}${t.esc(n)}</p>`:""}function D(){const s=i.querySelector(".fleet-tray");if(!s)return;const n=p.size;s.hidden=!n;for(const a of i.querySelectorAll("[data-pick]")){const r=a.dataset.pick;a.setAttribute("aria-pressed",p.has(r)),a.innerHTML=z(r)}s.innerHTML=`<div class="fleet-picked">${[...p].map(a=>`
      <button data-drop="${a}" aria-label="${l("Убрать","Алып тастау")} ${b(S(a))}">
        ${b(S(a))} ${e("x",16)}
      </button>`).join("")}</div>
      ${n===1?`<button class="fleet-link" data-fleet="list">${e("plus",18)} ${l("Выбрать ещё","Тағы таңдау")}</button>`:`<button class="btn red" data-fleet="compare">${e("columns-2")} ${l("Сравнить","Салыстыру")} (${n})</button>`}`}function N(){const s=B.find(([o])=>String(o)===u.power),n=s?L.filter(o=>o.power>=s[0]&&o.power<=s[1]):L;i.innerHTML=`<section class="fleet">
      <div class="fleet-head">
        <h1>${l("Тракторы","Тракторлар")}<sup>${n.length}</sup></h1>
        <div class="fleet-filter" role="group" aria-label="${l("Мощность","Қуаты")}">
          <span>${l("Мощность","Қуаты")}, ${g}</span>
          <div>${[void 0,...B].map(o=>`
            <button data-t="power" data-band="${o?.[0]||""}" aria-pressed="${o===s}"
              title="${o?o.join("–")+" "+g:l("Любая мощность","Кез келген қуат")}">${o?o.join("–"):l("Все","Бәрі")}</button>`).join("")}
          </div>
        </div>
      </div>
      <div class="fleet-horizon">
        <div class="fleet-sky" aria-hidden="true"></div>
        <div class="fleet-rail">
          ${n.map(o=>`<article class="fleet-model" data-t="model">
            <button class="fleet-open" data-open="${o.id}">
              ${M(o)}
              <span class="fleet-caption">
                <span><span class="fleet-brand">${o.brand}</span>
                  <span class="fleet-name">${b(o)}${e("arrow-up-right",22)}</span></span>
                <span>${o.power} ${g}</span>
              </span>
            </button>
            <div class="fleet-price"><span>${q(o.price)} <small>${l("без НДС","ҚҚС-сыз")}</small></span>${T(o)}</div>
            ${j(o)}
          </article>`).join("")}
        </div>
      </div>
      <div class="fleet-foot">
        ${C}
        <div class="fleet-progress" aria-hidden="true"><i></i></div>
        ${H}
        <span class="fleet-count" aria-live="polite"></span>
        <div class="fleet-arrows">
          <button class="round" data-move="-1" aria-label="${l("Предыдущий трактор","Алдыңғы трактор")}">${e("arrow-left")}</button>
          <button class="round" data-move="1" aria-label="${l("Следующий трактор","Келесі трактор")}">${e("arrow-right")}</button>
        </div>
      </div>
    </section>`,D();const a=i.querySelector(".fleet-rail"),r=[...a.children],c=()=>r[1].offsetLeft-r[0].offsetLeft,$=()=>Math.min(n.length-1,Math.max(0,Math.round(a.scrollLeft/c()))),d=matchMedia("(prefers-reduced-motion: reduce)"),f=(o,v=!1)=>{a.scrollTo({left:o*c(),behavior:v||d.matches?"instant":"smooth"})};function m(){if(!t.alive())return;const o=$(),v=n.length-Math.round((a.scrollWidth-a.clientWidth)/c()),y=i.querySelector(".fleet-progress i");y.style.width=100*v/n.length+"%",y.style.left=100*a.scrollLeft/c()/n.length+"%";const R=i.querySelector(".fleet-count"),K=`${o+1}${v>1?"–"+(o+v):""}`,O=l(`${K} из ${n.length}`,`${n.length} ішінен ${K}`);R.textContent!==O&&(R.textContent=O),i.querySelector('[data-move="-1"]').disabled=o<=0,i.querySelector('[data-move="1"]').disabled=o+v>=n.length,i.querySelector(".fleet-arrows").hidden=v===n.length}for(const o of i.querySelectorAll("[data-move]"))o.onclick=()=>f($()+Number(o.dataset.move));a.addEventListener("keydown",o=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(o.key))return;const v=r.indexOf(o.target.closest(".fleet-model"));if(v<0)return;o.preventDefault();const y={ArrowLeft:v-1,ArrowRight:v+1,Home:0,End:n.length-1}[o.key];r[y]?.querySelector(o.target.matches("[data-pick]")?"[data-pick]":"[data-open]").focus()}),a.addEventListener("scroll",m),a.addEventListener("scrollend",()=>{t.alive()&&E({first:$()?n[$()].id:null})});const k=new ResizeObserver(m);k.observe(a);const x=t.restore.rail,Q=x?.power===u.power?x?.first??u.first:u.first;return f(Math.max(0,n.findIndex(o=>o.id===Q)),!0),m(),t.source==="replace"&&document.activeElement===document.body&&i.querySelector('[data-band][aria-pressed="true"]').focus({preventScroll:!0}),()=>{k.disconnect(),t.saveView({rail:{power:u.power,first:n[$()]?.id}})}}function P(s){const n=U(l);function a(r,c){return n.slice(r,c).map(([$,d])=>d(s)?`<div><dt>${$}</dt><dd>${d(s)}</dd></div>`:"").join("")}i.innerHTML=`<section class="fleet-detail">
      <div class="fleet-top">${F}${T(s)}</div>
      ${H}
      <div class="fleet-hero">
        <div class="fleet-shot">
          <div class="fleet-frame">
            <div class="fleet-sky" aria-hidden="true"></div>
            ${M(s,!0)}
          </div>
          <div class="fleet-source">${s.id==="df904"?C:l("Фото с сайта KAZKIOTI. 3D доступен только для DF904E.","Фото: KAZKIOTI зауыты. 3D тек DF904E моделінде бар.")}</div>
        </div>
        <div class="fleet-info">
          <h1>${s.name}</h1>
          ${j(s)}
          <div class="fleet-summary">${s.power} ${g} <b>·</b> ${s.drive} <b>·</b> ${s.mass} кг</div>
          <dl class="fleet-cost">${a(0,3)}</dl>
          ${V(l,{model:s.name})}
          ${s.id==="df904"?`<button class="fleet-link" data-fleet="search">${e("search")} ${l("Запчасти DF804E и DF904E","DF804E және DF904E бөлшектері")}</button>`:""}
        </div>
      </div>
      <h2>${l("Характеристики","Сипаттамалары")}</h2>
      <dl class="fleet-specs">${a(3)}</dl>
    </section>`,D()}function G(){const s=[...p].map(S),n=U(l).map(([a,r])=>{const c=s.map(r);return`<div ${new Set(c).size===1?"data-same":""}><dt>${a}</dt>${c.map(d=>`<dd>${d??"—"}</dd>`).join("")}</div>`});i.innerHTML=`<section class="fleet-comparison" style="--columns:${s.length}">
      <div class="fleet-top">${F}
        <button class="fleet-link" data-fleet="reset">${e("x",18)} ${l("Очистить","Тазарту")}</button>
      </div>
      <div class="fleet-compare-title"><h1>${l("Сравнение","Салыстыру")}</h1>
        <button class="fleet-link" data-fleet="diff" aria-pressed="${u.compare==="diff"}">
          <span>${e("check",16)}</span> ${l("Только отличия","Тек айырмашылықтар")}
        </button>
      </div>
      <div class="fleet-compare-head">
        <div class="fleet-sky" aria-hidden="true"></div>
        ${s.map(a=>`<button data-open="${a.id}">
          ${M(a)}
          <span class="fleet-brand">${a.brand}</span>
          <span class="fleet-name">${b(a)}${e("arrow-up-right",18)}</span>
        </button>`).join("")}
      </div>
      ${s.map(j).join("")}
      <dl class="fleet-specs">${n.slice(0,3).join("")}</dl>
      ${V(l,{model:s.map(a=>a.name).join(" / ")})}
      <dl class="fleet-specs">${n.slice(3).join("")}</dl>
    </section>`}const J=w?P(w):A?G():N();t.source==="pop"&&t.restore.fleetFocus&&i.querySelector(t.restore.fleetFocus)?.focus({preventScroll:!0});function I(s){const n=s.target.closest("button");if(!n)return;const{open:a,pick:r,drop:c,band:$,fleet:d}=n.dataset;if(a&&h({model:a}),$!==void 0&&n.getAttribute("aria-pressed")!=="true"&&h({power:$||null,first:null},{replace:!0}),r||c){const f=r||c;if(p.has(f))p.delete(f);else if(p.size===3){W(l("Можно сравнить до трёх тракторов","Үш тракторға дейін салыстыруға болады"));return}else p.add(f);E({picked:[...p].join(",")||null,compare:null}),D(),c&&(i.querySelector("[data-drop]")||i.querySelector(`[data-pick="${f}"]`)||i.querySelector("[data-pick]"))?.focus()}if(d==="list")if(w||A)h({model:null,compare:null},{push:!0});else{const f=[...i.querySelectorAll('[data-pick][aria-pressed="false"]')],m=f.find(k=>k.getBoundingClientRect().left>0)||f[0];m?.focus({preventScroll:!0,focusVisible:!0}),m?.scrollIntoView({inline:"nearest",block:"nearest"})}if(d==="tractor"&&h({view:"tractor",model:null,unit:null,part:null,split:null}),d==="search"&&h({view:"results",q:null,model:null,unit:null,part:null}),d==="compare"&&h({model:null,compare:"1"},{push:!0}),d==="reset"&&h({model:null,compare:null,picked:null},{push:!0}),d==="diff"){const f=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",f),E({compare:f?"diff":"1"})}}return i.addEventListener("click",I),()=>{const s=document.activeElement,n=i.contains(s)&&["open","fleet","pick"].find(a=>s.hasAttribute("data-"+a));t.saveView({fleetFocus:n?`[data-${n}="${CSS.escape(s.dataset[n])}"]`:null}),J?.(),i.removeEventListener("click",I)}}export{re as renderModels};
