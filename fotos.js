function swipe(el,cb){
  let x=0,y=0;
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) cb(dx>0?-1:1);
  },{passive:true});
}


const galleryPictures=all('[data-enlarge]'),box=one('#photo'),large=one('figure img',box),label=one('figcaption',box);
let current=0;
function reveal(n){
 current=(n+galleryPictures.length)%galleryPictures.length;
 const target=galleryPictures[current],source=one('img',target);
 large.src=source.src;
 large.alt=source.alt;
 label.textContent=(target.dataset.titel?target.dataset.titel+'  ·  ':'')+(current+1)+' van '+galleryPictures.length;
}
galleryPictures.forEach((button,i)=>button.onclick=()=>{reveal(i);box.showModal()});
one('.close',box).onclick=()=>box.close();
box.addEventListener('click',e=>{if(e.target===box)box.close()});
all('[data-move]',box).forEach(b=>b.onclick=()=>reveal(current+Number(b.dataset.move)));
box.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight')reveal(current+1);
 if(e.key==='ArrowLeft')reveal(current-1);
});
swipe(box,d=>reveal(current+d));
