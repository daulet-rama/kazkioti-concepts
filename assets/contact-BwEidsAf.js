import{i as $}from"./step-CqyhprWT.js";function l(a,{model:n,code:c,name:s,note:t}){if(n)return a(`Здравствуйте! Интересует ${n}. `,`Сәлеметсіз бе! Мені ${n} қызықтырады. `);const e=t?` (${t})`:"",r=c?a(`Нужна запчасть: ${s}, артикул ${c}${e}`,`Маған бөлшек керек: ${s}, артикулы ${c}${e}`):a(`Ищу деталь: ${s}${e}`,`Мына бөлшекті іздеп жүрмін: ${s}${e}`);return a(`Здравствуйте! ${r}. Трактор DF904E, серийный номер: `,`Сәлеметсіз бе! ${r}. Трактор DF904E, сериялық нөмірі: `)}function o(a,n){const c=a("Узнать цену и наличие","Бағасы мен барын білу"),s=a("Позвонить","Қоңырау шалу");return`<div class="step-contact">
    <a class="ask-price" href="https://wa.me/77478764444?text=${encodeURIComponent(l(a,n))}"
      target="_blank" rel="noopener" aria-label="${c} · WhatsApp">${$("message-circle",19)}<span>${c}</span></a>
    <a class="call-factory" href="tel:+77478764444" aria-label="${s} +7 747 876 44 44">${$("phone",17)}
      <span class="call-label">${s}</span><span class="factory-number">+7 747 876 44 44</span></a>
  </div>`}export{o as c};
