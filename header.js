(function(){
var L=[["Play","/#play"],["How to play","/#how-to-play"],["Life stages","/#life-stages"],["Life paths","/#paths"],["FAQ","/#faq"]];
var m=document.getElementById("site-header");if(!m)return;
m.innerHTML='<header class="hd"><div class="w"><a class="brand" href="/"><img src="/logo.webp" width="34" height="34" alt="Play BitLife logo">Play BitLife</a>'+
'<button class="tg" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>'+
'<nav class="nav" id="nav" aria-label="Main">'+L.map(function(a){return'<a href="'+a[1]+'">'+a[0]+'</a>'}).join("")+'<a class="cta" href="/#play">Play now</a></nav></div></header>';
var b=m.querySelector(".tg"),n=m.querySelector(".nav");
b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded",false)}});
})();
