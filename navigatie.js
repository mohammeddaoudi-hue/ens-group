'use strict';
const one = (selector, root=document) => root.querySelector(selector);
const all = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const header = one('header'), burger = one('.burger'), hero = one('.hero');
const motion=matchMedia('(prefers-reduced-motion: reduce)');

const toggle=one('.service-nav button'),subMenu=one('#services-menu'),btnGroup=one('.service-nav');
const setSub=show=>{toggle.setAttribute('aria-expanded',String(show));subMenu.hidden=!show};
function menu(open){
 header.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',String(open));
 burger.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');
 if(!open)setSub(false);
}
burger.onclick=()=>menu(!header.classList.contains('open'));
toggle.onclick=()=>setSub(subMenu.hidden);
document.addEventListener('click',e=>{
 if(!header.contains(e.target)||e.target.closest('a'))menu(false);
 else if(!btnGroup.contains(e.target))setSub(false);
});
document.addEventListener('focusin',e=>{
 if(!header.contains(e.target))menu(false);
 else if(!btnGroup.contains(e.target))setSub(false);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!subMenu.hidden){setSub(false);toggle.focus()}
 else if(header.classList.contains('open')){menu(false);burger.focus()}
});
const menuLinks=all('#menu [data-section]');
function onScroll(){
 if(!hero)return;
 header.classList.toggle('stuck',scrollY>8);
 for(const link of menuLinks){
  const deel=document.getElementById(link.dataset.section);if(!deel)continue;
  const rect=deel.getBoundingClientRect();
  if(rect.top<160&&rect.bottom>160)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 }
}
const stappen=all('ol.steps,.path-layout ol').map(ol=>({ol,li:[...ol.children]}));
stappen.forEach(s=>s.ol.classList.add('loopt'));
const tussen=x=>Math.max(0,Math.min(1,x));
function stapLicht(){
 for(const {ol,li} of stappen){
  const h=innerHeight,vak=ol.getBoundingClientRect();
  if(vak.top>h*1.2||vak.bottom<-h*.2)continue;
  const plek=li.map(e=>e.getBoundingClientRect()),rij=plek.length>1&&Math.abs(plek[plek.length-1].top-plek[0].top)<8;
  const ver=rij?tussen((h*.86-vak.top)/(h*.42))*li.length:0;
  li.forEach((e,i)=>{
   const p=rij?tussen(ver-i-.35):tussen((h*.66-plek[i].top-42)/Math.max(1,(plek[i+1]?plek[i+1].top:plek[i].bottom)-plek[i].top-42));
   e.classList.toggle('aan',rij?ver>i+.3:plek[i].top<h*.66);
   e.style.setProperty('--vul',p.toFixed(3));
  });
 }
}
addEventListener('scroll',stapLicht,{passive:true});addEventListener('resize',stapLicht);stapLicht();
addEventListener('scroll',onScroll,{passive:true});
let schermbreedte=innerWidth;
addEventListener('resize',()=>{if(innerWidth!==schermbreedte){schermbreedte=innerWidth;menu(false)}onScroll()});
addEventListener('pageshow',e=>{if(e.persisted)menu(false);onScroll()});onScroll();
one('#jaar').textContent=new Date().getFullYear();
const bol=one('.bel-bol');
if(bol&&'IntersectionObserver' in window){
 const bezet=new Set();let ver=false;
 const toon=()=>bol.classList.toggle('zie',ver&&!bezet.size);
 const kijk=new IntersectionObserver(l=>{l.forEach(e=>e.isIntersecting?bezet.add(e.target):bezet.delete(e.target));toon()});
 all('#aanvraag,#contact,#werkgebied .split>div:first-child,.foot-main,.foot-last,.contact-strip').forEach(e=>kijk.observe(e));
 addEventListener('scroll',()=>{const v=scrollY>520;if(v!==ver){ver=v;toon()}},{passive:true});
}
