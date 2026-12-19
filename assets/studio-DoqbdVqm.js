const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./search-L63DilNZ.js","./index-CtCngjqt.js","./inspection-Dll6i8G_.js","./index-BmzcEUQb.js","./pieces-BbqvpJkg.js","./schemes-CG6s5WDm.js","./schemes-DbseLjzs.css","./modulepreload-polyfill-B5Qt9EMX.js","./index-DdiYEUla.js","./models-Bw3qlOEU.js","./image-BdtiDEIH.js","./menu-LAWyU0zb.js","./arrow-down-D5bx41Zj.js","./list-DlQf1iDc.js","./tractor-sQXbaoeN.js","./inspection-C0TlgKk2.css","./results-C8BtdOtW.js","./results-DSZlQWQ6.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as ue,s as We,a as wt}from"./index-CtCngjqt.js";import{c as yt,b as St}from"./index-BmzcEUQb.js";import{r as Ze,s as kt}from"./index-DdiYEUla.js";import{m as b}from"./models-Bw3qlOEU.js";import{F as xt,L as qt,I as Et,C as Lt,b as At,a as Mt,c as Dt,M as It,P as Tt,A as zt}from"./image-BdtiDEIH.js";import{a as Ct,P as Ft,M as Ot,S as Kt,B as Pt,X as Rt,b as _t,A as jt}from"./menu-LAWyU0zb.js";import{A as Ht}from"./arrow-down-D5bx41Zj.js";import{L as Bt,C as Nt,a as Wt}from"./list-DlQf1iDc.js";import{T as Zt,B as Vt,D as Ut,R as Gt,a as Yt,C as Xt}from"./tractor-sQXbaoeN.js";let Qt=0,be=-1/0,y,K;function pe(){be=performance.now()}function Jt(e){return e.timeStamp>1e12?e.timeStamp-performance.timeOrigin:e.timeStamp}document.addEventListener("keydown",()=>{y=null,K=!1},!0);document.addEventListener("pointerdown",e=>{const t=Jt(e);K=y&&e.target!==y.target&&y.time<=be&&t-be<400&&t-y.time<440&&Math.hypot(e.clientX-y.x,e.clientY-y.y)<40,y={x:e.clientX,y:e.clientY,time:t,target:e.target},K&&(e.preventDefault(),e.stopImmediatePropagation())},!0);document.addEventListener("click",e=>{e.detail&&K&&(e.preventDefault(),e.stopImmediatePropagation()),K=!1},!0);function Z(){const e=Ze();return new URL(location.href).searchParams.get("pos")==="*"&&(e.pos="*"),e}function Ve(e){const t=new URL(kt(e));return e.pos==="*"&&t.searchParams.set("pos","*"),t.href}let u=history.state?.studio??{id:0},qe,Ee,v,we=!1;const I=new Map;try{history.scrollRestoration="manual"}catch{}function fe(e,t,r=location.href){try{return history[t?"replaceState":"pushState"]({...history.state,studio:e},"",r),u=e,!0}catch{return r!==location.href&&location.assign(r),!1}}function ne(e){return{...u,y:scrollY,scene:Ee?.(),row:e??document.activeElement?.closest("[data-result]")?.dataset.result??u.row}}function Ue(e){I.set(e.id,{scene:e.scene,y:e.y}),I.size>30&&I.delete(I.keys().next().value)}function V(e){I.delete(u.id),fe(ne(e),!0)}function Le(e){const t=Z(),r={id:Date.now()+"-"+ ++Qt,step:e};return t.view==="results"||!t.view&&t.q&&!t.part?r.results=1:u.results&&(r.results=u.results+1),u.unit&&(r.unit={...u.unit,depth:u.unit.depth+1}),r}function ye(e=1){try{history.go(-e)}catch{}}function U(){if(!v)return;const e=v;v=null,e.close()}function F(e){e===v&&u.step==="window"?(e.close(),ye()):e===v?U():e.close()}function es(e){return e.matches(".parts-index")?"[data-catalog]":e.matches(".sm-dialog")?"[data-t=compare]":e.querySelector(".photo-compare")?"[data-photo]":e.querySelector(".book-layout")&&u.row&&document.body.dataset.view==="results"?`[data-result="${CSS.escape(String(u.row))}"]`:e.querySelector(".book-layout, [data-sheet]")?document.querySelector("[data-expand]")?"[data-expand]":"[data-book]":e.querySelector("nav")?"[data-t=menu]":e.querySelector(".spec-note")?"[data-specs]":"[data-description]"}function Ge(e){e.open||(v?U():!we&&u.step!=="window"&&(V(),fe({...Le("window"),parent:u.id,opener:es(e),scene:u.scene,y:u.y},!1)),v=e,e.oncancel=t=>{t.preventDefault(),F(e)},e.showModal()),pe()}function Pe(e,{replace:t=!1,row:r,catalogue:s=!1}={}){const o=Ve(e);if(o===location.href&&!s){v&&F(v);return}const i=Z(),d=Ze(o);t?e.lang&&V():V(r);const n=t?{...u}:Le();!t&&d.view==="results"&&(n.canCloseSearch=!0),!t&&i.view==="tractor"&&i.unit&&d.view==="part"&&(n.unit={id:i.unit,depth:1}),["part","locate","isolated"].includes(d.view)||delete n.unit,["part","locate","isolated","tractor"].includes(d.view)||delete n.results,n.catalogue=s,v?.matches(".sm-dialog")&&d.model&&U();const l=!!v;l&&(U(),n.results>1&&n.results--,n.unit?.depth>1&&n.unit.depth--,delete n.step,delete n.parent),fe(n,t||l,o)&&qe(Z(),t?"replace":"push")}async function Ye(e){const t=u;await qe(Z(),e),t===u&&(scrollTo({top:t.y||0,behavior:"instant"}),t.row&&document.querySelector(`[data-result="${CSS.escape(String(t.row))}"]`)?.focus({preventScroll:!0}),u.step==="window"&&!v&&Xe())}function Xe(){const e=u.opener&&document.querySelector(u.opener);if(!e)return!1;we=!0;try{e.click()}finally{we=!1}return!!v}window.addEventListener("popstate",e=>{y=null,K=!1;const t=v&&u.parent===e.state?.studio?.id,r=e.state?.studio?.parent===u.id;if(U(),Ee&&u.step!=="window"&&Ue(ne()),u=e.state?.studio??{id:0},I.has(u.id)&&(u={...u,...I.get(u.id)}),t){pe();return}r&&Xe()||Ye("pop")});window.addEventListener("pagehide",()=>{v||V()});const h={get:Z,href:Ve,set:Pe,remember:V,subscribe(e){qe=e,Ye("initial")},capture(e){Ee=e},position:ne,get entry(){return u},step(e,t=ne()){Ue(t),fe(Le(e),!1),pe()},back:ye,backToResults(){u.results?ye(u.results):Pe({view:"results",unit:null,part:null,model:null,split:null,page:null,pos:null})}};const ts=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];const ss=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z"}],["path",{d:"M12 12v.01"}]];const as=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];const rs=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];const ns=[["path",{d:"m18 15-6-6-6 6"}]];const os=[["path",{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}],["path",{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}]];const is=[["path",{d:"M12 22v-9"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z"}]];const cs=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]],ls={"arrow-left":zt,"arrow-right":jt,"arrow-up-right":_t,"arrow-down":Ht,plus:Tt,minus:It,check:Dt,x:Rt,"chevron-down":Wt,"chevron-left":Xt,"chevron-right":Mt,box:Pt,boxes:Yt,search:Kt,menu:Ot,phone:Ft,"message-circle":At,copy:Lt,"rotate-3d":Gt,"maximize-2":ts,camera:Nt,image:Et,"door-open":Ut,fan:ss,layers:qt,list:Bt,"book-open":Vt,focus:xt,"map-pin":Ct,wrench:as,truck:rs,tractor:Zt,"chevron-up":ns,component:os,"package-open":is,ellipsis:cs};function c(e,t=22){const r=ls[e].map(([s,o])=>`<${s} ${Object.entries(o).map(([i,d])=>`${i}="${d}"`).join(" ")}/>`).join("");return`<svg width="${t}" height="${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}const A=b.find(e=>e.id==="df904"),p=document.querySelector("#app"),S=document.querySelector("#modal"),ds=yt(document.querySelector("#status")),us=()=>document.documentElement.lang==="kk",a=(e,t)=>us()?t:e,k=e=>String(e??"").replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),T=e=>new Intl.NumberFormat("ru-RU").format(e)+" ₸",P="+7 747 876 44 44",R="tel:+77478764444",Re="https://wa.me/77478764444",te=()=>a("Позвонить","Қоңырау шалу"),G=()=>a("Найти запчасть","Бөлшек іздеу"),Qe=()=>a("Выбрать трактор","Трактор таңдау"),oe=e=>`./variants/studio/${e}.webp`,me=matchMedia("(prefers-reduced-motion: reduce)"),_=()=>sessionStorage.getItem("studio-stills")==="1",ie=()=>`<button data-t="no3d">${c(_()?"box":"image",19)} ${_()?a("Включить 3D","3D қосу"):a("Без 3D","3D өшіру")}</button>`;function Je(e,t,r=""){return`<button type="button" class="round" aria-label="${k(t)}" title="${k(t)}" ${r}>${c(e,20)}</button>`}const Ae=e=>e.notice?.[document.documentElement.lang];function ps({model:e,name:t,code:r,place:s}){if(e)return a(`Здравствуйте! Интересует ${e}. `,`Сәлеметсіз бе! Мені ${e} қызықтырады. `);const o=s?.noteText?`${r} (${s.noteText})`:r,i=r?a(`Нужна запчасть: ${t}, артикул ${o}`,`Маған бөлшек керек: ${t}, артикулы ${o}`):a(`Ищу деталь: ${t}`,`Мына бөлшекті іздеп жүрмін: ${t}`);return a(`Здравствуйте! ${i}. Трактор DF904E, серийный номер: `,`Сәлеметсіз бе! ${i}. Трактор DF904E, сериялық нөмірі: `)}function Y(e){if(e){const t=encodeURIComponent(ps(e)),r=a("Узнать цену и наличие","Бағасы мен барын білу");return`<div class="contact order">
      <a class="btn order-chat" href="${Re}?text=${t}" target="_blank" rel="noopener" aria-label="${r} · WhatsApp">${c("message-circle",19)}${r}</a>
      <a class="btn order-call" href="${R}" aria-label="${te()} ${P}">${c("phone",18)}<span>${te()}</span><b>${P}</b></a>
    </div>`}return`<div class="contact"><a class="btn primary" href="${R}">${c("phone",19)} ${te()}</a><a class="btn" href="${Re}" target="_blank" rel="noopener">${c("message-circle",20)} WhatsApp</a></div>`}const fs={view:null,model:null,unit:null,split:null,part:null,page:null,pos:null,q:null};function M(e,t){h.set({...fs,...e},t)}function et(e,t,r=""){S.className=r,S.innerHTML=`<div class="panel-head"><h2>${e}</h2>${Je("x",a("Закрыть","Жабу"),"data-close autofocus")}</div>${t}`,S.setAttribute("aria-label",e),Ge(S),S.scrollTop=0}const _e={};function tt(){const e=document.documentElement.lang;return _e[e]??=ue(()=>import("./search-L63DilNZ.js"),__vite__mapDeps([0,1]),import.meta.url).then(t=>t.createSearch({lang:e})).catch(t=>{throw delete _e[e],t})}const Qs=()=>a("Перевод не проверен","Аударма тексерілмеген"),Js=()=>a("Названия переведены с заводского каталога, механик их ещё не сверял. Артикулы точные","Атаулар зауыт каталогынан аударылған, механик әлі тексермеген. Артикулдар дәл");function Me(){return`<div class="network-error" role="alert"><strong>${a("Нет связи","Байланыс жоқ")}</strong>
    <button class="btn primary" data-retry>${a("Повторить","Қайталау")}</button>
    <a href="${R}">${c("phone",17)}${P}</a></div>`}const ea=e=>e.codeName||e.id==="motor"?null:e.code,ms={open:[.0764,.0309,.8479,.9391],motor:[.0303,.0478,.94,.9052],explode:[.0919,.0308,.8169,.94],overview:[.0594,.03,.8812,.9408],"overview-phone":[.0609,.06593,.85684,.82308],cooler:[.1227,.0303,.7545,.9408]},je=e=>({src:oe(e),box:ms[e]});function hs(e,{on:t=!1}={}){return e?!t&&e.exact&&e.nodes?.length===1&&e.nodes[0]==="cooler"?je("cooler"):We(e,{on:t}):je("overview")}const D=e=>b.find(t=>t.id===e),O=({name:e,brand:t})=>e.slice(t.length).trim(),X=()=>a("л. с.","а. к."),st=()=>a("Цена без НДС","Бағасы, ҚҚС-сыз"),at=()=>a("С субсидией, без НДС","Субсидиямен, ҚҚС-сыз"),rt=()=>a("Сравнить","Салыстыру"),vs=()=>a("Все модели","Барлық модельдер"),$s=[...new Set(b.map(e=>e.power))].sort((e,t)=>e-t),Se=D("df904"),nt=[Se,...b.filter(e=>e!==Se).sort((e,t)=>e.power-t.power)],q=new Set;let se=0,$=0;function ce(e,t=st()){return`<div class="sm-prices">
    <div>${t}<strong>${T(e.price)}</strong></div>
    <div>${at()}<strong>${T(e.subsidizedPrice)}</strong></div>
  </div>`}function ot(e){const r=[[a("Мощность","Қуаты"),s=>s.power+" "+X()],[st(),s=>T(s.price)],[a("Субсидия","Субсидия"),s=>T(s.subsidy)],[at(),s=>T(s.subsidizedPrice)],[a("Двигатель","Қозғалтқыш"),s=>s.engine],[a("Цилиндры","Цилиндрлер"),s=>s.cylinders],[a("Объём двигателя","Қозғалтқыш көлемі"),s=>s.displacement+" см³"],[a("Привод","Жетек"),s=>s.drive],[a("Передачи","Берілістер"),s=>s.gearbox==="Бесступенчатая"?a(s.gearbox,"Сатысыз"):s.gearbox],[a("Трансмиссия","Трансмиссия"),s=>s.transmission.startsWith("Механ")?a("Механическая","Механикалық"):a("Электрическая","Электрлі")],[a("Сцепление","Ілініс"),s=>a(s.clutch,{"Сухое, одинарное":"Құрғақ, бір дискілі","Сухое, двухдисковое":"Құрғақ, қос дискілі","Двойное, сухое":"Қосарлы, құрғақ",Автоматическое:"Автоматты"}[s.clutch])],[a("Вал отбора мощности","Қуат алу білігі"),s=>a(s.pto,s.pto.replace("об/мин","айн/мин"))],[a("Топливный бак","Отын багы"),s=>s.tank+" л"],[a("Масса","Салмағы"),s=>s.mass+" кг"],[a("Длина","Ұзындығы"),s=>s.length+" мм"],[a("Ширина","Ені"),s=>s.width+" мм"],[a("Высота","Биіктігі"),s=>s.height+" мм"],[a("Колёсная база","Дөңгелек базасы"),s=>s.wheelbase&&s.wheelbase+" мм"]].map(([s,o])=>{const i=e.map(o);return i.some(Boolean)?`<div><dt>${s}</dt>${i.map((d,n)=>`<dd>${e.length>1?`<span class="sm-sr">${O(e[n])} </span>`:""}${k(d??"—")}</dd>`).join("")}</div>`:""});return`<dl class="sm-specs" style="--cols:${e.length}">${r.join("")}</dl>
    <p class="sm-warranty"><strong>${a("Гарантия","Кепілдік")}</strong>
      ${a("1 год или 1 000 моточасов, что наступит раньше","1 жыл немесе 1 000 мотосағат, қайсысы бұрын аяқталса")}</p>`}const it=e=>ot([e]),gs=new Set(["df404","df404-cab","df904","ts1204","ts1404","ts2114"]);function He(e,t=!1){return gs.has(e.id)?`./variants/studio/models/${e.id}-${t?1200:480}.webp`:t?e.photo:e.thumbnail}function De(e,t=!1){return`<div class="sm-vehicle" data-machine="${e.id}">
    <img alt="${k(e.name)}" ${t?"data-full":""}>
  </div>`}function bs(e){const t=o=>o.clientWidth*devicePixelRatio>500,r=new ResizeObserver(o=>{for(const{target:i}of o)t(i)&&(r.unobserve(i),i.querySelector("img").src=He(D(i.dataset.machine),!0))}),s=new IntersectionObserver(o=>{for(const{isIntersecting:i,target:d}of o){if(!i)continue;s.unobserve(d);const n=d.querySelector("img");n.onload=()=>n.classList.add("sm-ready"),n.onerror=()=>n.classList.remove("sm-ready");const l=n.hasAttribute("data-full")||t(d);n.src=He(D(d.dataset.machine),l),l||r.observe(d)}},{rootMargin:e.id==="lineup"?"24px 72px":"72px"});return e.querySelectorAll("[data-machine]").forEach(o=>s.observe(o)),()=>{s.disconnect(),r.disconnect()}}function ct(e,t=!1){const r=t?`<span class="sm-power-prefix">${a("Мощность","Қуаты")}, </span>`:"";return`<div class="sm-power${e.power>99?" sm-triple":""}"><span class="wide">${e.power}</span><span>${r}${X()}</span></div>`}function ke(e,t,r=O(e)){return`<${t}><button class="sm-open wide" data-open-model="${e.id}">${r} ${c("arrow-up-right",26)}</button></${t}>`}function ws(){const e=["dongfeng-df804","wuzheng-ts2604","ts1204"],t=[...e.map(D),...b.filter(s=>!e.includes(s.id))],r=a("Модельный ряд","Модельдер қатары");return`<section id="lineup" class="sm-lineup" tabindex="-1" aria-label="${r}">
    <div class="sm-top">
      <h2 class="wide">${r}</h2>
      <button data-models>${a("В каталог","Каталог")} ${c("arrow-up-right",20)}</button>
    </div>
    <div class="sm-track" tabindex="0" role="region" aria-label="${r}">
      ${t.map(s=>`<article class="sm-slide">
        ${ct(s)}${De(s,!0)}
        <div class="sm-info">${ke(s,"h3")}${ce(s)}</div>
      </article>`).join("")}
    </div>
    <div class="sm-arrows">
      <button class="sm-round" data-move="-1" aria-label="${a("Предыдущая модель","Алдыңғы модель")}">${c("arrow-left")}</button>
      <output class="sm-meter" aria-live="polite" aria-atomic="true"></output>
      <button class="sm-round" data-move="1" aria-label="${a("Следующая модель","Келесі модель")}">${c("arrow-right")}</button>
    </div>
  </section>`}function ys(e){const t=e.querySelector(".sm-track"),r=e.querySelector(".sm-meter"),s=[...t.querySelectorAll(".sm-open")];let o=-1;function i(n,l=n<0||n>=b.length?"instant":"auto"){$=(n+b.length)%b.length,t.scrollTo({left:t.clientWidth*$,behavior:l})}function d(){if(!t.clientWidth||($=Math.max(0,Math.min(s.length-1,Math.round(t.scrollLeft/t.clientWidth))),o===$))return;o=$,s.forEach((l,m)=>{l.tabIndex=m===$?0:-1});const n=a(`${$+1} из ${s.length}`,`${s.length} ішінен ${$+1}`);r.textContent=n,r.setAttribute("aria-label",`${s[$].textContent}, ${n}`)}i($,"instant"),d(),t.addEventListener("scroll",d,{passive:!0}),t.querySelectorAll(".sm-slide").forEach(n=>{n.onclick=l=>{!l.target.closest("button,a")&&!window.getSelection().toString()&&n.querySelector(".sm-open").click()}}),e.querySelectorAll("[data-move]").forEach(n=>{n.onclick=()=>i($+Number(n.dataset.move))}),t.onkeydown=n=>{if(n.target===t&&n.key==="Enter")return s[$].click();["ArrowLeft","ArrowRight"].includes(n.key)&&(n.preventDefault(),t.focus({preventScroll:!0}),i($+(n.key==="ArrowLeft"?-1:1)))}}function Ss(e){const t=Ae(e);return`<section class="sm-detail">
    <button class="sm-back" data-models>${c("arrow-left",19)} ${vs()}</button>
    <div class="sm-spot">
      <div class="sm-copy">
        <h1 class="wide">${k(e.name)}</h1>
        <p>${e.power} ${X()} <span>·</span> ${e.drive} <span>·</span> ${e.engine}</p>
      </div>
      <div class="sm-photo">${De(e,!0)}</div>
      <div class="sm-buy">
        ${ce(e)}
        <div class="sm-contact">${Y({model:e.name})}</div>
        ${e.id==="df904"?`<button class="sm-tractor" data-df904>${c("box")} ${a("DF904E в 3D","DF904E 3D моделі")} ${c("arrow-up-right",18)}</button>`:""}
        <p class="sm-note">${t?k(t)+". ":""}${e.id==="df904"?"":a("В 3D пока доступен только DF904E.","3D форматында әзірге тек DF904E бар.")}</p>
      </div>
    </div>
    <h2 class="wide">${a("Характеристики","Сипаттамалары")}</h2>
    ${it(e)}
  </section>`}function lt(e){return`<button class="sm-round sm-add" data-add-model="${e.id}"></button>`}function ks(e){const t=Ae(e);return t?`<p class="sm-note"><strong>${O(e)}</strong> · ${k(t)}</p>`:""}function xs(e){const t=e===Se,r=a("Осмотреть DF904E в 3D","DF904E 3D көрінісі");return`<article data-t="model" data-hp="${e.power}" class="sm-item${t?" sm-feature":""}">
    ${ct(e,t)}${De(e,t)}
    <div class="sm-info">
      ${t?`<div class="sm-feature-title">
        ${ke(e,"h2","DF904E")}
        <button class="btn primary sm-badge" data-df904 aria-label="${r}" title="${r}">${c("box",21)}3D</button>
      </div>
      ${ce(e,a("DF904 без НДС","DF904, ҚҚС-сыз"))}`:ke(e,"h2")+ce(e)}
    </div>
    ${lt(e)}
  </article>`}function qs({model:e}){const t=D(e);return t?Ss(t):`<section class="sm-catalog">
    <div class="sm-head">
      <h1 class="wide">${a("Тракторы","Тракторлар")}</h1>
      <div class="sm-tools">
        <label class="sm-filter">
          <select data-t="power" aria-label="${a("Мощность","Қуаты")}">
            <option value="0">${a("Любая мощность","Кез келген қуат")}</option>
            ${$s.map(r=>`<option value="${r}" ${r===se?"selected":""}>${r} ${X()}</option>`).join("")}
          </select>${c("chevron-down",18)}
        </label>
        <button class="sm-action" data-t="compare">${rt()} <span></span></button>
      </div>
    </div>
    <div class="sm-grid">
      ${nt.map(xs).join("")}
    </div>
    <dialog class="sm-dialog" aria-labelledby="sm-compare" closedby="any"></dialog>
  </section>`}function Es(e){const t=e.querySelector("[data-t=power]"),r=e.querySelector("[data-t=compare]"),s=e.querySelector("dialog");function o(){se=Number(t.value),e.querySelectorAll("[data-hp]").forEach(n=>{n.hidden=!!se&&Number(n.dataset.hp)!==se}),e.querySelector(".sm-grid").dataset.visible=e.querySelectorAll("[data-hp]:not([hidden])").length}t.onchange=o,o();function i(){r.querySelector("span").textContent=q.size,e.querySelectorAll("[data-add-model]").forEach(l=>{const m=l.dataset.addModel,g=q.has(m),w=q.size>=3&&!g,x=g?a("Убрать из сравнения","Салыстырудан алып тастау"):a("Добавить к сравнению","Салыстыруға қосу");l.setAttribute("aria-pressed",g),l.setAttribute("aria-label",x+" "+O(D(m))),l.title=w?a("Выбрано три модели","Үш модель таңдалды"):x,l.disabled=w&&s.contains(l),l.innerHTML=c(g?"check":"plus",20),l.onclick=()=>{if(w)return d(!0);g?q.delete(m):q.add(m),i()}});const n=s.querySelector(".sm-action");n&&(n.disabled=q.size<2)}function d(n){const l=[...q].map(D);s.innerHTML=`
      <div class="sm-modalbar">
        <h2 class="wide" id="sm-compare">${a("Сравнение","Салыстыру")}</h2>
        <button class="sm-round" aria-label="${a("Закрыть","Жабу")}" data-dismiss>${c("x")}</button>
      </div>
      ${n?`
        <div class="sm-selectbar">
          <p>${a("Выберите две или три модели","Екі немесе үш модель таңдаңыз")}</p>
          <button class="sm-action">${rt()} ${c("arrow-right",18)}</button>
        </div>
        <div class="sm-options">${nt.map(m=>`<div>${O(m)}<span>${m.power} ${X()}</span>${lt(m)}</div>`).join("")}</div>
      `:`
        <div class="sm-compare-tools">
          <button class="sm-edit">${c("arrow-left",18)}${a("Изменить выбор","Таңдауды өзгерту")}</button>
          ${Y({model:l.map(m=>m.name).join(", ")})}
        </div>
        <div class="sm-comparing" style="--cols:${l.length}">
          ${l.map(m=>`<button class="wide" data-open-model="${m.id}"><span>${O(m)}</span>${c("arrow-up-right",18)}</button>`).join("")}
        </div>
        ${ot(l)}
        ${l.map(ks).join("")}`}
    `,s.querySelector("[data-dismiss]").onclick=()=>F(s),dt(s),s.querySelector(n?".sm-action":".sm-edit").onclick=()=>d(!n),i(),Ge(s),s.querySelector("[data-dismiss]").focus({preventScroll:!0}),s.scrollTop=0}r.onclick=()=>d(q.size<2),i()}function dt(e){e.querySelectorAll("[data-open-model]").forEach(t=>{t.onclick=()=>M({view:"models",model:t.dataset.openModel})})}function Ls(e,t){const r=e.querySelector(".sm-lineup, .sm-catalog, .sm-detail");if(!r)return;dt(r);const s=r.querySelector("[data-models]");s&&(s.onclick=()=>M({view:"models"}));const o=r.querySelector("[data-df904]");return o&&(o.onclick=()=>M({view:"tractor"})),r.id==="lineup"?ys(r):D(t.model)||Es(r),bs(r)}const As={az:-.81,el:.12},ta={az:-1.11,el:.105,zoom:1.135,target:[-.04,1.11,-.11]},sa={az:-1.24,el:.26},J={az:-.67,el:.31,zoom:1.22},aa=`<svg aria-hidden="true" width="0" height="0" style="position:absolute">
  <filter id="studio-enamel" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feColorMatrix values="1.4 0 0 0 -.084   0 1.57 0 0 -.29   .14 .55 1 0 -.34   -4.8 0 4.8 0 -.51"/>
    <feComposite in2="SourceGraphic" operator="atop"/>
  </filter>
</svg>`;function Ms(e,{spread:t=0,located:r=!1,az:s=As.az}={}){const o=e==="cooler"||e==="radiator";if(r)return{ground:!1,exposure:o?1.6:1.5,env:{rotation:2.8,intensity:o?.85:1.28,direction:o?[-1,.25,4]:[-4,1.5,2.1],sun:"#f4faff",sunIntensity:e==="cooler"?36:o?15:3.45,fill:"#c0dcff",fillIntensity:o?1.12:1.45}};const i=s+2.53;return{ground:null,exposure:o?1.24:1.16,env:{rotation:e?2.9:2.8,intensity:e?.98:.88,direction:[4.04*Math.sin(i),1.9,4.04*Math.cos(i)],sun:"#FFB36B",sunIntensity:o?4.8:e?5.6:9.8,fill:"#c5dfff",fillIntensity:1.28*(1+.4*t)}}}const Ds=()=>[["starter",a("Стартер","Стартер")],["alternator",a("Генератор","Генератор")],["fan",a("Вентилятор","Желдеткіш")],["cooler",a("Масляный радиатор","Май радиаторы")],["filter",a("Фильтр","Сүзгі")]],L=e=>`./factory/${e}.webp`;function ut(){return`<footer class="show-foot"><a data-go="home" href="?view=home" class="logo"><img alt="KAZKIOTI" src="./kazkioti.png"></a>
    <a href="${R}">${P}</a>${Y()}</footer>`}function Is(e,t){return(e?["-0","-1-s","-2-s",""]:[""]).map((s,o)=>`<picture class="${s?"light"+o:"full-light"}">
    <source media="(max-aspect-ratio: 10/11)" srcset="./visuals/studio-phone${s}.webp">
    <img src="./visuals/studio-desktop${s}.webp" alt="${s?"":t}" fetchpriority="${o===0?"high":"auto"}">
  </picture>`).join("")}function Ts(){const{brand:e}=A,t=b.map(s=>s.power),r=!sessionStorage.getItem("studio-lights")&&!me.matches;return sessionStorage.setItem("studio-lights","on"),`<section class="hero ${r?"lights":""}">
    <div class="negative"><div class="exposures">${Is(r,e+" DF904E")}</div></div>
    <div class="title-frame">
      <div class="title-block">
        <div class="hero-brand">${a("Тракторы, собранные в Казахстане","Қазақстанда құрастырылған тракторлар")}</div>
        <h1 aria-label="DF904E"><svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
          <text x="-23" y="185" textLength="1226" lengthAdjust="spacingAndGlyphs" fill="currentColor">DF904E</text>
        </svg></h1>
      </div>
    </div>
    <div class="hero-copy">
      <div class="numbers">
        <div><b>${A.power}<small> ${a("л. с.","а. к.")}</small></b>${a("Мощность","Қуаты")}</div>
        <div><b>${A.drive}</b>${a("Привод","Жетек")}</div>
        <div><b>${A.gearbox.replace(/[FR]/g,"")}</b>${a("Передачи","Берілістер")}</div>
      </div>
      <div class="actions">
        <a class="btn primary" href="?view=tractor" data-go="tractor">${c("box",23)}${_()?a("Осмотреть","Қарау"):a("Осмотреть в 3D","3D көрініс")}</a>
        <button class="hero-more" data-specs>${a("Характеристики","Сипаттамалар")} ${c("arrow-up-right",18)}</button>
      </div>
    </div>
    <div class="hero-bottom">
      <div><b>${T(A.subsidizedPrice)}</b><span>DF904 · ${a("с субсидией, без НДС","субсидиямен, ҚҚС-сыз")}</span></div>
      <div class="full-price"><b>${T(A.price)}</b><span>${a("Полная цена, без НДС","Толық баға, ҚҚС-сыз")}</span></div>
      <a href="#lineup">${b.length} ${a("моделей","модель")} · ${Math.min(...t)}–${Math.max(...t)} ${a("л. с.","а. к.")} ${c("arrow-down",20)}</a>
    </div>
  </section>
  ${ws()}
  <section class="scene-frame spare">
    <h2 class="wide">${a("Запчасти","Бөлшектер")}</h2>
    <div class="bench">
      ${Ds().map(([s,o])=>`<button class="sample ${s}" data-sample="${s}">
        <span><img alt="" data-frame="${s==="cooler"?oe("cooler"):We({unit:s}).src}"></span>${o}
      </button>`).join("")}
    </div>
    <button class="scene-query" data-go="results">${c("search")}${a("Название или артикул","Атауы немесе артикулы")}${c("arrow-right")}</button>
    <button class="scene-example" data-example>${a("Например, масляный радиатор","Мысалы, май радиаторы")} ${c("arrow-up-right",17)}</button>
  </section>
  <section class="scene-frame plant">
    <img alt="${a("Тракторы DF904E в цеху","Цехтағы DF904E тракторлары")}" data-frame="${L("ceh-sinie-1200")}">
    <div>
      <h2 class="wide">KAZKIOTI</h2>
      <p>${a("Бадам, Казахстан","Бадам, Қазақстан")}</p>
      <a class="btn" href="?view=about" data-go="about">${a("О заводе","Зауыт туралы")} ${c("arrow-up-right",20)}</a>
    </div>
  </section>
  <section class="scene-frame repair">
    <div class="repair-status" hidden></div>
    <div class="engine-room"><div class="motion" inert>
      <img alt="${a("Двигатель DF904E","DF904E қозғалтқышы")}" data-frame="${oe("service")}">
    </div></div>
    <div>
      <h2 class="wide">Сервис<br><span>24/7</span></h2>
      <a class="btn" href="?view=service" data-go="service">${a("Связаться с сервисом","Сервиске хабарласу")} ${c("arrow-up-right",20)}</a>
    </div>
  </section>
  ${ut()}`}function zs(e){const t=new AbortController,{signal:r}=t,s=e.querySelector("img"),o=s.cloneNode(),i=e.closest(".repair").querySelector(".repair-status");i.innerHTML=`<span role="status"></span>${ie()}`;const d=i.firstElementChild;let n,l=!1,m=!1,g=0,w=0,x=!1;const Fe=setTimeout(()=>{x=!0,Q()},1200);function Oe(z=w){if(r.aborted||m||l)return;w=z;const ve=Math.max(0,Math.min(100,Math.round(z*100))),j=`${a("Загрузка 3D","3D жүктелуде")} · ${ve} %`;d.textContent!==j&&(d.textContent=j)}function Q(){e.classList.toggle("lit",m&&!l),i.hidden=!l&&(m||!x),l?(o.src||(o.src=o.dataset.frame),e.append(o),d.textContent=a("Возвращаем 3D…","3D қалпына келтірілуде…")):(o.remove(),Oe())}const Ke=()=>{r.aborted||(clearTimeout(Fe),t.abort(),n?.dispose())};return(async()=>{const{createViewer:z}=await ue(async()=>{const{createViewer:H}=await import("./index-CtCngjqt.js").then(C=>C.v);return{createViewer:H}},[],import.meta.url);if(r.aborted)return;if(n=await z(e,{quality:"eco",signal:r,onProgress:Oe}),r.aborted){n.dispose();return}n.on("lost",()=>{l=!0,Q()}),n.on("restored",()=>{l=!1,Q()});const ve=await n.set({unit:"motor",theme:{...Ms(),ground:!1}},{instant:!0});if(r.aborted)return;if(!ve)throw Error("Service engine unavailable");if(n.camera.set(J,{instant:!0}),clearTimeout(Fe),m=!0,Q(),await n.handoff(s,[.0231,.0564,.9038,.9325],{duration:320}),r.aborted)return;let j;const bt=n.on("frame",({time:H})=>{if(l)return;g+=Math.min(60,H-(j??H)),j=H;const C=Math.min(1,g/10500),$e=C*C*(3-2*C);if(C===1||me.matches){bt();return}n.camera.set({az:J.az+.28*$e,el:J.el-.12*$e,zoom:J.zoom+.57*$e},{instant:!0})})})().catch(z=>{r.aborted||(Ke(),!navigator.onLine||!/WebGL|graphics context/i.test(z?.message)?(i.hidden=!1,i.innerHTML=Me()):(i.hidden=!0,e.parentElement.classList.add("push-in")))}),Ke}function Cs(e){let t;const r=e.querySelector(".hero.lights");if(r){const i=r.querySelector(".full-light");i.addEventListener("animationend",async()=>{try{await i.querySelector("img").decode()}catch{return}r.classList.remove("lights"),r.querySelectorAll("picture:not(.full-light)").forEach(d=>d.remove())},{once:!0})}const s=new IntersectionObserver(([i])=>{!i.isIntersecting||i.intersectionRatio<.25||(s.disconnect(),!me.matches&&(!_()&&!navigator.connection?.saveData&&matchMedia("(min-width:801px) and (pointer:fine)").matches?t=zs(i.target.querySelector(".motion")):i.target.querySelector(".engine-room").classList.add("push-in")))},{threshold:.25});s.observe(e.querySelector(".repair"));const o=new IntersectionObserver(i=>{for(const{isIntersecting:d,target:n}of i)d&&(n.src=n.dataset.frame,o.unobserve(n))},{rootMargin:"18%"});return e.querySelectorAll("[data-frame]").forEach(i=>o.observe(i)),e.querySelectorAll("[data-sample]").forEach(i=>{const d=i.dataset.sample;i.onclick=()=>M(d==="cooler"?{view:"results",q:"904E.13.012"}:{view:"tractor",unit:d})}),()=>{s.disconnect(),o.disconnect(),t?.()}}function Fs(e){if(!e)return Os();const t=[["wrench",a("Выездные бригады","Мобильді бригадалар"),a("Диагностика на месте и удалённо","Орнында және қашықтан диагностика")],["truck",a("Доставка по Казахстану","Қазақстан бойынша жеткізу"),a("Со склада в Бадаме за 1–3 рабочих дня","Бадамдағы қоймадан 1–3 жұмыс күні ішінде")]];return`<section class="feature service">
    <div class="feature-art"><img alt="${a("Двигатель DF904E","DF904E қозғалтқышы")}" src="${oe("motor")}"></div>
    <div class="feature-lead">
      <div class="hero-brand">KAZKIOTI</div>
      <h1 class="wide">Сервис<br><span>24/7</span></h1>
    </div>
    <div class="feature-detail">${t.map(([r,s,o])=>`<div>${c(r,25)}<div><h2>${s}</h2><p>${o}</p></div></div>`).join("")}
      <button data-go="results">${G()} ${c("arrow-right",20)}</button>
    </div>
    <div class="feature-contact"><a href="${R}">${P}</a>${Y()}</div>
  </section>`}function Os(){const e=L("dvor-2200"),t=(r,s)=>`<img loading="lazy" src="${L(r+"-1200")}" sizes="50vw"
    srcset="${L(r+"-640")} 640w, ${L(r+"-1200")} 1200w" alt="${s}">`;return`<article class="factory">
    <section class="yard">
      <div class="yard-scene">
        <img src="${e}" alt="${a("Тракторы во дворе завода KAZKIOTI","KAZKIOTI зауытының ауласындағы тракторлар")}" fetchpriority="high">
        <h1 aria-label="KAZKIOTI"><svg viewBox="0 0 1200 170" aria-hidden="true">
          <text x="-15" y="167" textLength="1226" lengthAdjust="spacingAndGlyphs" fill="currentColor">KAZKIOTI</text>
        </svg></h1>
        <img class="yard-front" src="${e}" alt="" aria-hidden="true">
      </div>
      <div class="yard-caption">
        <p>${a("Завод KAZKIOTI построен в 2016 году. Основное направление — производство сельскохозяйственной техники в Казахстане.","KAZKIOTI зауыты 2016 жылы салынған. Негізгі қызметі — Қазақстанда ауыл шаруашылығы техникасын өндіру.")}</p>
        <a href="#assembly">${a("Производство","Өндіріс")} ${c("arrow-down",20)}</a>
      </div>
    </section>
    <section class="assembly" id="assembly" tabindex="-1">
      <div class="factory-intro">
        <h2 class="wide">${a("Сборка тракторов","Трактор жинау")}</h2>
        <p>${a("Завод полностью оснащён для сборки тракторов. Конвейерная линия идёт параллельно лакокрасочной.","Зауыт тракторларды жинауға қажетті құрал-жабдықпен толық қамтылған. Конвейер желісі бояу желісіне параллель орналасқан.")}</p>
      </div>
      <div class="assembly-floor">
        ${t("ceh-sinie",a("Синие тракторы в сборочном цеху","Құрастыру цехындағы көк тракторлар"))}
        ${t("ceh-krasnye",a("Красные тракторы на конвейере","Конвейердегі қызыл тракторлар"))}
      </div>
      <div class="capacity">
        <div><b>10</b> ${a("моделей","модель")}</div>
        <div><b>40–260</b> ${a("л. с.","а. к.")}</div>
        <a class="btn primary" href="?view=models" data-go="models">${Qe()} ${c("arrow-right",20)}</a>
      </div>
    </section>
    <section class="premises">
      <img loading="lazy" src="${L("zavod-2200")}" sizes="(max-width:800px) max(690px,147vw), 100vw"
        srcset="${L("zavod-1200")} 1200w, ${L("zavod-2200")} 2200w"
        alt="${a("Корпус завода KAZKIOTI с высоты","KAZKIOTI зауытының ғимараты жоғарыдан")}">
      <div class="factory-intro">
        <h2 class="wide">Бадам</h2>
        <p>${a("Завод стоит на юге, в самом густонаселённом регионе страны, где больше всего крестьянских хозяйств.","Зауыт шаруа қожалықтары ең көп шоғырланған оңтүстікте орналасқан.")}</p>
      </div>
    </section>
    <div class="aftercare">
      <a href="?view=results" data-go="results">${a("Склад запчастей в Бадаме","Бадамдағы бөлшектер қоймасы")} ${c("arrow-up-right",24)}</a>
      <p>${a("Доставка за 1–3 рабочих дня","Жеткізу мерзімі 1–3 жұмыс күні")}</p>
      <a href="?view=service" data-go="service">Сервис 24/7 ${c("arrow-up-right",24)}</a>
    </div>
    ${ut()}
  </article>`}const pt=document.querySelector("#header"),Ks=["home","models","tractor","service","about","part","isolated","locate","results"];let f,ee,B,N,E=0,le=!1;async function Ie(){return N??=await ue(()=>import("./inspection-Dll6i8G_.js"),__vite__mapDeps([2,1,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url)}async function ft(){return B??=await ue(()=>import("./results-C8BtdOtW.js"),__vite__mapDeps([16,5,1,6,9,7,3,8,10,11,12,13,14,17]),import.meta.url)}function Ps(e){requestAnimationFrame(()=>requestAnimationFrame(()=>{B||ft().catch(()=>{}),e==="results"&&!N&&Ie().catch(()=>{})}))}function mt(e){const t=e.target.closest('[data-go="tractor"],[data-go="results"],[data-sample]');!t||t.contains(e.relatedTarget)||(tt().catch(()=>{}),t.dataset.go!=="results"&&Ie().catch(()=>{}))}document.addEventListener("pointerover",mt);document.addEventListener("focusin",mt);const Be=[2e3,5e3,15e3,3e4],Ne="studio-preload-retry";let de,ae=0,re=!1;const xe=(e=document)=>e.querySelector(".network-error:not(.drawing *, .book-list *, dialog:not([open]) *)");function Te(){re||de||(de=setTimeout(ze,Be[Math.min(ae++,Be.length-1)]))}async function ze(e=!1){if(re)return;clearTimeout(de),de=null;const t=xe();if(!t){ae=0;return}const r=location.href;let s=!1;re=!0;try{const n=await fetch(r,{cache:"no-store",signal:AbortSignal.timeout(8e3)});n.ok&&(await n.text(),s=!0)}catch{}finally{re=!1}const o=xe();if(!o){ae=0;return}const i=p.querySelector("#query"),d=i&&i.value!==(h.get().q||"");if(!s||o!==t||location.href!==r||d){Te();return}if(ae=0,le){if(!e&&Date.now()-Number(sessionStorage.getItem(Ne))<3e4)return;sessionStorage.setItem(Ne,String(Date.now())),location.reload()}else if(document.querySelector("dialog[open] .network-error")){for(const n of document.querySelectorAll("dialog[open] img[data-failed]"))delete n.dataset.failed,n.src=n.currentSrc||n.src;document.querySelector("dialog[open] .network-error")?.remove()}else he(h.get(),"retry")}function W(e){xe(e)||e.insertAdjacentHTML("beforeend",Me()),Te()}window.addEventListener("vite:preloadError",()=>{le=!0,W(p)});window.addEventListener("online",()=>ze());document.addEventListener("error",e=>{const t=e.target;!(t instanceof HTMLImageElement)||!t.isConnected||t.closest(".drawing")||(t.dataset.failed="",W(t.closest("dialog")||p))},!0);function ge(e){if(e.view==="tractor"){const t=Object.hasOwn(wt,e.unit)?e.unit:null,{src:r}=hs(t?{unit:t}:null);p.innerHTML=`<div class="tour starting ${t?"unit-mode":""} ${_()?"static-mode":""}" role="status">
      <div class="stage"><div class="workbench">
        <div class="surface"><img class="poster" src="${k(r)}" alt=""></div>
        <div class="ribbon"><span></span>${ie()}</div>
        ${t?'<div class="intro"></div>':""}
      </div></div>
    </div>`;return}p.innerHTML=`<div class="preparing" role="status">
    <span>${a("Загрузка","Жүктелуде")}…</span>
    ${e.view==="results"?"":ie()}
  </div>`}const Ce=()=>({models:Qe(),service:a("Сервис","Сервис"),about:a("О заводе","Зауыт туралы")}),ht=([e,t])=>`<a href="${h.href({view:e,model:null,q:null,unit:null,page:null,pos:null,part:null,split:null}).replaceAll("&","&amp;").replaceAll('"',"%22")}" data-go="${e}" ${e===f.view?'aria-current="page"':""}>${t}</a>`;function Rs(){const e=f.view==="results";pt.innerHTML=`<a class="logo" href="?view=home" data-go="home"><img src="./kazkioti.png" alt="KAZKIOTI"></a>
    <nav>${Object.entries(Ce()).map(ht).join("")}</nav>
    <div class="head-tools">
      ${e?"":`<button class="search-trigger" data-t="search" data-go="results" aria-label="${G()}">${c("search",20)}<span class="desk">${G()}</span><span class="mobile">${a("Запчасти","Бөлшек")}</span><kbd>/</kbd></button>`}
      <button data-t="lang" aria-label="${a("Қазақша","На русском")}">${a("RU","ҚАЗ")} ${c("chevron-down",15)}</button>
      ${e?Je("x",a("Закрыть поиск","Іздеуді жабу"),"data-exit"):`<a class="round phone" href="${R}" aria-label="${te()}" title="${P}">${c("phone",19)}</a>
      <button class="mobile round" data-t="menu" aria-label="${a("Меню","Мәзір")}">${c("menu",24)}</button>`}
    </div>`}function _s(){et(a("Меню","Мәзір"),`<nav>${Object.entries({...Ce(),tractor:"Dongfeng DF904E",results:G()}).map(ht).join("")}${ie()}</nav>${Y()}`)}function vt(){f.view!=="results"?M({view:"results"}):p.querySelector("#query")?.focus()}function $t(){h.entry.canCloseSearch?h.back():M({view:"home"})}p.addEventListener("studio:fallback",()=>{sessionStorage.setItem("studio-stills","1"),he(h.get(),"mode")});document.addEventListener("keydown",e=>{e.key==="Escape"&&!document.querySelector("dialog[open]")&&f.view==="results"&&$t()});St(vt);document.addEventListener("click",e=>{const t=e.target.closest("button,a");if(!t||e.metaKey||e.ctrlKey||e.shiftKey)return;const r=t.dataset;r.go&&(e.preventDefault(),r.go==="results"?vt():r.go===f.view&&!f.model&&!f.unit?(F(S),scrollTo(0,0)):M({view:r.go})),"example"in r&&M({view:"results",q:a("Масляный радиатор","Май радиаторы")}),r.t==="menu"&&_s(),r.t==="lang"&&h.set({lang:a("kk","ru")},{replace:!0}),r.t==="no3d"&&(sessionStorage.setItem("studio-stills",_()?"0":"1"),S.open&&F(S),he(h.get(),"mode")),"retry"in r&&ze(!0),r.t==="back"&&h.backToResults(),"returnUnit"in r&&h.back(h.entry.unit.depth),"specs"in r&&et("Dongfeng DF904E",`<p class="spec-note">${k(Ae(A))}</p>${it(A)}`),"close"in r&&F(S),"exit"in r&&$t()});function gt(){document.body.classList.toggle("scrolled",scrollY>6)}window.addEventListener("scroll",gt,{passive:!0});async function he(e,t){const r=f;f={...e,view:Ks.includes(e.view)?e.view:e.part?"part":e.q?"results":"home"};const s=f.view;if(s==="results"&&r?.view==="results"&&r.lang===f.lang&&t==="replace"){B?.updateQuery(f.q||""),le&&W(p);return}const o=++E;let i;if(t==="push"&&s==="locate"&&window.__viewer&&!me.matches){const n=p.querySelector(".surface:not([aria-busy]) .studio-view");if(n&&(i=await N.dim(n)),o!==E)return}(t==="mode"||t==="retry")&&h.remember();const d=scrollY;h.capture(null),ee?.(s),["part","isolated","locate","tractor"].includes(s)||N?.releaseViewer(),ee=null,ds.clear(),document.documentElement.lang=f.lang||"ru",document.body.dataset.view=s,Rs(),document.title=(Ce()[s]||(s==="home"?a("Шоурум","Шоурум"):s==="results"?G():"DF904E"))+" · KAZKIOTI",(t==="push"||t==="initial")&&scrollTo({top:0,behavior:"instant"}),gt();try{switch(s){case"home":case"models":p.innerHTML=s==="home"?Ts():qs(f);const n=Ls(p,f),l=s==="home"&&Cs(p);ee=()=>{n?.(),l&&l()};break;case"service":case"about":p.innerHTML=Fs(s==="service");break;case"results":B||ge(f),await ft(),o===E&&await B.results(f,t),o===E&&le&&W(p);break;default:{r||ge(f);const m=r&&setTimeout(()=>{o===E&&ge(f)},80),[g,w]=await Promise.all([Ie(),tt()]).finally(()=>clearTimeout(m));if(o!==E)return;const x=s==="tractor"?null:w.part(f.part,f);if(x?.view.absent&&s!=="part"){h.set({view:"part",unit:null},{replace:!0});return}ee=g.inspect(f,w,i,t,x)}}if(o!==E)return;if(Ps(s),(t==="push"||t==="pop")&&pe(),["replace","mode","retry"].includes(t)&&scrollTo({top:d,behavior:"instant"}),r&&r.lang!==f.lang&&t==="replace")pt.querySelector("[data-t=lang]").focus({preventScroll:!0});else if(t!=="initial"&&!document.querySelector("dialog[open]")&&!(s==="results"&&document.activeElement===p.querySelector("#query"))){const n=t==="mode"&&p.querySelector("[data-t=no3d]")||p.querySelector(".self [data-manual]")||p.querySelector("h1")||p;n.tagName!=="BUTTON"&&(n.tabIndex=-1),n.focus({preventScroll:!0})}}catch{if(o!==E)return;if(N?.releaseViewer(),s==="results"&&p.querySelector("#query")){const n=p.querySelector("#matches");n.removeAttribute("aria-busy"),n.replaceChildren(),W(p);return}p.innerHTML=`<div class="connection">${Me()}</div>`,Te(),p.querySelector("[data-retry]").focus({preventScroll:!0})}}h.subscribe(he);export{Me as A,sa as B,Ms as C,Js as D,tt as E,M as F,He as G,ie as a,Qs as b,Y as c,me as d,k as e,T as f,A as g,G as h,c as i,p as j,us as k,Ge as l,F as m,_ as n,et as o,ea as p,ds as q,Je as r,h as s,a as t,S as u,aa as v,ta as w,As as x,hs as y,je as z};
