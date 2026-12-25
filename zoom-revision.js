const zoom=document.querySelector('#zoom');
let magnified=null;
for(const b of document.querySelectorAll('[data-zoom]'))b.addEventListener('click',()=>{
  magnified=b;
  const picture=zoom.querySelector('img');
  picture.src=b.querySelector('img')?.currentSrc||b.querySelector("img").src;
  picture.alt=b.querySelector('img')?.alt||b.getAttribute('aria-label')||'展品放大';
  zoom.setAttribute('aria-modal','true');
  zoom.hidden=false;zoom.querySelector('button').focus();
});
function closeZoom(){
 if(zoom.hidden)return;
 zoom.hidden=true;magnified?.focus({preventScroll:true});magnified=null;
}
zoom.addEventListener('click',closeZoom);
document.addEventListener('keydown',e=>{
 if(zoom.hidden)return;
 if(e.key==='Escape')closeZoom();
 if(e.key==='Tab'){e.preventDefault();zoom.querySelector('button').focus()}
});
