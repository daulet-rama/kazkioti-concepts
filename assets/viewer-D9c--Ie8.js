import{s as st,a as ot,c as Kt}from"./index-CtCngjqt.js";import{piece as xt}from"./pieces-BbqvpJkg.js";import{c as Qt}from"./contact-BG4K2OoX.js";import{m as Mt}from"./step-F9TpHmhF.js";const en=`{\r
 "size": [\r
  6144,\r
  1792\r
 ],\r
 "small": [\r
  4096,\r
  1195\r
 ],\r
 "projection": "equirectangular",\r
 "pixelsPerDegree": 17.0667,\r
 "dir": -1,\r
 "note": "Равнопромежуточная панорама: по ширине 360° без шва, по высоте от degTop до degBottom. Система просмотрщика: Y вверх, трактор смотрит в −X, камера в (sin az·cos el, sin el, cos az·cos el)·r глядит в начало координат. dir = −1: при росте азимута камеры az центр экрана уходит по панораме влево (u убывает). Из Blender: x = x, y = z, z = −y; центр панорамы (u = 0.5) смотрит в +y Blender, то есть в −z просмотрщика.",\r
 "formula": {\r
  "u": "u = frac(0.5 - az / (2*PI))   // az — азимут камеры просмотрщика в радианах, u — доля ширины панорамы в центре экрана",\r
  "v": "v = (degTop + el_deg) / (degTop - degBottom)   // el_deg — наклон камеры над горизонтом в градусах (камера выше — смотрит вниз), v — доля высоты в центре экрана; горизонт при el = 0",\r
  "ray": "для луча d в координатах просмотрщика: u = frac(0.5 - atan2(-d.x, -d.z) / (2*PI)), v = (degTop - degrees(asin(d.y / |d|))) / (degTop - degBottom); v < 0 залить top, v > 1 залить bottom",\r
  "scale": "на экране высотой Hpx с вертикальным углом fov (градусы) панорама рисуется в масштабе Hpx / fov / pixelsPerDegree (при малых наклонах достаточно сдвига плоской картинки; точно — по формуле ray)"\r
 },\r
 "hours": {\r
  "dawn": {\r
   "file": "dawn.webp",\r
   "small": "dawn-s.webp",\r
   "sun": [\r
    0.575,\r
    0.4019\r
   ],\r
   "body": "sun",\r
   "sunVisible": true,\r
   "sunDir": [\r
    0.4534,\r
    0.0488,\r
    -0.8899\r
   ],\r
   "horizon": 0.4286,\r
   "top": "#5b93cc",\r
   "bottom": "#323a58",\r
   "degTop": 45,\r
   "degBottom": -60\r
  },\r
  "noon": {\r
   "file": "noon.webp",\r
   "small": "noon-s.webp",\r
   "sun": [\r
    0.0611,\r
    -0.1619\r
   ],\r
   "body": "sun",\r
   "sunVisible": false,\r
   "sunDir": [\r
    -0.1759,\r
    0.8829,\r
    0.4353\r
   ],\r
   "horizon": 0.4286,\r
   "top": "#a3b9cf",\r
   "bottom": "#9a7f54",\r
   "degTop": 45,\r
   "degBottom": -60\r
  },\r
  "sunset": {\r
   "file": "sunset.webp",\r
   "small": "sunset-s.webp",\r
   "sun": [\r
    0.6236,\r
    0.4095\r
   ],\r
   "body": "sun",\r
   "sunVisible": true,\r
   "sunDir": [\r
    0.7005,\r
    0.0349,\r
    -0.7128\r
   ],\r
   "horizon": 0.4286,\r
   "top": "#998f8f",\r
   "bottom": "#684023",\r
   "degTop": 45,\r
   "degBottom": -60\r
  },\r
  "work": {\r
   "file": "work.webp",\r
   "small": "work-s.webp",\r
   "sun": [\r
    0.8444,\r
    0.0857\r
   ],\r
   "body": "sun",\r
   "sunVisible": true,\r
   "sunDir": [\r
    0.6707,\r
    0.5878,\r
    0.4524\r
   ],\r
   "horizon": 0.4286,\r
   "top": "#7fa0c1",\r
   "bottom": "#886d46",\r
   "degTop": 45,\r
   "degBottom": -60\r
  },\r
  "night": {\r
   "file": "night.webp",\r
   "small": "night-s.webp",\r
   "sun": [\r
    0.1839,\r
    0.181\r
   ],\r
   "body": "moon",\r
   "sunVisible": true,\r
   "sunDir": [\r
    -0.8225,\r
    0.4384,\r
    0.3624\r
   ],\r
   "horizon": 0.4286,\r
   "top": "#05263a",\r
   "bottom": "#15232b",\r
   "degTop": 45,\r
   "degBottom": -60\r
  }\r
 }\r
}`,{hours:Ve,dir:zt}=JSON.parse(en),Re=Math.PI*2,He=Math.PI/180,jt=matchMedia("(prefers-reduced-motion: reduce)"),Dt=matchMedia("(max-width: 760px), (pointer: coarse)"),tn=s=>s/(2*Math.tan(12*He)),rt=3.15*He,nn=s=>Math.min(1.6,s**.35);function sn(s=-2.303,y){const a=document.createElement("div");a.setAttribute("aria-hidden","true");const l=new Set;let p,$,t,v=!1;const m=h=>{const f=h===Ve.dawn?-1:1,S=y??f*(Dt.matches?.098:h===Ve.dawn?.19:.245);return zt*(h.sun[0]-.5)*Re-s+S};function D(h){const f=Ve[Mt[h]],[S,i,n]=f.sunDir,u=m(f);return[S*Math.cos(u)-n*Math.sin(u),i,S*Math.sin(u)+n*Math.cos(u)]}function j({belt:h,sky:f,width:S,height:i}){const{x:n,y:u,scale:L,az:P,el:q}=p,N=.5+zt*(P+m(f))/Re,V=N-Math.floor(N-.5),k=n-V*Re*L,R=u-(f.degTop*He+q)*L,Z=Re*L/S,ie=(f.degTop-f.degBottom)*He*L/i;h.style.transform=`translate3d(${k}px,${R}px,0) scale(${Z},${ie})`}function w(h,f=h.camera.get()){if(jt.matches&&v)return p.el;v=!0;const{target:S,distance:i,az:n,el:u,zoom:L}=f,{x:P,y:q}=h.project(S),N=i/L,k=(h.project([S[0]+N*Math.cos(n),S[1],S[2]-N*Math.sin(n)]).x-P)*nn(L);return p={x:P,y:q,az:n,el:u,scale:k},l.forEach(j),u}function I({left:h=0,right:f=0,top:S=0,bottom:i=0}={}){const{width:n,height:u}=a.getBoundingClientRect(),L=(n+h-f)/2,P=(u+S-i)/2;p={x:L,y:P,scale:tn(u),az:s,el:rt},l.forEach(j)}async function d(h,f,S="high"){const i=Ve[Mt[h]];if(t&&!t.isConnected&&t.removeAttribute("src"),$?.sky===i){t=null,f?.();return}const n=t=new Image;n.alt="",n.fetchPriority=S,n.src="./visuals/around/"+(Dt.matches?i.small:i.file);try{await n.decode()}catch{if(t!==n)return;a.replaceChildren(),l.clear(),$=null,f?.();return}if(t!==n||!a.isConnected)return;f?.();const u=document.createElement("div"),{naturalWidth:L,naturalHeight:P}=n;u.className="step-panorama",u.style.width=2*L+"px",u.style.height=P+"px",u.style.setProperty("--sky-edge",i.top),u.style.setProperty("--ground-edge",i.bottom),u.append(n,n.cloneNode());const q=$;$={belt:u,sky:i,width:L,height:P},l.add($),p?j($):I(),a.append(u),q&&(jt.matches||await u.animate({opacity:[0,1]},{duration:450,easing:"ease-in-out"}).finished,q.belt.remove(),l.delete(q))}return{element:a,set:d,frame:w,direction:D,preview:I}}const ae=[{time:"05:40",icon:"sunrise",sky:"#99b0cd",mist:"#ffe5cd",earth:"#f2dfc6",theme:{exposure:1.03,env:{sun:"#ffb98a",sunIntensity:3.6,fill:"#8fb0d6",fillIntensity:.44,intensity:.77}}},{time:"12:00",icon:"sun",sky:"#a9cbe0",mist:"#fff3db",earth:"#f6f0e3",theme:{exposure:1,env:{sun:"#fff7ea",sunIntensity:1.35,fill:"#8fb0d6",fillIntensity:.45,intensity:.96}}},{time:"16:00",icon:"cloud-sun",sky:"#90afc7",mist:"#f9eace",earth:"#efdfc5",theme:{exposure:1.02,env:{sun:"#ffe5b1",sunIntensity:2.8,fill:"#8fb0d6",fillIntensity:.55,intensity:.83}}},{time:"19:30",icon:"sunset",sky:"#e8b098",mist:"#ffcf93",earth:"#efc398",theme:{exposure:1.04,env:{sun:"#ff9a4d",sunIntensity:5.6,fill:"#8fb0d6",fillIntensity:1.2,intensity:.62}}},{time:"22:00",icon:"moon",sky:"#082739",mist:"#293e54",earth:"#162937",theme:{exposure:1.04,env:{sun:"#95bdff",sunIntensity:3.8,fill:"#8fb0d6",fillIntensity:.75,intensity:.43}}}],Lt={0:{offset:.735,height:.25,sunIntensity:6.4,intensity:.6,rotation:2.8},3:{offset:-1.03,height:.2,sunIntensity:9.3,intensity:.48,rotation:3.36}};function on(s,y){const{theme:a}=ae[s],l={...a.env,direction:y.direction(s)};if(Lt[s]){const{offset:p,height:$,...t}=Lt[s],v=Math.atan2(l.direction[0],l.direction[2])+p;l.direction=[Math.sin(v),$,Math.cos(v)],Object.assign(l,t)}return l.direction=l.direction.map(p=>p*8),{...a,env:l}}function an(s,y,a){const l=a.element.closest(".sv"),p=!l.classList.contains("sv-unit");let $,t=l.classList.contains("sv-arrival")?s.state().theme:null;function v(m){cancelAnimationFrame($),l.style.setProperty("--sv-control",m===4?"":ae[m].mist+"e6");const{theme:D}=ae[m],j=p?on(m,a):{env:{...D.env,direction:a.direction(m)},exposure:y?D.exposure*1.48:D.exposure},{env:w,exposure:I}=j,d=t,h=performance.now();function f(S){const i=Math.max(0,Math.min(1,(S-h)/450)),n=(P,q)=>P+(q-P)*i*i*(3-2*i),u=(P,q)=>"#"+[1,3,5].map(N=>{const V=k=>parseInt(k.slice(N,N+2),16);return Math.round(n(V(P),V(q))).toString(16).padStart(2,"0")}).join(""),L=d.env;t=i===1?j:{exposure:n(d.exposure,I),env:{intensity:n(L.intensity,w.intensity),rotation:n(L.rotation??2.8,w.rotation??2.8),sun:u(L.sun,w.sun),fill:u(L.fill,w.fill),sunIntensity:n(L.sunIntensity,w.sunIntensity),fillIntensity:n(L.fillIntensity,w.fillIntensity),direction:w.direction.map((P,q)=>n(L.direction[q],P))}},s.set({theme:t}),i<1&&($=requestAnimationFrame(f))}d&&!matchMedia("(prefers-reduced-motion: reduce)").matches?$=requestAnimationFrame(f):s.set({theme:t=j})}return{set:v,stop:()=>cancelAnimationFrame($)}}function rn(s,y){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.classList.add("sv-haze"),a.innerHTML=`<filter id="sv-haze" color-interpolation-filters="sRGB">
    <feFlood/><feComposite in2="SourceGraphic" operator="atop"/>
  </filter>`,y.prepend(a);const l=[-1,1].flatMap(D=>[[-1.143,.864*D,.42],[1.209,.804*D,.56]].map(([j,w,I])=>{const d=document.createElement("i");return d.className="sv-footprint",y.prepend(d),{spot:d,x:j,z:w,r:I}}));let p;function $({mode:D,amount:j}){p=D==="overview"?1:D==="explode"?Math.max(0,1-j*6):0;for(const{spot:w}of l)w.style.opacity=p}function t(){if(!p)return;const{el:D}=s.camera.get();for(const{spot:j,x:w,z:I,r:d}of l){const h=s.project([w,0,I]);if(j.hidden=!h.visible||D<-.15,j.hidden)continue;const f=s.project([w,d,I]),S=2*Math.hypot(h.x-f.x,h.y-f.y)/Math.max(.55,Math.cos(D)),i=S*(.15+.53*Math.abs(Math.sin(D)));j.style.transform=`translate(${h.x-S/2}px,${h.y-i/2}px) scale(${S/100},${i/100})`}}$(s.state()),t();const v=s.on("frame",t),m=s.on("change",$);return()=>{v(),m(),a.remove(),l.forEach(({spot:D})=>D.remove())}}function ln(s,y,a=()=>!1){const l=[-1,1].flatMap(t=>[[-1.53,1.495,.27*t,.098],[-1.57,1.209,.225*t,.076],[.077,2.607,.57*t,.068]].map(([v,m,D,j])=>{const w=document.createElement("i");w.className="sv-lamp",w.hidden=!0,y.append(w);let I,d;return m===1.209&&(I=document.createElement("i"),I.className="sv-beam",y.append(I),d=document.createElement("i"),d.className="sv-pool",y.prepend(d)),{lamp:w,beam:I,pool:d,x:v,y:m,z:D,size:j,side:t}}));function p(){const t=a(),{az:v,el:m,distance:D,target:j,zoom:w}=s.camera.get(),I=D/w,d=I*Math.cos(m),h=j[0]+Math.sin(v)*d,f=j[2]+Math.cos(v)*d,S=Math.min(1,(I-4.5)/2.5,(m+.13)*10);for(const{lamp:i,beam:n,pool:u,x:L,y:P,z:q,size:N,side:V}of l){const k=s.project([L,P,q]),R=L-h,Z=f-q,ie=(R+(L<0?.44*V*Z:0))/Math.hypot(R,Z),De=t&&(L<0||Z*V<-.18*R);if(i.hidden=De||!k.visible||R<0||ie<.12||Math.abs(m)>1.05,n&&(u.hidden=n.hidden=i.hidden||S<=0),i.hidden)continue;const ge=s.project([L,P+N,q]),U=Math.hypot(k.x-ge.x,k.y-ge.y);i.style.transform=`translate3d(${k.x}px,${k.y}px,0) translate(-50%,-50%) scale(${U/10})`;const Le=Math.max(0,Math.min(1,(ie-.12)*3,(1.05-Math.abs(m))*3,(I-1.7)/3));if(i.style.opacity=Le,n&&!n.hidden){const re=V*.62,te=s.project([-3.16,0,re]),le=te.x-k.x,be=te.y-k.y,Ie=Math.hypot(le,be);n.style.opacity=u.style.opacity=Le*S,n.style.transform=`translate(${k.x}px,${k.y}px) rotate(${Math.atan2(be,le)}rad) scale(${Ie*1.14/240}) translateY(-50%)`;const Ne=s.project([-3.16+1.85,0,re]),_e=s.project([-3.16,0,re+1.06]),ye=Pe=>[(Pe.x-te.x)/50,(Pe.y-te.y)/50];u.style.transform=`matrix(${ye(Ne)},${ye(_e)},${te.x},${te.y}) translate(-50%,-50%)`}}}const $=s.on("frame",p);return p(),()=>{$(),l.forEach(({lamp:t,beam:v,pool:m})=>{t.remove(),v?.remove(),m?.remove()})}}function cn(s,y,a){const l=Math.min(1,a*2),p=($,t)=>$+(t-$)*l;return{az:y.az,el:p(s.el,y.el),target:s.target.map(($,t)=>p($,y.target[t])),distance:p(s.distance,y.distance),zoom:p(s.zoom,y.zoom)}}function It(s,y,a,l){const p={instant:!0},$=s.camera.get(),t=a?.returning;if(t){if(!y)return a;a=null}const v=a&&Math.abs($.distance-a.expected.distance)>.001;if(!y){if(s.set({mode:"overview",amount:0,doors:!1,fan:!1},p),a?.home){const i=v?{...a.home,distance:s.camera.get().distance}:a.home;return s.camera.set($,p),s.camera.set(i),{home:i,returning:!0}}else if(a){const{az:i,el:n,zoom:u}=a.base;s.camera.set(v?{az:i,el:n,zoom:u}:a.base,p)}return null}let{near:m,home:D,peak:j=0}=a||{};(t||!a&&s.state().mode==="engine")&&(m=$,s.set({mode:"overview",amount:0,hood:!1,doors:!1,fan:!1},p),D={...s.camera.get(),az:$.az,el:rt}),j=Math.max(j,y);const w=!a||s.state().mode!=="explode";s.set(w?{mode:"explode",amount:y,doors:!1,fan:!1}:{amount:y},p);const I=w?s.camera.get():a.full;if(v&&!w){const i=$.distance/a.expected.distance;D?(m.distance*=i,D.distance*=i):a.base.distance*=i,I.distance*=i}const d=D?cn(m,D,j):a?.base??$,h=(i,n)=>i+(n-i)*y,f={az:d.az,el:h(d.el,Math.min(I.el,.106)),target:d.target.map((i,n)=>h(i,I.target[n])),distance:h(d.distance,I.distance*(l?1.055:1)),zoom:h(d.zoom,1)},S={...f};if(a&&!w){const i=Math.min(1,y/a.amount);f.az+=($.az-a.expected.az)*i,f.el=Math.max(-1.48,Math.min(1.57,f.el+($.el-a.expected.el)*i));const n=1+($.zoom/a.expected.zoom-1)*i;f.zoom=Math.max(.5,Math.min(6,f.zoom*n))}if(l){const{az:i,el:n,distance:u,zoom:L}=f,P=y*l*2*Math.tan(Math.PI/15)*u/L;f.target[0]+=P*Math.sin(i)*Math.sin(n),f.target[1]-=P*Math.cos(n),f.target[2]+=P*Math.cos(i)*Math.sin(n)}return s.camera.set(f,p),{base:d,full:I,amount:y,expected:S,near:m,home:D,peak:j}}const Pt=[[0,"Двигатель","Қозғалтқыш","motor air filter pleats pump injectors starter exhaust tank fastener"],[1,"Охлаждение","Салқындату","radiator cooler hose fan cap clip oilLines shields"],[2,"Навеска и гидравлика","Аспа мен гидравлика","hitch hydraulics lift rams toplink topPin links rods drawbar hook pto"],[2,"Колёса и трансмиссия","Дөңгелектер мен трансмиссия","front rear axle drive gearbox gears clutch brakes frame ballast masses"],[3,"Кабина","Кабина","cab doors steering seat controls compressor steps tools"],[4,"Свет и электрика","Жарық пен электр жүйесі","hood roof wings alternator loom plug"]],nt=[["overview",10,"Общий вид","Жалпы көрініс"],["sideView",12,"Сбоку","Қырынан"],["backView",10,"Сзади","Артынан"],["hood",13,"Капот","Капот"],["motor",11,"Двигатель","Қозғалтқыш"],["seat",10,"Сиденье","Орындық"]],St=s=>s==="sideView"||s==="backView",at=s=>(St(s)?"./variants/step/":"./stills/")+s+".webp";function dn(s){return Object.hasOwn(ot,s)?st({unit:s}).src:s==="overview"?st(null).src:St(s)?at(s):"./thumb/"+s+".webp"}const lt=ae.map(({time:s})=>{const[y,a]=s.split(":").map(Number);return y*60+a}),it=lt[0],Te=720,qt=lt.at(-1),kt=s=>10+180*(s-it)/(qt-it),Ue=kt(Te),je=lt.map(s=>({x:kt(s),y:6+22*((s-Te)/(s<Te?Te-it:qt-Te))**2})),Tt=s=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${s}"/></svg>`,un=Tt("M6 7h11v3h2l1.5-2H22v9h-1.5L19 15h-2v3h-7l-3-3H5V9h1z M9 4h6m-3 0v3M2 9v6m0-3h3"),pn=Tt("M3 16v-4l8-6c2-1.5 3-1.7 5-1l5 2-3 3-7 2-6 4H3Zm0 3h18m-5 0v-5m-6 5 3-4");let Y;function Ae({controller:s,viewer:y}){s?.abort(),y?.dispose()}function At(s,y,a,l){s.pause(),Y&&Ae(Y);const p=Y={viewer:s,host:y,fromDay:a,controller:l};setTimeout(()=>{Y===p&&(Y=null,Ae(p))},a?1e3:0)}function fn(s){const{root:y,route:a,part:l,go:p,backResults:$,t,icon:v,esc:m,notify:D,alive:j,engine:w,updateUrl:I}=s,d=a.flat==="1",h=!d&&Y?.host.querySelector("canvas")?Y:null;Y&&!h&&Ae(Y),Y=null;const f=h?.controller||new AbortController,S=h?.viewer.state().located&&a.view==="isolated",i=l?.view.unit||a.unit,n=i&&w.unit(i),u=!l&&n?.nodes?.find(e=>e===a.node),L=u&&xt(u,a.lang),P=L?.refs||[],q=!u&&!l&&n&&a.requested,N=n&&a.view==="locate",V=n&&a.view==="isolated",k=n&&!N&&!V,R=u?n:a.fromUnit&&w.unit(a.fromUnit),Z=!!(l||a.q),ie=a.story==="1",De=!l||l.view.exact,ge=l?.view||(u?{nodes:[u],unit:i}:i),U=q||(L||l||n)?.name||"DF904E",Le=m(U),ve=q?"":u?P.map(e=>e.code).join(" / "):(l||n)?.code,re=!l&&!u&&ve&&n.codeName,te=ve?(re?m(re)+": ":"")+m(ve):t("Отдельного артикула в каталоге нет","Каталогта жеке артикулы жоқ"),le=l?.nameStatus==="auto"?t("Перевод не проверен","Аударма тексерілмеген"):"",be=l?.place.noteText,Ie=l?.place.posText,Ne=l?.place.pos==="*"?m(Ie):t(`поз. ${m(Ie)}`,`${m(Ie)}-позиция`),_e=t("Положение приблизительное","Орны шамамен"),ye=n?.schematic?t("Условная модель, показывает устройство узла","Шартты модель, тораптың құрылысын көрсетеді"):t("3D по фото и схемам, форма деталей приблизительная","3D фото мен сызбалар бойынша жасалған, бөлшектердің пішіні шамамен берілген"),Pe=n&&t(`Показан узел «${m(n.name)}»`,`Торап көрсетілген: «${m(n.name)}»`),ct=n?De?q?Pe:"":Pe+". "+t(`Сама деталь на схеме, ${Ne}`,`Бөлшектің өзі сызбада, ${Ne}`):ye,Nt=l?.view||(u?ge:n?{unit:i}:null),{src:Fe,box:dt}=st(Nt,{on:!!N}),Oe=n&&(De&&!q?U:n.name),ut=n?N?t(`${Oe} на тракторе`,`${Oe} тракторда`):t(`${Oe} отдельно`,`${Oe} бөлек`):U;let _=ae[+a.hour]?+a.hour:1,C=Math.min(100,Math.max(0,Number(a.amount)||0)),ne=!!(k&&a.split&&n.split),O=C?"explode":a.engine?"engine":"overview",F=!!a.hood||O==="engine",ce=!!a.doors,r=h?.viewer,se=!1,de=!1,Xe=!1;const pt=JSON.stringify([a.view,i,u,l?.id]),oe=s.restore.subject===pt?s.restore:{};let K=!!oe.rotate,E=oe.orbit,$e=1;const H=["overview","sideView","backView","engine",...Pt.flatMap(e=>e[3].split(" "))],Q=n?i:H.slice(0,4).includes(a.angle)?a.angle:"overview",Ot=Pt.map(([e,o,c,b])=>`
    <section>
      <h3>${v(ae[e].icon)} ${ae[e].time} <span>${t(o,c)}</span></h3>
      ${b.split(" ").map(g=>`<button data-t="unit" data-unit="${g}" ${g===i?'aria-current="true"':""}>
        ${m(w.unit(g).name)}
        ${ot[g].split?`<span>${v("layers",16)} ${t("Разборка","Бөлшектеу")}</span>`:""}
        ${v("chevron-right",17)}</button>`).join("")}
    </section>`).join(""),Ct=R?t("К узлу","Торапқа")+" · "+m(R.name):Z?t("К результатам","Нәтижелерге"):ie?t("К истории","Әңгімеге"):n?t("Весь трактор","Толық трактор"):t("Все тракторы","Барлық тракторлар"),Et=`
    <label class="sv-light">
      <span><span class="sv-symbol"></span><time></time></span>
      <span class="sv-track" style="--sv-noon:${Ue}">
        <svg viewBox="0 0 200 32" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 28 Q${(10+Ue)/2} 6 ${Ue} 6 Q${(190+Ue)/2} 6 190 28" stroke="currentColor" stroke-opacity=".6"/>
        </svg>
        <svg aria-hidden="true" fill="currentColor">
          ${je.map(({x:e,y:o})=>`<circle cx="${e/2}%" cy="${o}" r="2.5"/>`).join("")}
        </svg>
        <i style="--sv-x:${je[_].x}"></i>
        <input aria-label="${t("Время суток","Тәулік уақыты")}" type="range" min="0" max="4" value="${_}">
      </span>
    </label>`,Bt=k&&n.split&&!d?`
    <button class="btn red" data-act="split">${v("layers")}<span></span></button>`:N&&De&&!q&&!d?`
    <button class="btn red" data-act="isolate" data-t="isolate">${v("box")}${t("Отдельно","Бөлек")}</button>`:"",B=(e,o,c,b="")=>`
    <button data-act="${e}" aria-label="${c}" title="${c}" ${b}>${v(o)}<span>${c}</span>${e==="photo"?'<span class="sv-short">Фото</span>':""}</button>`,Vt=n?.schematic?"":B("photo","images",t("Сравнить с фото","Фотомен салыстыру")),Rt=B("flat",d?"box":"image",d?t("Включить 3D","3D қосу"):t("Без 3D","3D-сіз"),'data-t="no3d"'),Ut=t("Снимки 3D-модели","3D модель суреттері"),Ht=U.length>40?"sv-longest":U.length>23?"sv-longer":U.length>16?"sv-long":"",ft=Math.max(...U.split(/[\s-]+/).map(e=>e.length)),Je=t("Об узле","Торап туралы"),_t=Qt(t,n?{name:U,code:re?null:ve,note:be}:{model:U}),A=document.createElement("section");A.className="sv"+(d?" sv-flat":"")+(n?" sv-unit":"")+(N&&!d?" sv-located":""),A.innerHTML=`
    <div class="sv-world">
      <div class="sv-summary">
        <div class="sv-heading">
          <button class="sv-back" data-act="back" ${Z||R?'data-t="back"':""}>${v("arrow-left",18)}${Ct}</button>
          ${d?`<p class="sv-gallery-label">${v("images",20)} ${Ut}</p>`:""}
          <h1 class="${Ht}"><span${ft>10?` style="--letters:${ft}"`:""}>${Le}</span></h1>
          ${n?`<div class="sv-article">
              <span class="${ve?"sv-code":""}">${te}${be?`<span>${m(be)}</span>`:""}</span>
              ${u?"":`<button data-act="about" class="sv-about" aria-label="${Je}" title="${Je}">${v("info",18)}<span>${Je}</span></button>`}
            </div>
            ${le?`<small>${le}</small>`:""}`:`<button data-act="specs" class="sv-about">${t("Характеристики","Сипаттамалар")} ${v("arrow-up-right",18)}</button>`}
          ${ct?`<p class="sv-description">${ct}</p>`:""}
          ${n?.schematic?`<p class="sv-description">${ye}</p>`:""}
          ${N?`<p class="sv-position">${_e}</p>`:""}
        </div>
        ${d?"":Et}
      </div>
      <div class="sv-visual">
        ${d?`<img class="sv-still" alt=""><div class="sv-arrows">
            ${B("prev","chevron-left",t("Предыдущий снимок","Алдыңғы сурет"))}
            <div class="sv-caption" aria-live="polite"></div>
            ${B("next","chevron-right",t("Следующий снимок","Келесі сурет"))}</div>`:`<div class="sv-loader" role="status" hidden>
             <div>${t("Загрузка 3D","3D жүктелуде")} · <span>0 %</span></div>
           </div>
           <p class="sv-hint" hidden>${t("Нажмите на деталь, чтобы вынуть","Алу үшін бөлшекті басыңыз")}</p>
           <div class="sv-orbit">
             ${B("plus","plus",t("Приблизить","Үлкейту"))}
             ${B("minus","minus",t("Отдалить","Кішірейту"))}
             ${B("reset","rotate-ccw",t("Исходный ракурс","Бастапқы көрініс"))}
           </div>`}
      </div>
    </div>
    <div class="sv-toolbar">
      <div class="sv-tools">
        ${Vt}
        ${d?"":B("rotate","rotate-3d",t("Автовращение","Автоматты айналу"),'aria-pressed="false"')+B("reset","rotate-ccw",t("Исходный ракурс","Бастапқы көрініс"))}
        <div>
          ${d?"":B("png","download",t("Сохранить PNG","PNG сақтау"),'data-t="png"')}
          ${Rt}
        </div>
      </div>
      ${_t}
    </div>
    <div class="sv-dock">
      <button data-act="catalog" class="btn ${n?"outline":"red"}">${v("boxes")} ${t("Все узлы","Тораптар")} <span>54</span></button>
      ${d?'<div class="sv-strip"></div>':n?`
        <div class="sv-actions">
          ${Bt}
          ${N?"":B("show","tractor",t("На тракторе","Тракторда"),'data-t="show"')}
          ${k&&n.nodes.length>1?B("pieces","box",t("Детали","Бөлшектер")):""}
          ${!k&&!u?B("group","layers",t("Весь узел","Толық торап")):""}
          ${u?P.length?`<button data-act="card" class="btn red">${v("book-open")} ${t("Карточка детали","Бөлшек карточкасы")}</button>`:"":l||n.schemes.length?B("page","book-open",t("Схема","Сызба")):""}
        </div>`:`
        <div class="sv-toggles">
          <button data-act="hood" data-t="hood">${pn} ${t("Капот","Капот")}</button>
          <button data-act="doors" data-t="doors">${v("door-open",22)} ${t("Двери","Есіктер")}</button>
          <button data-act="engine">${un} ${t("Под капотом","Қозғалтқыш")}</button>
        </div>
        <label class="sv-explode">
          <span>${t("Разборка","Бөлшектеу")}</span>
          <input data-t="explode" type="range" min="0" max="100" value="${C}">
          <output>${C}%</output>
        </label>`}
    </div>
    <dialog class="sv-drawer" aria-labelledby="sv-catalog-title">
      <div class="sv-panel">
        <div><h2 id="sv-catalog-title">${t("Узлы DF904E","DF904E тораптары")}</h2>${B("close","x",t("Закрыть","Жабу"))}</div>
        <label>${v("search")} <input type="search" placeholder="${t("Название или артикул","Атауы немесе артикул")}" aria-label="${t("Поиск узла","Торапты іздеу")}"></label>
      </div>
      <div class="sv-catalog">${Ot}
        <p hidden>${t("Нет такого узла. Попробуйте другое название.","Торап табылмады. Басқа атау енгізіңіз.")}</p>
      </div>
    </dialog>
    <dialog class="sv-dialog" aria-labelledby="sv-dialog-title"></dialog>`,y.replaceChildren(A);const T=e=>A.querySelector(e),G=e=>T(`[data-act="${e}"]`),we=T(".sv-dialog"),ue=T(".sv-drawer"),X=h?.host||document.createElement("div"),Se=T(".sv-world"),pe=T(".sv-loader"),fe=document.createElement("div"),J=h?.fromDay||sn();J.element.className="sv-terrain",J.element.style.removeProperty("background"),Se.append(J.element);let Ce,xe,Ge=0,We=0,qe=0;const mt=()=>[Se.clientHeight,fe.clientWidth,fe.clientHeight].join("/");function Ye(){const{left:e,right:o,top:c,bottom:b}=fe.getBoundingClientRect(),g=X.getBoundingClientRect();We=g.width<=760||g.height<320?Math.min(32,(b-c)*.085)/Math.max(1,g.height):0;const x={left:e-g.left,top:c-g.top,right:g.right-o,bottom:g.bottom-b};for(const[z,M]of Object.entries(x))X.style.setProperty("--sv-"+z,M+"px");return x}d||(fe.className="sv-canvas",fe.append(pe),T(".sv-visual").prepend(fe),X.className="sv-stage",h?.fromDay&&A.classList.add("sv-arrival"),Se.append(X),S&&!oe.camera&&A.classList.add("sv-extract"));function Ze(){const e=r&&!n&&_===4&&O==="overview";!e&&xe&&(xe(),xe=null),e&&!xe&&(xe=ln(r,X,()=>F||Ge>performance.now()))}function Ee(e){const{time:o,icon:c,sky:b,mist:g,earth:x}=ae[e];d||(T("time").textContent=o,T(".sv-symbol").innerHTML=v(c,22),T(".sv-track input").setAttribute("aria-valuetext",o),T(".sv-track i").style.setProperty("--sv-x",je[e].x)),_=e;const z=()=>{se||_!==e||(A.dataset.hour=e,A.style.setProperty("--sv-sky",b),A.style.setProperty("--sv-mist",g),A.style.setProperty("--sv-earth",x),Ce?.set(e),Ze())};A.dataset.hour==null?(z(),h?.fromDay||J.set(e,null,d?"low":"high")):J.set(e,z)}if(!d){Ee(_);const e=T(".sv-light input");e.oninput=()=>Ee(e.valueAsNumber),e.onchange=()=>I({hour:_}),e.addEventListener("touchstart",o=>o.preventDefault(),{passive:!1}),e.onpointerdown=o=>{if(!o.isPrimary||o.button!==0)return;o.preventDefault(),o.pointerType!=="touch"&&e.focus({preventScroll:!0}),e.setPointerCapture(o.pointerId);const{left:c,width:b}=e.getBoundingClientRect(),g=x=>{const z=200*(x.clientX-c)/b,M=je.findIndex((me,he)=>!je[he+1]||z<(me.x+je[he+1].x)/2);M!==_&&(e.valueAsNumber=M,Ee(M))};g(o),e.onpointermove=g,e.onlostpointercapture=()=>{e.onpointermove=null,I({hour:_})}}}ue.querySelector("input").oninput=e=>{const o=e.target.value.trim().toLocaleLowerCase().replace(/[- .]/g,"");let c=0;for(const b of ue.querySelectorAll("section")){let g=0;for(const x of b.querySelectorAll("button")){const{ru:z,kk:M,code:me}=w.unit(x.dataset.unit);x.hidden=o.length>1&&![z,M,me].some(he=>he?.toLocaleLowerCase().replace(/[- .]/g,"").includes(o)),x.hidden||g++}b.hidden=!g,c+=g}ue.querySelector("p").hidden=c>0};function Be(e,o,c){we.dataset.type=c,we.innerHTML=`
      <div class="sv-panel"><div><h2 id="sv-dialog-title">${e}</h2>${B("close","x",t("Закрыть","Жабу"))}</div></div>
      <div class="sv-detail">${o}</div>`,we.showModal()}function Ft(){Be(t("Сравнение с фото","Фотомен салыстыру"),`
      <div class="sv-tabs">${nt.map(([o,,c,b])=>`<button data-ref="${o}">${t(c,b)}</button>`).join("")}</div>
      <div class="sv-pair">
        <figure><img><figcaption></figcaption></figure>
        <figure><img><figcaption>${t("3D-модель по фото и схемам","Фото мен сызбалар бойынша 3D модель")}</figcaption></figure>
      </div>
      <p>${t("Формы и расположение деталей восстановлены приблизительно. Ракурсы могут отличаться.","Бөлшектердің пішіні мен орны шамамен көрсетілген. Көру бұрышы әр түрлі болуы мүмкін.")}</p>`,"photo");const e=o=>{const[,c,b,g]=nt.find(([M])=>M===o),[x,z]=we.querySelectorAll("img");for(const M of we.querySelectorAll("[data-ref]"))M.setAttribute("aria-pressed",M.dataset.ref===o);x.src=`./ref/${o}.jpg`,z.src=at(o),x.alt=t(b,g),z.alt="3D · "+t(b,g),T("figcaption").textContent="KAZKIOTI · "+t("с. "+c,c+"-парақ")};for(const o of we.querySelectorAll("[data-ref]"))o.onclick=()=>e(o.dataset.ref);e(nt.some(([o])=>o===Q)?Q:"overview")}function Xt(){const e=n.nodes.map(o=>xt(o,a.lang)?.name||t("Деталь","Бөлшек"));Be(m(n.name),`<p>${t("Выберите деталь, чтобы вращать её отдельно.","Бөлек айналдыру үшін бөлшекті таңдаңыз.")}</p>
      ${n.nodes.map((o,c,b)=>{const g=e[c],x=b.filter((z,M)=>e[M]===g);return`<button data-node="${o}">${m(g)}${x.length>1?" · "+(x.indexOf(o)+1):""} ${v("arrow-right",18)}</button>`}).join("")}`,"pieces")}function ht({code:e,page:o,pos:c}){p({view:"part",part:e,page:o,pos:c,fromUnit:i,unit:null,node:null,split:null,requested:null})}function Jt(){if(P.length===1)return ht(P[0]);Be(Le,P.map(({code:e,page:o,pos:c},b)=>`<button data-index="${b}">${m(e)} · ${t(`с. ${o}, поз. ${c}`,`${o}-парақ, ${c}-позиция`)} ${v("arrow-right",18)}</button>`).join(""),"cards")}function Me(e,o=null,c=!1){p({view:"tractor",unit:e,part:null,page:null,pos:null,node:null,split:null,amount:null,engine:null,hood:null,doors:null,angle:o,requested:null,fromUnit:null},{replace:c})}function Ke(e,o=i){p({view:"isolated",node:e,unit:o,split:null,fromUnit:o,requested:null,amount:null})}function Gt({unit:e,node:o}){!j()||!e||l||(k&&n.nodes.includes(o)?n.nodes.length>1&&Ke(o):!n&&C&&o?Ke(o,e):V||Me(e))}const ze=()=>{if(!d){if(A.classList.toggle("sv-engine",!n&&O==="engine"),T(".sv-hint").hidden=!Xe||de||!(ne||!n&&C),G("rotate").setAttribute("aria-pressed",K),n){G("split")&&(G("split").querySelector("span").textContent=ne?t("Собрать","Жинау"):t("Разобрать","Бөлшектеу"),G("split").setAttribute("aria-pressed",!!ne));return}for(const[e,o]of Object.entries({hood:F,doors:ce,engine:O==="engine"}))G(e).setAttribute("aria-pressed",o);T(".sv-explode input").value=C,T(".sv-explode input").style.setProperty("--amount",C+"%"),T(".sv-explode output").textContent=C+"%"}};function gt(e=!1){if(ze(),!r)return;const o=!e||!n||!h||!!oe.camera;qe=o?0:performance.now()+900;const c=e&&oe.viewport===mt(),b=K;let g;if(n){if(e&&r.set({rotate:!1,doors:!1,fan:!1,hood:!1,weights:!1,focus:null,xray:0}),k)g=r.set({mode:"overview",unit:i,split:!!ne},{instant:o});else if(g=r.locate(ge,{isolate:V,instant:o}),N&&r.quality!=="eco"&&r.set({xray:.66},{instant:o}),!o&&S){r.set({focus:ge});const x=r.on("frame",({moving:z})=>{z&&performance.now()<qe||(x(),A.classList.remove("sv-extract"),r.set({focus:null},{instant:!0}))});ee.push(x)}}else g=r.set({mode:C?"overview":O,amount:0,hood:F,doors:ce,fan:O==="engine",rotate:!1,focus:null,xray:0,weights:!1},{instant:o}),O!=="engine"&&r.camera.set({el:rt},{instant:!0}),C&&(E=It(r,C/100,c?E:null,We)),Ze();if(e&&oe.camera){const{az:x,el:z,zoom:M}=oe.camera;r.camera.set(c?oe.camera:{az:x,el:z,zoom:M},{instant:!0})}return b&&r.set({rotate:!0}),$e!==1&&(r.zoom($e),$e=1),g}const vt=()=>I({amount:C||null,engine:O==="engine",hood:F,doors:ce});function bt(e,o){if(e==="split")ne=!ne,r&&(qe=performance.now()+900),r?.set({split:ne}),I({split:ne});else{const c=O,b=F;if(e==="explode"?(C=o,O=C?"explode":"overview",ce=F=!1):e==="engine"?(C=0,O=O==="engine"?"overview":"engine",F=O==="engine"):(C=0,O="overview",e==="hood"?F=!F:ce=!ce),e==="explode")r&&(E=It(r,C/100,E,We));else{const g=O!==c?{mode:O}:{};r?.set({...g,hood:F,doors:ce,fan:O==="engine"}),E&&O==="overview"&&r?.camera.set(E.home??E.base),E=null,vt()}b&&!F&&e!=="explode"&&(Ge=performance.now()+900),Ze()}ze()}const Qe=e=>Object.hasOwn(ot,e)?Me(e,null,!0):Me(null,e,!0);if(d){const e=x=>w.unit(x)?.name||{overview:t("Общий вид","Жалпы көрініс"),backView:t("Вид сзади","Артынан"),sideView:t("Вид сбоку","Қырынан"),engine:t("Под капотом","Капот астында")}[x],o=T(".sv-still");o.fetchPriority="high",o.src=n||Q==="overview"?Fe:at(Q),o.alt=n?ut:e(Q);const c=H.indexOf(Q)+1;T(".sv-caption").textContent=o.alt+" · "+t(`${c} из ${H.length}`,`${H.length} суреттен ${c}`);const b=T(".sv-strip");b.innerHTML=H.map(x=>`<button data-pose="${x}" aria-pressed="${x===Q}"><img loading="lazy"
      src="${dn(x)}" alt="${m(e(x))}"></button>`).join("");const g=b.querySelector("[aria-pressed=true]");b.scrollLeft=g.offsetLeft-b.clientWidth/2+g.offsetWidth/2}T(".sv-explode input")&&(T(".sv-explode input").oninput=e=>bt("explode",e.target.valueAsNumber),T(".sv-explode input").onchange=vt);async function Wt(){if(!r)return;const e=G("png");e.disabled=!0;try{const o=await r.png();if(!j())return;const c=document.createElement("a");c.href=URL.createObjectURL(o),c.download="DF904E-"+(n?.id||O)+".png",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),3e4)}catch{j()&&D(t("Не удалось сохранить снимок","Сурет сақталмады"))}finally{e.disabled=!1}}const yt={back:()=>{R?s.backUnit(R.id):Z?$():ie?p({view:"home",unit:null,story:null,split:null,node:null}):n?Me(null):p({view:"models",model:null})},specs:()=>p({view:"models",model:"df904"}),catalog:()=>ue.showModal(),photo:Ft,pieces:Xt,card:Jt,about:()=>Be(m(n.name),`
      <p>${m(n.description[a.lang||"ru"])}</p>
      <p>${ye}</p>
      ${le?`<small>${le}</small>`:""}`,"about"),prev:()=>Qe(H[(H.indexOf(Q)+H.length-1)%H.length]),next:()=>Qe(H[(H.indexOf(Q)+1)%H.length]),plus:()=>r?r.zoom(1.2):$e*=1.2,minus:()=>r?r.zoom(1/1.2):$e/=1.2,rotate:()=>{K=!K,r?.set({rotate:K}),ze()},reset:()=>{K=!1,$e=1,r?.set({rotate:!1}),gt()},png:Wt,page:()=>p({view:"part",part:l?.id,page:l?.place.page||n.schemes[0].page,pos:l?.place.pos==="*"?"0":l?.place.pos,unit:i,split:null,node:null,fromUnit:l?a.fromUnit:i}),group:()=>Me(i),show:()=>p({view:"locate",unit:i,split:null,requested:q||null}),isolate:()=>p({view:"isolated",unit:i,requested:q||null}),flat:()=>{d||f.abort(),p({flat:d?null:"1",angle:null,catalogue:ue.open?"1":null},{replace:!0})}};A.onclick=e=>{if(e.target.matches("dialog")){const M=e.target.getBoundingClientRect();(e.clientX<M.left||e.clientX>M.right||e.clientY<M.top||e.clientY>M.bottom)&&e.target.close();return}const o=e.target.closest("button");if(!o)return;const{act:c,unit:b,node:g,pose:x,index:z}=o.dataset;c==="close"?o.closest("dialog").close():b?(ue.close(),Me(b)):g?Ke(g):z!=null?ht(P[z]):x?Qe(x):["hood","engine","doors","split"].includes(c)?bt(c):yt[c]?.()};const ee=[];if(d){Ee(_);const e=new ResizeObserver(J.preview);e.observe(Se),ee.push(()=>e.disconnect())}let W=s.placement?.poster,et,ke=!1;function $t(){W||=new Image,W.className="sv-poster",W.fetchPriority="high",W.getAttribute("src")!==Fe&&(W.src=Fe),W.alt=ut,X.append(W)}function Yt(){de||se||(de=!0,A.classList.add("sv-waiting"),$t(),pe.hidden=!1,pe.querySelector("div").textContent=t("Возвращаем 3D…","3D қалпына келтірілуде…"),G("png").disabled=!0,ze())}async function wt(){if(!(se||!j())&&(clearTimeout(et),Xe=!0,de=!1,G("png").disabled=!1,pe.hidden=!0,A.classList.remove("sv-waiting"),ze(),W)){const e=W;W=null,await r.handoff(e,dt,{duration:320})}}function tt(e){se||!j()||ke||e?.name==="AbortError"||(ke=!0,/error creating webgl|webgl2? (?:is )?(?:unsupported|unavailable|not supported|не поддерживается)/i.test(e?.message)?(D(t("3D недоступно. Показываем снимки.","3D қолжетімсіз. Суреттер көрсетіледі.")),yt.flat()):s.fail(e))}async function Zt(){ze();const e=Ye();let o=JSON.stringify(e);const c=new ResizeObserver(()=>{const z=Ye(),M=JSON.stringify(z);o!==M&&(o=M,r?r.inset(z):J.preview(z))});c.observe(fe),c.observe(Se),ee.push(()=>c.disconnect());let b;if(!r){A.classList.add("sv-waiting"),G("png").disabled=!0,$t(),b=s.placement?.arrive(A,dt),et=setTimeout(()=>{pe.hidden=!1},1200),J.preview(e);let z=0;const M=await Kt(X,{quality:"auto",signal:f.signal,inset:e,onProgress:me=>{se||Xe||de||(z=Math.max(z,Math.round(me*100)),pe.style.setProperty("--progress",z+"%"),pe.querySelector("span").textContent=z+" %")}});if(se||!j()){Ae({controller:f,viewer:M});return}r=M,o!==JSON.stringify(e)&&r.inset(Ye())}window.__viewer=r,r.resume(),ee.push(r.on("frame",({moving:z})=>{z||(Ge=qe=0);const M=r.camera.get();E?.returning&&(!z||Math.abs(M.distance-E.home.distance)<.001)&&(E=null);const me=E?.home&&M.distance<E.home.distance*.92;A.classList.toggle("sv-close",M.zoom>1.15||!n&&(me||M.el<0||M.el>.5));const he=J.frame(r,M);A.classList.toggle("sv-ground",!n&&he>.8),A.classList.toggle("sv-sky",!n&&he<-.4)})),X.querySelector("canvas").setAttribute("aria-label",U+". "+t("Вращайте стрелками, меняйте масштаб клавишами плюс и минус.","Көрсеткілермен бұрыңыз. Масштабты плюс және минус пернелерімен өзгертіңіз.")),ee.push(r.on("pick",Gt)),ee.push(r.on("change",z=>{K=z.rotate,G("rotate").setAttribute("aria-pressed",K)})),ee.push(r.on("lost",Yt),r.on("restored",()=>wt().catch(tt)),r.on("error",tt)),Ce=an(r,N,J),Ce.set(_);const x=gt(!0);n||ee.push(rn(r,X)),h?r.inset(e):(await x,await b?.()),!(se||de||ke)&&(J.frame(r),await wt())}return d||Zt().catch(tt),a.catalogue==="1"&&(I({catalogue:null}),ue.showModal()),()=>{se=!0,clearTimeout(et);for(const e of X.querySelectorAll(".sv-poster"))e.remove();Ce?.stop(),xe?.();for(const e of ee)e();r&&window.__viewer===r&&delete window.__viewer,r&&!ke&&s.saveView({subject:pt,viewport:mt(),camera:performance.now()<qe?null:E?.returning?E.home:r.camera.get(),orbit:C?E:null,rotate:K}),r&&!de&&!ke&&!f.signal.aborted?At(r,X,null,f):Ae({controller:f,viewer:r})}}const bn=Object.freeze(Object.defineProperty({__proto__:null,handoff:At,renderViewer:fn},Symbol.toStringTag,{value:"Module"}));export{At as a,tn as b,ae as d,rn as f,ln as h,sn as p,nn as s,on as t,bn as v};
