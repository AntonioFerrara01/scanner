// Versione da telefono: schede, schermata ingrandita, pulsante in basso, link da mandare al PC
(()=>{const d=document,H=d.documentElement,$=(s,r=d)=>r.querySelector(s),A=(s,r=d)=>[...r.querySelectorAll(s)];
const mq=matchMedia('(max-width:700px)'),T=A('.tabs a');
if(matchMedia('(pointer:coarse)').matches)H.classList.add('touch');
const apri=id=>{if(!T.some(a=>a.hash==='#'+id))return 0;A('.sheet').forEach(s=>s.classList.toggle('on',s.id===id));T.forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));const c=$('.tabs a[aria-current]');c.parentNode.scrollLeft=c.offsetLeft-60;return 1};
if(T.length){H.classList.add('schede');apri(location.hash.slice(1))||apri(T[0].hash.slice(1));
 const su=()=>{const t=$('.tabs'),y=$('.sheet.on').getBoundingClientRect().top-124;if(y<0)scrollTo({top:scrollY+y,behavior:'instant'})};
 T.forEach(a=>a.addEventListener('click',e=>{if(!mq.matches)return;e.preventDefault();apri(a.hash.slice(1));history.replaceState(null,'',a.hash);su()}));
 addEventListener('hashchange',()=>apri(location.hash.slice(1)))}
A('img.shot').forEach(i=>{const b=d.createElement('button'),k=+i.getAttribute('height')>+i.getAttribute('width')?'alta':'larga';b.type='button';i.before(b);b.append(i);
 const agg=()=>{b.className=mq.matches?'apri '+k:'';b.disabled=!mq.matches;b.style.cssText=mq.matches?'':'all:unset;display:block;width:100%'};agg();mq.addEventListener('change',agg);
 b.addEventListener('click',()=>{const g=d.createElement('dialog'),m=i.cloneNode(),c=d.createElement('button');g.className='grande '+k;m.className='';m.removeAttribute('loading');c.textContent='Chiudi';c.type='button';g.append(m,c);d.body.append(g);
  c.onclick=()=>g.close();g.onclose=()=>{g.remove();b.focus({preventScroll:true})};g.showModal()})});
const M=$('.manda');if(M)M.addEventListener('click',async()=>{const u=location.href.split('#')[0];try{if(navigator.share)await navigator.share({title:d.title,url:u});else{await navigator.clipboard.writeText(u);M.textContent='Link copiato'}}catch(e){if(e.name!=='AbortError')prompt('Copia questo link:',u)}});
const C=$('.cta'),B=C&&A('.btn',C).find(b=>b.tagName==='A'&&!b.classList.contains('pc'));
if(B&&!(M&&H.classList.contains('touch'))&&'IntersectionObserver'in window){const g=d.createElement('div'),b=B.cloneNode(true);g.className='giu';g.append(b);d.body.append(g);H.classList.add('bassa');
 new IntersectionObserver(([e])=>g.classList.toggle('su',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(B)}
})();
