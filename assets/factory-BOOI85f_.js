import{l as U,i as K,r as _}from"./rentgen-Ck7WIGaY.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./index-DquszPCt.js";import"./search-Co_T2izX.js";import"./pieces-BbqvpJkg.js";import"./index-BmzcEUQb.js";import"./index-DdiYEUla.js";import"./sheet-BITWPPC2.js";function $t(e){const c=U();return`<article class="factory-story">
    <h1>KAZKIOTI</h1>
    <p>${e("Завод построили в 2016 году на юге Казахстана. Здесь производят сельскохозяйственную технику.","KAZKIOTI зауыты 2016 жылы Қазақстанның оңтүстігінде салынған. Мұнда ауыл шаруашылығы техникасын өндіреді.")}</p>
    <div class="factory-stats">
      <span><strong>10</strong>${e("моделей тракторов","трактор моделі")}</span>
      <span><strong>40–260</strong>${e("лошадиных сил","ат күші")}</span>
    </div>
    <p>${e("Завод полностью оснащён для сборки тракторов. Конвейерная линия идёт параллельно лакокрасочной.","Зауыт тракторларды жинауға қажетті құрал-жабдықпен толық қамтылған. Конвейер желісі бояу желісіне параллель орналасқан.")}</p>
    <p>${e("Здесь, в самом густонаселённом регионе страны, больше всего крестьянских хозяйств.","Шаруа қожалықтары елдің оңтүстігінде ең көп шоғырланған.")}</p>
    <p>${e("Склад запчастей находится в Бадаме. Доставка занимает 1–3 рабочих дня.","Қосалқы бөлшектер қоймасы Бадамда орналасқан. Жеткізу мерзімі 1–3 жұмыс күні.")}</p>
    ${_("models",c.models,"tractor")}
    ${_("service",c.service+" 24/7","wrench")}
    <div class="factory-contacts">
      <a href="tel:+77478764444">${K("phone",18)}+7 747 876 44 44</a>
      <a href="https://wa.me/77478764444" target="_blank" rel="noopener">${K("message-circle",18)}WhatsApp</a>
    </div>
  </article>`}function xt(e,c){const s=U(),d=(l,u,a,i)=>`<figure>
    <img src="./factory/${l}-1200.webp" srcset="./factory/${l}-640.webp 640w, ./factory/${l}-1200.webp ${a}w"
      sizes="(max-width: 600px) 100vw, 47vw" width="${a}" height="${i}" alt="">
    <figcaption>${c[u]}</figcaption>
  </figure>`;return`<section class="factory-gallery" tabindex="-1" aria-label="${s.about}">
    <figure class="factory-yard">
      <img src="./factory/dvor-2200.webp" width="2276" height="1732" alt="">
      <figcaption>${c[2]}</figcaption>
    </figure>
    <div class="factory-pair">
      ${d("ceh-sinie",0,1108,1732)}
      ${d("ceh-krasnye",1,1108,1732)}
    </div>
    <div class="factory-summary">
      <span>2016</span> · <span>10 <span>${e("моделей","модель")}</span></span> · <span>40–260 <span>${e("л. с.","а. к.")}</span></span>
    </div>
    <div class="factory-portrait">
      <img src="./factory/df904-u-zavoda-1200.webp" srcset="./factory/df904-u-zavoda-640.webp 640w, ./factory/df904-u-zavoda-1200.webp 1200w"
        sizes="(max-width: 600px) 100vw, 50vw" loading="lazy" width="1200" height="1220" alt="${e("DF904E у корпуса завода KAZKIOTI","KAZKIOTI зауытының алдындағы DF904E")}">
      <div>
        <h2><button type="button" id="factory-df" data-act="tractor" aria-label="DF904E · ${s.tractor}">DF904E${K("arrow-up-right")}</button></h2>
        ${_("models",s.models,"tractor","",'id="factory-models"')}
        ${_("service",s.service+" 24/7","wrench","",'id="factory-service"')}
      </div>
    </div>
    <button type="button" class="factory-top">${K("chevron-down",22)}${s.about}</button>
  </section>`}const q=(e,c,s)=>Math.max(c,Math.min(e,s));function Mt(e,c){const s=document.createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;const d=s.getContext("2d",{alpha:!1});return d.drawImage(e,0,0),d.globalCompositeOperation="screen",d.globalAlpha=[.62,.48,.07][c],d.drawImage(e,0,0),s}function At(e,c,s,d,l){const u=e.width,a=e.getContext("2d",{alpha:!1}),i=u*[1.17,1.1,1.54][s],h=i*c.height/c.width,W=(u-i)*(.04+.94*d),r=q(u*(.5+.36*(l-.8))-h*[.53,.395,.58][s],u-h,0);a.drawImage(c,W,r,i,h);const p=u/2,M=Math.ceil(u*.038);for(let A=1;A<=M;A++){const T=A/M,b=1+.08*T**1.5;a.save(),a.translate(p,p),a.beginPath(),a.arc(0,0,p*(.88+.12*T),0,Math.PI*2),a.arc(0,0,p*(.88+.12*(A-1)/M)-.5,0,Math.PI*2,!0),a.clip("evenodd"),a.scale(b,b),a.drawImage(c,W-p,r-p,i,h),a.restore()}}function zt({content:e,overlay:c,lang:s,landscape:d,phone:l,fail:u}){const a=(t,o)=>s==="kk"?o:t,i=c.parentElement,h=e.closest("#panel"),W=l&&!d,r=document.createElement("div");r.className="factory-view";const p=[a("Синие DF904E","Көк DF904E"),a("Красные тракторы","Қызыл тракторлар"),a("Двор","Аула")],M=h.querySelector("[data-handle]"),A=h.querySelector("#bar");e.classList.add("factory-scroll"),e.innerHTML=`<div class="factory-lead">
    <div class="factory-column">${$t(a)}</div>
  </div>${xt(a,p)}`,h.before(e);const T=e.querySelector(".factory-lead"),b=e.querySelector(".factory-column"),z=e.querySelector(".factory-gallery");b.prepend(M,A),r.innerHTML=`<img alt="${a("Корпус завода KAZKIOTI","KAZKIOTI зауытының ғимараты")}" draggable="false">
    <button type="button" class="factory-track" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
      aria-description="${a("Перемещайте линзу стрелками. Нажмите Enter, чтобы сменить снимок.","Линзаны көрсеткі пернелерімен жылжытыңыз. Суретті ауыстыру үшін Enter пернесін басыңыз.")}">
      <span class="factory-glass">${p.map((t,o)=>`<canvas class="${o?"":"active"}"></canvas>`).join("")}</span>
    </button>
    <div class="factory-controls" role="group" aria-label="${U().about}">
      <span>${K("scan",18)}${a("Двигайте линзу","Линзаны жылжытыңыз")}</span>
      ${p.map(t=>`<button type="button">${t}</button>`).join("")}
    </div>
    <button type="button" class="factory-down" aria-label="${U().about} · ${p[2]}">${K("chevron-down",22)}</button>`,T.prepend(r);const L=r.querySelector("img"),y=r.querySelector(".factory-track"),B=r.querySelector(".factory-glass"),N=B.querySelectorAll("canvas"),et=r.querySelectorAll(".factory-controls button"),Z=[...z.querySelectorAll(".factory-pair img"),z.querySelector(".factory-yard img")],D=matchMedia("(prefers-reduced-motion: reduce)");let V=!1,at=!D.matches,G,m,R,rt,F=0,J=0,w,I,v,H,f,E,Q,g,$,st;function ct(t){F=t,et.forEach((o,n)=>o.setAttribute("aria-pressed",n===t)),y.setAttribute("aria-label",p[t]),N.forEach((o,n)=>o.classList.toggle("active",n===t))}function X(t,o){g=q(t,w,I),$=q(o,v,H);const n=g-f/2,S=$-f/2;B.style.transform=`translate3d(${n}px,${S}px,0)`;const k=(g-w)/Math.max(1,I-w),x=(st(g)-S)/f;At(N[F],Z[F],F,k,x)}function nt(){const t=d?b.offsetLeft:i.clientWidth,o=W?i.clientHeight-h.offsetHeight:i.clientHeight,n=l?0:b.offsetLeft+b.offsetWidth+18,S=i.querySelector("#brand"),k=S.offsetTop+S.offsetHeight+5;r.style.width=t+"px",r.style.height=o+"px",r.style.setProperty("--start",n+"px");const x=r.querySelector(".factory-controls").offsetHeight,ut=L.naturalWidth/L.naturalHeight,O=Math.max(t,o*ut,l?Math.min(1.48*t,o*1.85):0),yt=O/ut,ot=(t-O)*(l?1:.5),mt=(o-yt)*.51;L.style.width=O+"px",L.style.transform=`translate(${ot}px,${mt}px)`,st=j=>{const vt=(j-ot)/O;return mt+yt*(.583+.168*Math.min(vt,.78)-.52*Math.max(0,vt-.78))};const gt=ot+O*.632,wt=Math.max(10,t*.025);if(f=Math.floor(Math.min(o*.52,t-gt-wt-10,l?t*.48:t*.27,(t-n)*.48,o-k-x-6,680)),r.classList.toggle("compact",f<68),f<68)return;const C=f/2;w=n+C+10,I=t-C-10,v=k+C,H=o-x-C;const bt=q(gt+C+wt,w,I);E={x:q(t*(l?.75:1230/1440),bt,I),y:q(o*520/900,v,H)},Q={x:Math.max(bt,E.x-t*.08),y:Math.max(v,E.y-f*.24)},B.style.width=f+"px";for(const j of N)j.width=j.height=Math.round(f*Math.min(devicePixelRatio,1.5));R?X(w+(I-w)*R.x,v+(H-v)*R.y):it()}function it(){X(E.x+(Q.x-E.x)*J,E.y+(Q.y-E.y)*J)}function lt(t){rt??=t;const o=q((t-rt-1800)/2200,0,2);J=(1-Math.cos(Math.PI*o))/2,f>=68&&o>0&&it(),o<2&&(G=requestAnimationFrame(lt))}function P(){at=!1,cancelAnimationFrame(G)}function tt(t,o){P(),(t!==g||o!==$)&&r.classList.add("moved"),X(t,o),R={x:(g-w)/Math.max(1,I-w),y:($-v)/Math.max(1,H-v)}}const Y=new ResizeObserver(nt),pt=()=>{D.matches&&P()};D.addEventListener("change",pt);function ft(t){P(),ct(t),X(g,$)}et.forEach((t,o)=>t.onclick=()=>ft(o)),y.onclick=t=>{t.detail||ft((F+1)%p.length)};const dt=t=>t.scrollIntoView({block:"start",behavior:D.matches?"instant":"smooth"});r.querySelector(".factory-down").onclick=()=>{z.focus({preventScroll:!0}),dt(z)},z.querySelector(".factory-top").onclick=()=>{(f>=68?y:M).focus({preventScroll:!0}),dt(T)};const ht=()=>i.classList.toggle("factory-scrolled",e.scrollTop>0);return e.addEventListener("scroll",ht),y.onfocus=P,y.onkeydown=t=>{const o=t.shiftKey?5:24,n={ArrowLeft:[-o,0],ArrowRight:[o,0],ArrowUp:[0,-o],ArrowDown:[0,o]}[t.key];n&&(t.preventDefault(),tt(g+n[0],$+n[1]))},y.onpointerdown=t=>{if(!t.isPrimary||t.button!==0)return;const{left:o,top:n}=r.getBoundingClientRect(),S=t.clientX-o,k=t.clientY-n,x=Math.hypot(S-g,k-$)<=f/2;m={id:t.pointerId,tap:!x&&t.pointerType==="touch",x:x?t.clientX-g:o,y:x?t.clientY-$:n},y.setPointerCapture(m.id),m.tap||tt(t.clientX-m.x,t.clientY-m.y)},y.onpointermove=y.onpointerup=t=>{m?.id===t.pointerId&&(!m.tap||t.type==="pointerup")&&tt(t.clientX-m.x,t.clientY-m.y)},y.onlostpointercapture=()=>{m=null},L.src=l&&innerWidth<600?"./factory/zavod-1200.webp":"./factory/zavod-2200.webp",Promise.all([L,...Z].map(t=>t.decode())).then(()=>{V||(Z.forEach((t,o)=>{Z[o]=Mt(t,o)}),ct(0),nt(),r.classList.add("loaded"),Y.observe(i),Y.observe(h),Y.observe(b),at&&(G=requestAnimationFrame(lt)))},()=>{V||u()}),()=>{V=!0,P(),Y.disconnect(),D.removeEventListener("change",pt),e.removeEventListener("scroll",ht),i.classList.remove("factory-scrolled"),e.classList.remove("factory-scroll"),h.prepend(M,A,e),e.replaceChildren()}}export{zt as factory};
