document.documentElement.classList.add('js');
const header=document.querySelector('.header'), bar=document.querySelector('.progress');
const nav=document.querySelector('.nav-links'), toggle=document.querySelector('.mobile-menu');
function updateScroll(){const y=window.scrollY, h=document.documentElement.scrollHeight-window.innerHeight;header?.classList.toggle('scrolled',y>12);if(bar)bar.style.width=(h>0?Math.min(100,y/h*100):0)+'%'}
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
function closeMenu(){nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='Menu'}
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
const elements=[...document.querySelectorAll('.reveal')];const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reduced){
  const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
  elements.forEach(e=>io.observe(e));
}else elements.forEach(e=>e.classList.add('in'));
