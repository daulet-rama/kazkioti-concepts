import{d as g,b,p as w}from"./ornek-Cplq4guk.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./index-DquszPCt.js";import"./index-DdiYEUla.js";import"./index-BmzcEUQb.js";import"./search-Co_T2izX.js";import"./menu-LAWyU0zb.js";import"./image-BdtiDEIH.js";import"./list-DlQf1iDc.js";import"./info-Qs3Jyp1m.js";import"./sheet-BITWPPC2.js";function u(t){return`<div class="oc-links">
    <a href="tel:+77478764444">${t("phone",20)} +7 747 876 44 44</a>
    <a href="https://wa.me/77478764444">${t("message-circle",21)} WhatsApp</a>
  </div>`}function f({t,icon:o}){return`
    <div class="oc-service">
      <div class="oc-call">
        <h1>${t("Сервис","Сервис")} <span>24/7</span></h1>
        <p>${t("Проводим диагностику удалённо и выезжаем по всему Казахстану.","Қашықтан диагностика жасаймыз. Қазақстанның кез келген өңіріне барамыз.")}</p>
        ${u(o)}
        <p class="oc-note">${t("Назовите модель и серийный номер.","Моделі мен сериялық нөмірін атаңыз.")}</p>
      </div>
      <button class="oc-parts" data-destination="gears">
        <img src="./variants/ornek/gears.webp" width="1400" height="1050" alt="">
        <span class="oc-gears">${t("Шестерни DF904E, условная модель","DF904E тісті доңғалақтары, шартты модель")}${o("arrow-up-right",20)}</span>
      </button>
    </div>
    <div class="oc-rail">
      <div>
        <h2>${t("Гарантия","Кепілдік")}</h2>
        <p>${t("1 год или 1 000 моточасов, что наступит раньше.","1 жыл немесе 1 000 мотосағат, қайсысы бұрын аяқталса.")}</p>
      </div>
      <button data-destination="results">
        <span><strong>${t("Найти запчасть","Қосалқы бөлшек табу")}</strong>
        <span>${t("Доставка из Бадама по Казахстану за 1–3 рабочих дня.","Бадамнан Қазақстан бойынша 1–3 жұмыс күнінде жеткіземіз.")}</span></span>
        ${o("arrow-up-right",35)}
      </button>
    </div>`}function v(t){return[["dvor",t("Тракторы у завода","Зауыт алдындағы тракторлар"),2200],["ceh-sinie",t("Тракторы DF904E в цехе","Цехтағы DF904E тракторлары"),1200],["ceh-krasnye",t("Сборочная линия","Құрастыру желісі"),1200],["zavod",t("Завод KAZKIOTI в Бадаме","Бадамдағы KAZKIOTI зауыты"),2200]]}function p(t,{t:o,icon:s}){const[a,l,i]=v(o)[t],c=t===0,n=i===2200,r="./factory/"+a+"-";return`<button class="oc-photo" data-photo="${t}" aria-label="${o("Открыть фото","Фотоны ашу")} · ${l}">
    <img src="${r+i}.webp" ${c?'fetchpriority="high"':'loading="lazy"'}
      srcset="${r}640.webp 640w, ${r}1200.webp 1200w${n?", "+r+"2200.webp 2200w":""}"
      sizes="${c?"100vw":n?"92vw":"45vw"}" alt="${l}">
    ${s("maximize",22)}
  </button>`}function m(t,{t:o,icon:s}){const a=v(o),l=o("Фотографии завода","Зауыт фотолары");g(`<div class="oc-slides">
      <div class="oc-counter"><span></span>${b("close",o("Закрыть","Жабу"),"x")}</div>
      <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
      <button data-step="-1" aria-label="${o("Предыдущее фото","Алдыңғы фото")}">${s("arrow-left",24)}</button>
      <button data-step="1" aria-label="${o("Следующее фото","Келесі фото")}">${s("arrow-right",24)}</button>
    </div>`,l,"oc-lightbox");const i=w.querySelector(".oc-slides"),c=i.querySelector("img");function n(e=0){t=(t+e+a.length)%a.length;const[d,h,$]=a[t];c.src=`./factory/${d}-${$}.webp`,i.querySelector(".oc-counter span").textContent=`${t+1} / ${a.length}`,i.querySelector("figcaption").textContent=h}i.addEventListener("click",e=>{const d=e.target.closest("[data-step]");d&&n(+d.dataset.step)}),i.addEventListener("keydown",e=>{e.key==="ArrowRight"&&n(1),e.key==="ArrowLeft"&&n(-1)});let r;c.addEventListener("pointerdown",e=>{r=e.pointerType==="touch"?e:null}),c.addEventListener("pointerup",e=>{if(!r||e.pointerId!==r.pointerId)return;const d=r.clientX-e.clientX;Math.abs(d)>36&&Math.abs(r.clientY-e.clientY)<Math.abs(d)&&n(Math.sign(d)),r=null}),n()}function y(t){const{t:o,icon:s}=t;return`
    <div class="oc-yard">
      ${p(0,t)}
      <div class="oc-title">
        <span>${s("map-pin",21)}${o("Бадам, Казахстан","Бадам, Қазақстан")}</span>
        <h1>${o("О заводе","Зауыт туралы")}
          <svg aria-hidden="true" viewBox="0 0 162 86" fill="none">
            <path d="M42 43c12-9 1-25-11-16s-4 32 15 32c32 0 30-54-5-54C-13 5-6 81 46 81c21 0 35-14 35-30 0 16 14 30 35 30 52 0 59-76 5-76-35 0-37 54-5 54 19 0 27-23 15-32s-23 7-11 16"
              stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </h1>
      </div>
    </div>
    <div class="oc-facts">
      <div><strong>2016</strong> ${o("год постройки","салынған жылы")}</div>
      <div><strong>10</strong> ${o("моделей","модель")}</div>
      <div><strong>40–260</strong> ${o("л. с.","а.к.")}</div>
    </div>
    <div class="oc-story">
      <h2>${o("Сборка тракторов","Трактор құрастыру")}</h2>
      <p>${o("Завод KAZKIOTI полностью оснащён для сборки тракторов. Конвейерная линия идёт параллельно лакокрасочной.","KAZKIOTI зауыты тракторларды жинауға қажетті құрал-жабдықпен толық қамтылған. Конвейер желісі бояу желісіне параллель орналасқан.")}</p>
    </div>
    <div class="oc-line">
      ${p(1,t)}
      ${p(2,t)}
    </div>
    <div class="oc-story">
      <h2>${o("Завод в Бадаме","Бадамдағы зауыт")}</h2>
      <p>${o("Мы производим сельскохозяйственную технику на юге Казахстана. Это самый густонаселённый регион страны. Здесь больше всего крестьянских хозяйств.","Біз Қазақстанның оңтүстігінде ауыл шаруашылығы техникасын өндіреміз. Бұл еліміздегі халқы ең тығыз әрі шаруа қожалықтары ең көп шоғырланған өңір.")}</p>
    </div>
    ${p(3,t)}
    <div class="oc-story oc-spares">
      <button class="oc-primary" data-destination="models">${o("Выбрать трактор","Трактор таңдау")}${s("arrow-right",22)}</button>
      <button data-destination="results">${o("Доставим запчасти со склада в Бадаме по Казахстану за 1–3 рабочих дня.","Бадамдағы қоймадан қосалқы бөлшектерді Қазақстан бойынша 1–3 жұмыс күнінде жеткіземіз.")}${s("arrow-up-right",26)}</button>
    </div>
    <div class="oc-tail">
      <button data-destination="service">${o("Сервис 24/7 и гарантия","Тәулік бойы сервис және кепілдік")}${s("arrow-up-right",26)}</button>
      ${u(s)}
    </div>`}function z(t,o){const s=o.route.view==="service",a=document.createElement("section");a.className=s?"oc":"oc oc-about",a.innerHTML=s?f(o):y(o),t.replaceChildren(a),a.addEventListener("click",l=>{const i=l.target.closest("[data-photo]");if(i)return m(+i.dataset.photo,o);const c=l.target.closest("[data-destination]");if(!c)return;const n=c.dataset.destination;n==="gears"?o.go({view:"tractor",unit:"gears"}):o.go({view:n})})}export{z as renderContacts};
