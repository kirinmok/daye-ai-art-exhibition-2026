(() => {
const total=23,media=matchMedia('(max-width:760px)'),book=document.getElementById('book'),left=document.getElementById('left-page'),right=document.getElementById('right-page'),li=document.getElementById('left-image'),ri=document.getElementById('right-image');
const prevs=[document.getElementById('prev'),document.getElementById('prev-bottom')],nexts=[document.getElementById('next'),document.getElementById('next-bottom')],states=[document.getElementById('book-state'),document.getElementById('book-state-bottom')];
const file=n=>'assets/comic/page-'+String(n).padStart(2,'0')+'.webp';
const num=x=>String(x).padStart(2,'0');
let current=1,lastDirection=1;const cached=new Map();
function normalize(n){n=Math.min(total,Math.max(1,Number(n)||1));return (!media.matches&&n>1)?2+2*Math.floor((n-2)/2):n}
function readHash(){const match=location.hash.match(/^#p(\d+)$/);return match?Number(match[1]):1}
function pageInfo(n){const second=!media.matches&&n>1&&n+1<=total;return {second,last:second?n+1:n}}
function prev(n){return media.matches?Math.max(1,n-1):(n<=2?1:n-2)}
function next(n){return media.matches?Math.min(total,n+1):(n===1?2:Math.min(total,n+2))}
function preload(n){if(n<1||n>total||cached.has(n))return;const im=new Image();im.src=file(n);cached.set(n,im)}
function assign(a,img,n){const path=file(n);if(img.getAttribute('src')!==path)img.src=path;a.href=path;img.alt=n===1?'漫畫封面':n===23?'漫畫封底':'漫畫第 '+n+' 頁'}
function display(n,direction,animate=true){const previous=current;current=normalize(n);const info=pageInfo(current);assign(left,li,current);right.hidden=!info.second;if(info.second)assign(right,ri,current+1);book.classList.toggle('is-cover',!info.second);const label=info.second?num(current)+'–'+num(info.last)+' / 23':num(current)+' / 23';states.forEach(e=>e.textContent=label);prevs.forEach(b=>b.disabled=current===1);nexts.forEach(b=>b.disabled=info.last>=total);if(animate&&previous!==current&&!(matchMedia('(prefers-reduced-motion:reduce)').matches)){const leaf=direction<0?left:(info.second?right:left);leaf.classList.remove('leaf-turn');void leaf.offsetWidth;leaf.classList.add('leaf-turn')}for(let i=current-2;i<=info.last+4;i++)preload(i)}
function go(n,dir){const target=normalize(n);if(target===current)return;lastDirection=dir;display(target,dir);history.replaceState(null,'','#p'+target)}
prevs.forEach(b=>b.addEventListener('click',()=>go(prev(current),-1)));
nexts.forEach(b=>b.addEventListener('click',()=>{if(pageInfo(current).last<total)go(next(current),1)}));
window.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&!nexts[0].disabled){e.preventDefault();go(next(current),1)}else if(e.key==='ArrowLeft'&&!prevs[0].disabled){e.preventDefault();go(prev(current),-1)}});
window.addEventListener('hashchange',()=>display(readHash(),lastDirection));
const resize=()=>display(current,lastDirection,false);if(media.addEventListener)media.addEventListener('change',resize);else if(media.addListener)media.addListener(resize);
display(readHash(),1,false);
})();