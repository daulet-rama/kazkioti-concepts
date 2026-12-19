import{m as R}from"./models-Bw3qlOEU.js";import{n as U,c as F}from"./ornek-Cplq4guk.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./index-DquszPCt.js";import"./index-DdiYEUla.js";import"./index-BmzcEUQb.js";import"./search-Co_T2izX.js";import"./menu-LAWyU0zb.js";import"./image-BdtiDEIH.js";import"./list-DlQf1iDc.js";import"./info-Qs3Jyp1m.js";import"./sheet-BITWPPC2.js";const v=[...R].sort((o,c)=>o.power-c.power),f=[...new Set(v.map(({power:o})=>o))],s=new Set,M=({name:o,brand:c})=>o.slice(c.length+1),$=o=>o.toLocaleString("ru-RU")+" ₸";let g=!1;function W(o){const c={"Сухое, одинарное":"Құрғақ, бір дискілі","Сухое, двухдисковое":"Құрғақ, қос дискілі","Двойное, сухое":"Қосарлы, құрғақ",Автоматическое:"Автоматты",Бесступенчатая:"Сатысыз",Механика:"Механикалық",Механическая:"Механикалық","Электрическая трансмиссия":"Электрлі"},d=e=>c[e]?o(e,c[e]):e;return[[o("Цена без НДС","ҚҚС-сыз баға"),e=>$(e.price)],[o("Субсидия","Субсидия"),e=>$(e.subsidy)],[o("С субсидией, <span>без НДС</span>","Субсидиямен, <span>ҚҚС-сыз</span>"),e=>$(e.subsidizedPrice)],[o("Мощность","Қуаты"),e=>e.power+o(" л.с."," а.к.")],[o("Двигатель","Қозғалтқыш"),e=>e.engine],[o("Цилиндры","Цилиндр саны"),e=>e.cylinders],[o("Объём двигателя","Қозғалтқыш көлемі"),e=>e.displacement+" см³"],[o("Топливный бак","Отын багы"),e=>e.tank+" л"],[o("Привод","Жетек"),e=>e.drive],[o("Трансмиссия","Трансмиссия"),e=>d(e.transmission.split(" / ")[0])],[o("Передачи","Берілістер"),e=>d(e.gearbox)],[o("Сцепление","Ілініс"),e=>d(e.clutch)],[o("Вал отбора мощности, <span>об/мин</span>","Қуат алу білігі, <span>айн/мин</span>"),e=>e.pto.replace(" об/мин","")],[o("Масса","Салмағы"),e=>e.mass+" кг"],[o("Длина","Ұзындығы"),e=>e.length+" мм"],[o("Ширина","Ені"),e=>e.width+" мм"],[o("Высота","Биіктігі"),e=>e.height+" мм"],[o("Колёсная база","Дөңгелек базасы"),e=>e.wheelbase&&e.wheelbase+" мм"]]}function ae(o,{route:c,go:d,t:e,icon:n,notice:T}){const w=c.model||"",l=[...new Set(w.split(","))].map(t=>v.find(a=>t===a.id)).filter(Boolean).slice(0,3),u=f.find(t=>w===t+"hp"),y=e("л.с.","а.к."),k=e("Все тракторы","Барлық тракторлар"),A=e("Сравнить","Салыстыру"),S=`<button class="om-action" data-tractor>${U()?n("image",20)+" DF904E":n("box",20)+e(" DF904E в 3D"," DF904E 3D")}</button>`,z=e("К сравнению","Салыстыруға"),D=t=>`<button data-t="compare" class="om-pick" data-pick="${t.id}" aria-label="${z} · ${t.name}"></button>`,i=document.createElement("section");i.className="om",o.replaceChildren(i);function H(){const t=v.filter(a=>!u||u===a.power);return`
      <div class="om-top">
        <h1>${e("Тракторы","Тракторлар")}<sup aria-live="polite">${t.length}</sup></h1>
        <div class="om-actions">
          ${S}
          <label class="om-action om-filter">
            <select data-t="power" aria-label="${e("Мощность","Қуаты")}">
              <option value="">${e("Любая мощность","Кез келген қуат")}</option>
              ${f.map(a=>`<option value="${a}" ${a===u?"selected":""}>${a} ${y}</option>`).join("")}
            </select>${n("chevron-down",19)}
          </label>
        </div>
      </div>
      ${t.map(a=>`
        <article class="om-lane" style="--length:${a.power/f.at(-1)}">
          <button class="om-open" data-t="model" data-model="${a.id}">
            <span class="om-power">${a.power}<small>${y}</small></span>
            <span class="om-name">
              <strong>${M(a)} ${n("arrow-up-right")}</strong>
              <span>${$(a.price)} <small>${e("без НДС","ҚҚС-сыз")}</small></span>
            </span>
            <span class="om-bay">
              <img src="${a.thumbnail}" srcset="${a.thumbnail} 480w, ${a.photo} 1200w"
                sizes="(max-width: 680px) 340px, 36vw" alt="" loading="lazy">
              ${a.id==="dongfeng-1804"?`<small>${e("Фото уточняется","Фото нақтылануда")}</small>`:""}
            </span>
          </button>
          ${D(a)}
        </article>`).join("")}
      ${u?`<button class="om-back" data-model="">${n("arrow-left",20)} ${k}</button>`:""}`}function E(t){return`<table class="om-specs" style="--count:${t.length}">
      ${t.length>1?`<thead><tr>
        <th scope="col">${e("Параметр","Көрсеткіш")}</th>
        ${t.map(a=>`<th scope="col">
          <button data-model="${a.id}"><img src="${a.thumbnail}" alt="">${M(a)}${n("arrow-up-right",17)}</button>
        </th>`).join("")}
      </tr></thead>`:""}
      <tbody>${W(e).map(([a,p])=>{const r=t.map(p);return r.some(Boolean)?`
          <tr><th scope="row">${a}</th>${r.map(m=>`<td>${m||"—"}</td>`).join("")}</tr>`:""}).join("")}</tbody>
    </table>`}function B(){const[t]=l,a=l.length===1;return a||(s.clear(),l.forEach(p=>s.add(p.id))),`
      <div class="om-details">
        <button class="om-back" data-model="">${n("arrow-left",20)} ${k}</button>
        ${a?D(t):""}
        <h1>${a?t.name:e("Сравнение","Салыстыру")}</h1>
        ${a?"":j}
        ${q?`<p class="om-disclaimer">${q}</p>`:""}
      </div>
      ${a?`
        <div class="om-single">
          <div class="om-photo">
            <img src="${t.photo}" alt="${t.id==="dongfeng-1804"?e("Фото завода с маркировкой DF804-E","Зауыттың DF804-E белгісі бар фотосы"):t.name}">
            ${j}
            ${t.id==="df904"?S:`<p>${e("В 3D доступен только DF904E.","3D форматында тек DF904E бар.")}</p>`}
          </div>
          ${E(l)}
        </div>`:E(l)}`}const L={model:l.map(t=>t.name).join(" / ")},j=l.length?F(L):"",q=l.map(t=>t.notice?.[c.lang]).filter(Boolean).join("<br>");i.innerHTML=`${l.length?B():H()}
    <div class="om-contact">
      <h2>${e("Уточнить комплектацию","Жинақтаманы нақтылау")}</h2>
      ${l.length?F(L):`<div class="om-actions">
        <a class="om-action" href="tel:+77478764444">${n("phone",18)} +7 747 876 44 44</a>
        <a class="om-action" href="https://wa.me/77478764444">${n("message-circle",20)} WhatsApp</a>
      </div>`}
    </div>`,l.length<2&&i.insertAdjacentHTML("beforeend",`<div class="om-bar" aria-live="polite">
      <button data-clear aria-label="${e("Сбросить выбор","Таңдауды тазалау")}">${n("x",20)}</button>
      <span></span><button data-open-compare></button>
    </div>`);function h(){for(const r of i.querySelectorAll("[data-pick]")){const m=s.has(r.dataset.pick);r.setAttribute("aria-pressed",m),r.innerHTML=m?n("check",18)+e("В сравнении","Таңдалды"):n("plus",18)+z}const t=i.querySelector(".om-bar");if(!t)return;t.hidden=!s.size,i.classList.toggle("om-with-bar",!!s.size);const a=s.size===1&&(u||l.length);t.querySelector("span").textContent=s.size===1&&!a?e("Добавьте ещё модель","Тағы бір модель таңдаңыз"):e(`Выбрано ${s.size} из 3`,`${s.size} модель таңдалды`);const p=t.querySelector("[data-open-compare]");p.disabled=s.size<2&&!a,p.innerHTML=a?n("plus",18)+e("Добавить","Қосу"):n("columns-3",18)+A}h();const b=t=>d({view:"models",model:t||null}),x=i.querySelector("select");g&&x?.focus({preventScroll:!0}),g=!1,x?.addEventListener("change",t=>{g=!0,b(t.target.value?t.target.value+"hp":"")}),i.addEventListener("click",t=>{const a=t.target.closest("button");if(!a)return;const{model:p,pick:r,openCompare:m,clear:C,tractor:N}=a.dataset;if(N!=null&&d({view:"tractor",model:null}),p!=null&&b(p),m!=null&&b(s.size>1?[...s].join(","):""),C!=null){const P=i.querySelector("[data-pick][aria-pressed=true]")||i.querySelector("[data-pick]");s.clear(),h(),P?.focus({preventScroll:!0})}r&&(s.has(r)?s.delete(r):s.size<3?s.add(r):T(e("Можно сравнить до трёх моделей","Үш модельге дейін салыстыруға болады")),h())})}export{ae as renderModels};
