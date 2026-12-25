(() => {
const count=23, engine=document.getElementById('book-engine'),fallback=document.getElementById('fallback'),prev=document.getElementById('prev'),next=document.getElementById('next'),indicator=document.getElementById('page-indicator'),jump=document.getElementById('jump'),full=document.getElementById('full'),rightFull=document.getElementById('full-right'),status=document.getElementById('status');
const pad=n=>String(n).padStart(2,'0');const path=i=>'assets/comic/page-'+pad(i+1)+'.webp';
let flip,ready=false,pending=0,lastState='read';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Keep references to the actual pages, not the temporary clones made during flips.
const leaves=Array.from(engine.querySelectorAll('.paper-page img'));
function requestPage(index,priority){
 const img=leaves[index];
 if(!img)return;
 if(!img.hasAttribute('src')){
  img.fetchPriority=priority;
  img.src=img.dataset.pageSrc;
 }else if(priority==='high')img.fetchPriority='high';
}
function loadAround(cur,last,portrait){
 for(let i=cur;i<=last;i++)requestPage(i,'high');
 const ahead=portrait?1:2;
 for(let d=1;d<=ahead;d++){
  requestPage(last+d,'low');
  requestPage(cur-d,'low');
 }
}
function update(){
 if(!flip||!ready)return;
 const cur=flip.getCurrentPageIndex(),portrait=flip.getOrientation()==='portrait';
 const spread=(!portrait&&cur>0&&cur+1<count);
 const last=spread?cur+1:cur;
 loadAround(cur,last,portrait);
 indicator.textContent=(spread?pad(cur+1)+'–'+pad(last+1):pad(cur+1))+' / '+count;
 prev.disabled=cur===0;next.disabled=last>=count-1;
 jump.value=String(cur);full.href=path(cur);full.textContent=spread?'放大左頁 ↗':'放大原圖 ↗';rightFull.hidden=!spread;if(spread)rightFull.href=path(cur+1);status.textContent='目前 '+indicator.textContent;
}
function go(dir){
 if(!ready||((dir<0&&prev.disabled)||(dir>0&&next.disabled)))return;
 if(lastState!=='read'){pending=dir;return}
 if(reduced){dir>0?flip.turnToNextPage():flip.turnToPrevPage();update();return}
 dir>0?flip.flipNext('bottom'):flip.flipPrev('bottom');
}
try{
 if(!window.St||typeof St.PageFlip!=='function')throw new Error('flip engine not loaded');
 engine.hidden=false;
 flip=new St.PageFlip(engine,{width:500,height:750,size:'stretch',minWidth:230,maxWidth:645,minHeight:345,maxHeight:967,drawShadow:true,maxShadowOpacity:.52,flippingTime:500,usePortrait:true,showCover:true,autoSize:false,mobileScrollSupport:false,showPageCorners:true,clickEventForward:false,useMouseEvents:true});
 flip.on('init',()=>{ready=true;fallback.hidden=true;update()});
 flip.on('flip',()=>{if(!ready)ready=true;fallback.hidden=true;update()});
 flip.on('changeOrientation',()=>{requestAnimationFrame(update)});
 flip.on('changeState',e=>{lastState=e.data;if(e.data==='read'){update();if(pending){const d=pending;pending=0;requestAnimationFrame(()=>go(d))}}});
 flip.loadFromHTML(document.querySelectorAll('.paper-page'));
 prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
 jump.addEventListener('change',()=>{if(ready){pending=0;requestPage(Number(jump.value),"high");flip.turnToPage(Number(jump.value));update()}});
 document.addEventListener('keydown',e=>{if(e.target===jump)return;if(e.key==='ArrowRight'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
 // Init emits once the library has laid out the actual pages. Preserve the static guide if that fails.
 setTimeout(()=>{if(!ready&&engine.querySelector('.stf__item')){ready=true;fallback.hidden=true;update()}else if(!ready){engine.hidden=true;fallback.hidden=false;status.textContent='翻頁引擎尚未初始化，請使用逐頁閱讀索引。'}},1500)
}catch(e){engine.hidden=true;fallback.hidden=false;status.textContent='翻頁引擎無法啟動，仍可使用逐頁閱讀索引。';console.warn(e)}
})();