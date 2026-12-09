'use strict';
// All content is static HTML. These scripts only enhance the local interface.
document.querySelectorAll('img[data-fallback]').forEach(img=>{
  const fail=()=>{img.hidden=true;const fallback=img.parentElement.querySelector('.logo-fallback');if(fallback)fallback.hidden=false;};
  img.addEventListener('error',fail);if(img.complete&&img.naturalWidth===0)fail();
});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const links=[...document.querySelectorAll('.section-nav a')];
if('IntersectionObserver'in window&&links.length){const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}}},{rootMargin:'-110px 0px -65% 0px'});links.forEach(a=>{const t=document.getElementById(a.hash.slice(1));if(t)obs.observe(t);});}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(b.dataset.copy);}else{const el=document.createElement('textarea');el.value=b.dataset.copy;document.body.append(el);el.select();if(!document.execCommand('copy'))throw Error('copy failed');el.remove();}b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1600);}catch(e){b.textContent='Select and copy manually';}}));
