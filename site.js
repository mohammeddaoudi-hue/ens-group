const pictures=all('.hero-photos img');
let frame=0,timer;
function playSlides(){
  clearInterval(timer);
  if(document.hidden)return;
  timer=setInterval(()=>{
    if(hero.getBoundingClientRect().bottom<=0)return;
    frame=(frame+1)%pictures.length;
    pictures.forEach((img,i)=>img.classList.toggle('show',i===frame));
  },6500);
}
document.addEventListener('visibilitychange',playSlides);
playSlides();

function dragRail(box,release){
  let start,dragged=false;
  box.addEventListener('dragstart',e=>e.preventDefault());
  box.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||box.scrollWidth<=box.clientWidth)return;
    start={x:e.clientX,from:box.scrollLeft,id:e.pointerId};
    dragged=false;
  });
  box.addEventListener('pointermove',e=>{
    if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x;
    if(!dragged && Math.abs(dx)<6)return;
    if(!dragged){box.setPointerCapture(start.id);box.classList.add('dragging');dragged=true}
    e.preventDefault();box.scrollLeft=start.from-dx;
  });
  function finish(e){
    if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x;
    start=null;
    if(!dragged)return;
    const x=box.scrollLeft;
    box.classList.remove('dragging');
    release(x,dx);
    setTimeout(()=>dragged=false,70);
  }
  window.addEventListener('pointerup',finish);
  window.addEventListener('pointercancel',finish);
  box.addEventListener('click',e=>{if(dragged){e.stopImmediatePropagation();e.preventDefault()}},true);
}
const rail=one('.service-rail'),cards=all('.service-card'),dots=all('.dots button');

let active=matchMedia("(max-width:700px)").matches?0:1;
const center=i=>cards[i].offsetLeft+(cards[i].offsetWidth-rail.clientWidth)/2;
function updateService(){
  
  let idx=0;
  cards.forEach((card,i)=>{if(Math.abs(center(i)-rail.scrollLeft)<Math.abs(center(idx)-rail.scrollLeft))idx=i});
  active=idx;
  cards.forEach((card,i)=>{
    card.classList.toggle('featured',i===active);
    dots[i].setAttribute('aria-pressed',String(i===active));
  });
}
function goService(i,instant=false){
  
  i=(i+cards.length)%cards.length;
  rail.scrollTo({left:center(i),behavior:instant||motion.matches?'instant':'smooth'});
  if(instant)updateService();
}
function nearby(x){
  const step=cards[1].offsetLeft-cards[0].offsetLeft;
  return Math.max(0,Math.min(cards.length-1,Math.round((x-center(0))/step)));
}
rail.addEventListener('scroll',updateService,{passive:true});
dragRail(rail,x=>goService(nearby(x)));
dots.forEach((b,i)=>b.onclick=()=>goService(i));
one('.service-controls .prev').onclick=()=>goService(active-1);
one('.service-controls .next').onclick=()=>goService(active+1);
rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();const n=(active+(e.key==='ArrowRight'?1:-1)+cards.length)%cards.length;
  cards[n].focus({preventScroll:true});goService(n);
});
cards.forEach((card,i)=>card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))goService(i)}));
new ResizeObserver(()=>goService(active,true)).observe(rail);
goService(active,true);

