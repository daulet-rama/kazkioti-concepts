const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diagram-DzmVR2Zi.js","./diagram-BG1Y-lJ4.css"])))=>i.map(i=>d[i]);
import{_ as Z}from"./index-DquszPCt.js";import{m as L}from"./models-Bw3qlOEU.js";import{p as C}from"./chertezh-mXHbg8DP.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./search-Co_T2izX.js";import"./index-DdiYEUla.js";import"./index-BmzcEUQb.js";import"./sheet-BITWPPC2.js";const z=L.map(t=>t.power);function K({t,icon:o},e){const n=e?"ceh-sinie":"ceh-krasnye",a=e?t("Тракторы DF904E","DF904E тракторлары"):t("Конвейерная линия","Конвейер желісі"),l=e?2:3;return`
    <figure class="workshop">
      <img src="./factory/${n}-1200.webp" loading="lazy" width="1108" height="1732"
           srcset="./factory/${n}-640.webp 640w, ./factory/${n}-1200.webp 1108w"
           sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 30vw"
           alt="${e?t("Синие тракторы DF904E в цехе","Цехтағы көк түсті DF904E тракторлары"):t("Красные тракторы на линии сборки","Жинау желісіндегі қызыл тракторлар")}">
      <figcaption>
        <span>${t("Лист "+l,l+"-парақ")}</span>
        <strong>${a}</strong>
        <button class="tool" aria-label="${t("Развернуть фото","Фотосуретті ашу")} · ${a}">${o("expand")}</button>
      </figcaption>
    </figure>`}function O(t){const{t:o,icon:e}=t,n=!t.motion.matches&&t.saved.facade==null;return`<figure class="factory-overview">
        <figcaption>
          <span>${o("Лист 1","1-парақ")}</span>
          <strong>${o("Общий вид завода","Зауыттың жалпы көрінісі")}</strong>
          <button class="link" data-factory="lines">${e("draft")}${o("Чертёж","Сызба")}</button>
          <button class="link" data-factory="photo">${e("photo")}Фото</button>
        </figcaption>
        <div class="facade">
          <img class="facade-ink" src="./variants/chertezh/zavod.svg${n?"#trace":""}" alt="" width="2276" height="1732">
          <div class="facade-photo">
            <img src="./factory/zavod-2200.webp" fetchpriority="high"
                 alt="${o("Корпус завода KAZKIOTI в Бадаме","Бадамдағы KAZKIOTI зауытының ғимараты")}" width="2276" height="1732">
          </div>
          <input type="range" min="0" max="100" value="30" aria-label="${o("Сравнить чертёж и фото","Сызба мен фотоны салыстыру")}">
          <span aria-hidden="true">${e("slide")}</span>
        </div>
      </figure>`}function G(t,o){return o.insertAdjacentHTML("beforeend",O(t)),E(t,o)}function _(t,o){const{t:e,icon:n,contact:a}=t;return`
    <section class="factory-main">
      <header class="factory-intro">
        <div>
          <div class="kicker">${n("pin")} ${e("Бадам, Казахстан","Бадам, Қазақстан")}</div>
          <h1>${e("Завод KAZKIOTI","KAZKIOTI зауыты")}</h1>
        </div>
        <p>${e("Завод KAZKIOTI построен в 2016 году. Основное направление — производство сельскохозяйственной техники в Казахстане.","KAZKIOTI зауыты 2016 жылы салынған. Негізгі қызметі — Қазақстанда ауыл шаруашылығы техникасын өндіру.")}</p>
      </header>
      ${O(t)}
      <div class="factory-stats">
        <strong>2016</strong>
        <strong>${L.length} ${e("моделей","модель")}</strong>
        <strong>${Math.min(...z)}–${Math.max(...z)} ${e("л. с.","а. к.")}</strong>
        <button class="action primary" data-nav="models">${e("Выбрать трактор","Трактор таңдау")} ${n("arrow")}</button>
      </div>
    </section>
    <section class="factory-workshops">
      <div>
        <h2>${e("Сборочный цех","Жинау цехы")}</h2>
        <p>${e("Завод полностью оснащён для сборки тракторов. Конвейерная линия идёт параллельно лакокрасочной.","Зауыт тракторларды жинауға қажетті құрал-жабдықпен толық қамтылған. Конвейер желісі бояу желісіне параллель орналасқан.")}</p>
        <p>${e("Завод стоит на юге, в самом густонаселённом регионе страны, где больше всего крестьянских хозяйств.","Зауыт шаруа қожалықтары ең көп шоғырланған оңтүстікте орналасқан.")}</p>
      </div>
      ${K(t,!0)}
      ${K(t,!1)}
      <dialog class="workshop-photo">
        <figure>
          <img width="1108" height="1732">
          <figcaption><strong></strong><button class="tool" autofocus aria-label="${e("Закрыть","Жабу")}">${n("close")}</button></figcaption>
        </figure>
      </dialog>
    </section>
    <section class="factory factory-about">
      <div class="factory-copy">
        <div class="kicker">${n("target")} Сервис 24/7</div>
        <h2>${e("Запчасти","Қосалқы бөлшектер")}</h2>
        <p>${e("Отправляем запчасти со склада в Бадаме. Доставка по Казахстану занимает 1–3 рабочих дня.","Қосалқы бөлшектерді Бадамдағы қоймадан жібереміз. Қазақстан бойынша жеткізу 1–3 жұмыс күнін алады.")}</p>
        ${a()}
        <button class="link" data-nav="service">${e("Сервис и гарантия","Сервис және кепілдік")} ${n("arrow")}</button>
      </div>
      ${o}
    </section>`}function E(t,o){const{t:e,motion:n}=t,a=o.querySelector(".facade"),l=a.querySelector("input"),b=a.querySelector(".facade-photo img");function m(r){l.value=r;const s=l.valueAsNumber;l.setAttribute("aria-valuetext",e(`Чертёж ${s} %, фото ${100-s} %`,`Сызба ${s} %, фото ${100-s} %`)),a.style.setProperty("--split",s+"%"),a.style.setProperty("--offset",s+"cqw")}const w=t.saved.facade;m(w??(matchMedia("(max-width: 600px)").matches?25:30));let p;if(w==null&&!n.matches){a.classList.add("tracing");const r=()=>a.classList.add("revealing"),s=()=>{b.complete?r():b.onload=r};o.classList.contains("home-factory")?(p=new IntersectionObserver(([k])=>{k.isIntersecting&&(p.disconnect(),s())}),p.observe(a)):s()}function d(r){a.classList.remove("tracing"),m(r)}const $=()=>t.remember({facade:l.valueAsNumber});l.oninput=()=>d(l.valueAsNumber),l.onchange=$;let c;function h(r){const s=a.getBoundingClientRect();d((r-s.left)*100/s.width)}a.onpointerdown=r=>{!r.isPrimary||r.button!==0||(c={x:r.clientX,y:r.clientY,value:l.valueAsNumber},a.setPointerCapture(r.pointerId),l.focus({preventScroll:!0}))},a.onpointermove=r=>{!c||!r.isPrimary||Math.abs(r.clientX-c.x)>Math.max(5,Math.abs(r.clientY-c.y))&&h(r.clientX)},a.onpointerup=r=>{!c||!r.isPrimary||(Math.abs(r.clientY-c.y)<=Math.max(5,Math.abs(r.clientX-c.x))?(h(r.clientX),$()):m(c.value),c=null)},a.onpointercancel=()=>{c&&m(c.value),c=null};function y(r){d(r),$()}return o.querySelector('[data-factory="lines"]').onclick=()=>y(100),o.querySelector('[data-factory="photo"]').onclick=()=>y(0),()=>p?.disconnect()}function H(t){const{root:o}=t;E(t,o);const e=o.querySelector(".workshop-photo"),n=e.querySelector("img");for(const a of o.querySelectorAll(".workshop")){const l=a.querySelector("img");a.querySelector("button").onclick=()=>{n.src=l.currentSrc||l.src,n.alt=l.alt,e.setAttribute("aria-label",l.alt),e.querySelector("strong").textContent=a.querySelector("strong").textContent,t.showDialog(e)}}e.onclick=a=>{(a.target===e||a.target.closest("button"))&&e.close()}}function X({t,icon:o,contact:e},n){return`
    <div class="factory-copy">
      <div class="kicker">${o("target")} ${t("Круглосуточно по Казахстану","Қазақстан бойынша тәулік бойы")}</div>
      <h1>Сервис</h1>
      <p>${t("Укажите модель и серийный номер трактора. Опишите поломку по телефону или пришлите фото в WhatsApp.","Трактордың моделі мен сериялық нөмірін айтыңыз. Ақауды телефонмен сипаттаңыз немесе фотосын WhatsApp арқылы жіберіңіз.")}</p>
      ${e()}
      <button class="link" data-factory="search">${o("search")} ${t("Найти запчасть","Қосалқы бөлшек табу")}</button>
    </div>
    ${n}
    <div class="factory-terms">
      <div>
        <h2>${t("Диагностика","Диагностика")}</h2>
        <p>${t("Поможем дистанционно или отправим бригаду в хозяйство.","Қашықтан көмек көрсетеміз немесе шаруашылыққа бригада жібереміз.")}</p>
      </div>
      <div>
        <h2>${t("Гарантия","Кепілдік")}</h2>
        <p>${t("1&nbsp;год или 1&nbsp;000&nbsp;моточасов, что наступит раньше.","1&nbsp;жыл немесе 1&nbsp;000&nbsp;мотосағат, қайсысы бұрын аяқталса.")}</p>
      </div>
      <div>
        <h2>${t("Доставка запчастей","Бөлшектерді жеткізу")}</h2>
        <p>${t("Доставим со склада в Бадаме за 1–3 рабочих дня.","Бадамдағы қоймадан 1–3 жұмыс күні ішінде жеткіземіз.")}</p>
      </div>
    </div>`}function N({t,icon:o},e,n){const a=e?t("Капот","Капот"):t("Заднее колесо","Артқы дөңгелек");return`
    <figure class="factory-figure" data-lens="${e}">
      <figcaption>${a} DF904E <span>${t("Лист "+n,n+"-парақ")}</span></figcaption>
      <div class="factory-stage">
        <div class="factory-drawing"></div>
        ${e?`<div class="factory-lens">
          <img src="./ref/hood.jpg" loading="lazy" alt="${a} Dongfeng DF904E">
        </div>`:""}
      </div>
      <div class="factory-tools">
        ${e?`<button class="link" data-factory="lens">${o("layers")}${t("Рассмотреть схему","Сызбаны қарау")}</button>`:""}
        <div class="factory-index">
          <select disabled aria-label="${t("Позиция на схеме","Сызбадағы позиция")}">
            <option value="">${t("Выбрать номер","Нөмір таңдау")}</option>
          </select>
          ${o("chevron")}
        </div>
        <div class="factory-caption" aria-live="polite"></div>
        <div class="factory-zoom">
          <button data-factory="out" aria-label="${t("Отдалить","Кішірейту")}">${o("minus")}</button>
          <button data-factory="reset" aria-label="${t("Восстановить масштаб","Бастапқы масштаб")}">100%</button>
          <button data-factory="in" aria-label="${t("Приблизить","Үлкейту")}">${o("plus")}</button>
        </div>
        ${e?`<button class="link" data-nav="tractor" data-factory="tractor">DF904E ${o("upRight")}</button>`:""}
      </div>
    </figure>`}function J(t){const{root:o,t:e,icon:n,route:a,go:l,pick:b,esc:m,explain:w}=t,p=a.view==="about",d=p?108:24,$=N(t,p,d);o.innerHTML=p?_(t,$):`<section class="factory factory-service">${X(t,$)}</section>`,p?H(t):o.querySelector('[data-factory="search"]').onclick=()=>t.openSearch();const c=o.querySelector(".factory-figure"),h=i=>c.querySelector(`[data-factory="${i}"]`),y=c.querySelector(".factory-drawing"),r=c.querySelector(".factory-caption"),s=c.querySelector("select"),k=new Map;let f,S,M,D=1;function A(i){const v=k.get(i);if(s.value=i,!i){r.innerHTML=`<button class="link">${e("Все детали на листе "+d,d+"-парақтағы барлық бөлшектер")} ${n("arrow")}</button>`,r.querySelector("button").onclick=()=>l({view:"results",page:d});return}const u=v?.name||e("Деталь № "+i,i+"-позиция");r.innerHTML=`<button class="link"><span>${m(u)}${v?w(v):""}</span>${n("arrow")}</button>`,r.querySelector("button").onclick=()=>b(d,i)}function P(i){A(String(i)),t.remember({factoryPos:s.value})}A("");const g=t.saved,T=()=>t.remember({factoryScroll:scrollY,factoryZoom:D});for(const i of o.querySelectorAll("[data-nav],.factory-caption"))i.addEventListener("click",T,!0);async function F(){const{createDiagram:i}=await Z(async()=>{const{createDiagram:u}=await import("./diagram-DzmVR2Zi.js");return{createDiagram:u}},__vite__mapDeps([0,1]),import.meta.url);if(!c.isConnected)return;f=i(y,{page:d,lang:a.lang,theme:{paper:"#f5f8fa",ink:"#006f9e",hover:"#0b2a3b",accent:"#ee3437"}}),f.on("pick",P),f.on("zoom",u=>{D=u,h("reset").textContent=Math.round(u*100)+"%"}),y.querySelector(".diagram").setAttribute("aria-label",e("Схема, лист "+d,"Сызба, "+d+"-парақ")),s.length=1;for(const u of y.querySelectorAll("[data-pos]")){const q=u.dataset.pos;u.setAttribute("aria-label",e("Позиция "+q,q+"-позиция")),s.add(new Option("№ "+q,q))}g.factoryPos&&(f.select(g.factoryPos),s.value=g.factoryPos),g.factoryZoom>1&&f.zoom(g.factoryZoom);const[,v]=await Promise.all([f.ready,C(t,d)]);if(c.isConnected){for(const u of v)k.set(String(u.pos),u);s.disabled=!1,s.value?A(s.value):g.factoryScroll||f.draw(800).catch(t.problem),p&&!y.inert&&h("lens").matches(":focus-visible")&&y.querySelector('[tabindex="0"]')?.focus()}}function I(){S?.disconnect(),M??=F().catch(i=>{M=null,c.isConnected&&t.problem(i)})}if(s.onchange=()=>{const i=s.value;f.select(i||null),P(i),i||f.reset()},h("out").onclick=()=>f?.zoom(1/1.5),h("in").onclick=()=>f?.zoom(1.5),h("reset").onclick=()=>f?.reset(),p){let v=function(u){y.inert=u,c.dataset.lens=u,i.innerHTML=u?n("layers")+e("Рассмотреть схему","Сызбаны қарау"):n("photo")+"Фото",u?f?.reset():(I(),i.matches(":focus-visible")&&y.querySelector('[tabindex="0"]')?.focus())};const i=h("lens");v(!g.hoodDiagram),i.onclick=()=>{if(!y.inert)return t.closeStep();T(),t.step(()=>v(!0),()=>v(!1),{hoodDiagram:!0}),v(!1)},g.hoodDiagram||(S=new IntersectionObserver(u=>{u[0].isIntersecting&&I()},{rootMargin:"360px"}),S.observe(c))}else I();return g.factoryScroll&&scrollTo(0,g.factoryScroll),()=>{S?.disconnect(),f?.dispose()}}export{J as renderFactory,G as renderHomeSheet};
