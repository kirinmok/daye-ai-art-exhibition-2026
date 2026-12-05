(()=>{
const entries=[...document.querySelectorAll('.history-works:not(.history-video) figure a')].filter(a=>a.querySelector('img'));
if(!entries.length||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
const d=document.createElement('dialog');d.className='history-reader';d.setAttribute('aria-label','歷屆作品大圖');
d.innerHTML='<div class="hr-layout"><button type="button" class="hr-prev" aria-label="上一張">‹</button><img alt=""><button type="button" class="hr-next" aria-label="下一張">›</button><footer><div><span class="hr-caption"></span><span class="hr-count" aria-live="polite"></span></div><div><button type="button" class="hr-hold" hidden>留在這張</button><button type="button" class="hr-close">回展區</button></div></footer></div>';
document.body.append(d);
const q=s=>d.querySelector(s), img=q('img'), prev=q('.hr-prev'), next=q('.hr-next'), hold=q('.hr-hold'), close=q('.hr-close');
let pos=0, origin, timer, touch;
function stop(){clearInterval(timer);timer=undefined;}
function end(){
 if(!d.open||pos!==entries.length-1||hold.hidden||timer!==undefined)return;
 let sec=10;
 hold.textContent='留在這張（'+sec+' 秒）';
 timer=setInterval(()=>{if(document.hidden)return;if(--sec===0){stop();leave();}else hold.textContent='留在這張（'+sec+' 秒）';},1000);
}
function show(i){
 stop();pos=i;
 const a=entries[i],last=i===entries.length-1;
 img.alt=a.querySelector('img').alt;
 q('.hr-caption').textContent=a.closest('figure').querySelector('figcaption')?.textContent||img.alt;
 q('.hr-count').textContent=(i+1)+' / '+entries.length+(last?'・最後一張':'');
 prev.disabled=i===0;
 next.textContent=last?'↩':'›';next.setAttribute('aria-label',last?'看完，回展區':'下一張');
 hold.hidden=!last;hold.textContent='留在這張';
 img.src=a.href;if(img.complete)end();
}
function back(){if(pos>0)show(pos-1);}
function ahead(){if(pos===entries.length-1)leave();else show(pos+1);}
prev.onclick=back;next.onclick=ahead;close.onclick=()=>leave();
hold.onclick=()=>{stop();hold.hidden=true;next.focus({preventScroll:true});};
img.onload=end;img.onerror=end;
entries.forEach((a,i)=>{a.removeAttribute('target');a.setAttribute('aria-label','看大圖：'+a.querySelector('img').alt);a.addEventListener('click',e=>{
 if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();
 origin=a;d.showModal();document.documentElement.classList.add('history-reading');show(i);close.focus({preventScroll:true});
});});
function restore(){stop();img.removeAttribute('src');document.documentElement.classList.remove('history-reading');origin?.focus({preventScroll:true});}
function leave(){d.close();restore();}
d.addEventListener('cancel',e=>{e.preventDefault();leave();});
d.addEventListener('close',()=>{if(!d.open)restore();});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();back();}if(e.key==='ArrowRight'){e.preventDefault();ahead();}});
img.addEventListener('touchstart',e=>{touch=e.changedTouches[0];},{passive:true});
img.addEventListener('touchend',e=>{if(!touch)return;const p=e.changedTouches[0],x=p.clientX-touch.clientX,y=p.clientY-touch.clientY;touch=null;if(Math.abs(x)>45&&Math.abs(y)<Math.abs(x)*.6)(x<0?ahead:back)();},{passive:true});
})();