const reasons=all('.reasons details');
reasons.forEach(reason=>reason.addEventListener('toggle',()=>{
  if(reason.open) reasons.forEach(el=>{if(el!==reason)el.open=false;});
}));
const projects=[
  ['nieuwbouw-licht','Nieuwbouw','Nieuwbouw','Nieuwe bakstenen woning met rode dakpannen en zwarte ramen'],
  ['dakkapel-licht','Dakkapel','Dakkapel','Dakkapel met houten zijkanten en twee donkere ramen'],
  ['witte-gevel-licht','Gevel en ramen','Gevel en ramen','Witte rijwoning met zwarte ramen, rolluiken en voordeur'],
  ['drie-dakramen','Dakramen','Dakramen','Dak met donkere pannen en drie dakramen op een rij'],
  ['gevelhout-licht','Houten gevel','Houten gevel','Houten gevelbekleding met verticale latten rond een groot raam'],
  ['hoeve','Renovatie','Renovatie','Oude bakstenen hoeve met een nieuw rood pannendak'],
  ['plat-dak','Plat dak','Plat dak','Groot plat dak waar achteraan nog aan de rand gewerkt wordt'],
  ['pannenwerk-licht','Dakwerken','Dakwerken','Dak van bovenaf gezien, met dakpannen die klaarliggen op de latten'],
  ['noklatten-licht','Nieuw dak','Nieuw dak','Latten over een heel dak, gezien vanaf de nok'],
  ['gebinte-licht','Ruwbouw','Ruwbouw','Open houten dakstructuur met een bakstenen topgevel']
];
const track=one('.track');
projects.forEach(([file,type,title,alt],i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-label','Vergroot foto van '+title.toLowerCase());
  button.innerHTML='<figure><img loading="lazy" src="assets/'+file+'.webp" alt="'+alt+'"><figcaption><svg class="icon"><use href="#expand"/></svg></figcaption></figure>';
  button.dataset.enlarge='';
  track.append(button);
});
const movement=all('.gallery [data-move]'),scrub=one('.scrub');
const stepSize=()=>track.children[1].offsetLeft-track.children[0].offsetLeft;
const maxScroll=()=>Math.max(0,track.scrollWidth-track.clientWidth);
function updateTrack(){
  const max=maxScroll(),ratio=max?track.scrollLeft/max:0;
  movement[0].disabled=track.scrollLeft<2;
  movement[1].disabled=track.scrollLeft>max-2;
  scrub.value=Math.round(ratio*1000);
  scrub.style.setProperty('--pos',(ratio*100)+'%');
  scrub.setAttribute('aria-valuetext',Math.round(ratio*100)+' procent');
}
function slideTo(x){
  track.scrollTo({left:Math.max(0,Math.min(maxScroll(),x)),behavior:motion.matches?'instant':'smooth'});
}
function nearestStop(x){
  const regular=Math.round(x/stepSize())*stepSize();
  return Math.abs(x-maxScroll())<Math.abs(x-regular)?maxScroll():regular;
}
function moveSlide(d){
  const x=track.scrollLeft;
  slideTo((d>0?Math.floor((x+3)/stepSize())+1:Math.ceil((x-3)/stepSize())-1)*stepSize());
}
movement.forEach(button=>button.onclick=()=>moveSlide(+button.dataset.move));
track.addEventListener('scroll',updateTrack,{passive:true});
new ResizeObserver(updateTrack).observe(track);
dragRail(track,(x,dx)=>slideTo(nearestStop(x-Math.sign(dx)*Math.min(90,Math.abs(dx)*.8))));
scrub.addEventListener('input',()=>{
  track.classList.add('dragging');
  track.scrollLeft=Number(scrub.value)/1000*maxScroll();
});
function snapScrub(){
  const dest=nearestStop(Number(scrub.value)/1000*maxScroll());
  track.classList.remove('dragging');slideTo(dest);updateTrack();
}
scrub.onchange=snapScrub;
scrub.onpointercancel=snapScrub;
function railKeys(e){
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='Home'||e.key==='End')slideTo(e.key==='Home'?0:maxScroll());
  else moveSlide(e.key==='ArrowRight'?1:-1);
}
[track,scrub].forEach(el=>el.addEventListener('keydown',railKeys));
updateTrack();


const tipRij=one('.tip-rij'),tipBalk=one('.tip-balk'),tipKnoppen=all('[data-tip]');
if(tipRij){
 const kaart=()=>tipRij.children[1].offsetLeft-tipRij.children[0].offsetLeft;
 const einde=()=>Math.max(0,tipRij.scrollWidth-tipRij.clientWidth);
 const bij=()=>{const m=einde(),x=tipRij.scrollLeft;tipKnoppen[0].disabled=x<2;tipKnoppen[1].disabled=x>m-2;tipBalk.value=m?Math.round(x/m*1000):0;tipBalk.setAttribute('aria-valuetext',Math.round(m?x/m*100:0)+' procent')};
 const naar=x=>tipRij.scrollTo({left:Math.max(0,Math.min(einde(),x)),behavior:motion.matches?'instant':'smooth'});
 const stop=x=>{const r=Math.round(x/kaart())*kaart();return Math.abs(x-einde())<Math.abs(x-r)?einde():r};
 const stap=d=>{const x=tipRij.scrollLeft,k=kaart();naar((d>0?Math.floor((x+3)/k)+1:Math.ceil((x-3)/k)-1)*k)};
 tipKnoppen.forEach(b=>b.onclick=()=>stap(+b.dataset.tip));
 tipRij.addEventListener('scroll',bij,{passive:true});
 new ResizeObserver(bij).observe(tipRij);
 dragRail(tipRij,(x,dx)=>naar(stop(x-Math.sign(dx)*Math.min(90,Math.abs(dx)*.8))));
 tipBalk.addEventListener('input',()=>{tipRij.classList.add('dragging');tipRij.scrollLeft=tipBalk.value/1000*einde()});
 const los=()=>{const x=stop(tipBalk.value/1000*einde());tipRij.classList.remove('dragging');naar(x);bij()};
 tipBalk.onchange=los;tipBalk.onpointercancel=los;
 [tipRij,tipBalk].forEach(el=>el.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='Home'||e.key==='End')naar(e.key==='Home'?0:einde());else stap(e.key==='ArrowRight'?1:-1);
 }));
 bij();
}
