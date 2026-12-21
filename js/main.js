(function(){
document.documentElement.classList.add('js');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// palavra de abertura
requestAnimationFrame(function(){var h=document.getElementById('h1');if(h)h.classList.add('on');});
// participar ao entrar na tela
var pw=document.getElementById('participar-word');
if(pw){if(rm||!('IntersectionObserver' in window))pw.classList.add('on');
else{var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pw.classList.add('on');io2.unobserve(pw);}})},{rootMargin:'0px 0px -15% 0px'});io2.observe(pw);}}
// revelacao de blocos
var rev=document.querySelectorAll('[data-reveal]');
if(rm||!('IntersectionObserver' in window)){rev.forEach(function(el){el.classList.add('in')});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
rev.forEach(function(el){io.observe(el)});}
// contadores uma vez
var counters=document.querySelectorAll('[data-count]');
if(!rm&&'IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io3.unobserve(e.target);var end=+e.target.dataset.count,t0=null;
function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
requestAnimationFrame(step);})});counters.forEach(function(c){io3.observe(c)});}
// barra de progresso de leitura
var bar=document.querySelector('.progress');
if(bar&&!rm){var ticking=false;addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){var h=document.documentElement;var p=h.scrollTop/Math.max(1,h.scrollHeight-innerHeight);bar.style.transform='scaleX('+p+')';ticking=false;});},{passive:true});}
// filtro e busca de ferramentas
var chips=document.querySelectorAll('[data-filtro]'),cards=document.querySelectorAll('.card[data-verbo]'),busca=document.getElementById('busca'),cont=document.getElementById('contagem'),filtro='todas';
function normalizar(texto){return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function aplicar(){var q=normalizar(busca.value.trim()),n=0;
cards.forEach(function(c){var ok=(filtro==='todas'||c.dataset.verbo.split(' ').includes(filtro))&&(!q||normalizar(c.dataset.busca).indexOf(q)>-1);c.hidden=!ok;if(ok)n++;});
cont.textContent=n+(n===1?' iniciativa':' iniciativas');}
chips.forEach(function(ch){ch.addEventListener('click',function(){filtro=ch.dataset.filtro;chips.forEach(function(x){x.setAttribute('aria-pressed',x===ch?'true':'false')});aplicar();});});
if(busca)busca.addEventListener('input',aplicar);
// Ao seguir um link de área, revele a ficha antes da navegação pela âncora.
document.querySelectorAll('#areas .names a').forEach(function(link){
 link.addEventListener('click',function(e){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  var card=document.getElementById(link.hash.slice(1));
  if(card&&card.hidden){
   busca.value='';
   document.querySelector('[data-filtro="todas"]').click();
  }
 });
});
// secao dos verbos presa a rolagem
var sec=document.getElementById('areas');
if(sec&&!rm){
 sec.classList.add('live');
 var panes=sec.querySelectorAll('.vpane'),ticks=sec.querySelectorAll('.ticks-bar .tick'),cur=0;
 panes.forEach(function(p,i){var w=p.querySelector('.word');if(i===0)w.classList.add('on');});
 function setPane(n){
  if(n===cur)return;
  var oldP=panes[cur],newP=panes[n],oldW=oldP.querySelector('.word'),newW=newP.querySelector('.word');
  var ae=document.activeElement,focusIdx=-1;
  if(ae&&oldP.contains(ae)){var links=oldP.querySelectorAll('a');links.forEach(function(a,i){if(a===ae)focusIdx=i});}
  oldW.classList.remove('on');oldW.classList.add('out');
  setTimeout(function(){oldW.classList.remove('out')},700);
  newW.classList.remove('out');
  requestAnimationFrame(function(){newW.classList.add('on')});
  panes.forEach(function(p,i){p.classList.toggle('on',i===n)});
  ticks.forEach(function(t,i){t.classList.toggle('on',i===n);if(i===n)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current');});
  cur=n;
  if(focusIdx>=0){var nl=newP.querySelectorAll('a');var target=nl[Math.min(focusIdx,nl.length-1)];if(target)target.focus({preventScroll:true});}
 }
 var travado=false;
 function onScroll(){
  if(travado)return;
  var r=sec.getBoundingClientRect(),span=r.height-window.innerHeight;
  var p=Math.min(.9999,Math.max(0,-r.top/Math.max(1,span)));
  setPane(Math.floor(p*6));
 }
 function goTo(n){
  setPane(n);
  var span=sec.offsetHeight-window.innerHeight;
  var y=sec.offsetTop+span*((n+0.5)/6);
  travado=true;
  window.scrollTo(0,y);
  setTimeout(function(){travado=false;onScroll();},80);
 }
 ticks.forEach(function(t){t.addEventListener('click',function(){goTo(+t.dataset.area);});});
 // clique em qualquer ponto visivel do preto, cantos laterais incluidos,
 // ouvido no documento em fase de captura para nenhuma camada interna barrar
 document.addEventListener('click',function(e){
  if(e.target.closest('a,button,header,nav,input,select,textarea'))return;
  var r=sec.getBoundingClientRect();
  var topo=Math.max(0,r.top),base=Math.min(window.innerHeight,r.bottom);
  if(e.clientY<topo||e.clientY>base||r.bottom<=0||r.top>=window.innerHeight)return;
  if(cur<5)goTo(cur+1);
  else{var prox=document.getElementById('ferramentas');if(prox)prox.scrollIntoView({behavior:'smooth'});}
 },true);
 addEventListener('scroll',onScroll,{passive:true});
 addEventListener('resize',onScroll);
 onScroll();
}
})();
