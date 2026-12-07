// Idioma ES/EN compartido con la página principal + animación de aparición.
const b=document.getElementById('lang'),h=document.documentElement;
function setL(l){h.lang=l;b.textContent=l==='es'?'EN':'ES';try{localStorage.setItem('lang',l)}catch(e){}}
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
setL(saved||((navigator.language||'es').startsWith('es')?'es':'en'));
b.onclick=()=>setL(h.lang==='es'?'en':'es');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
