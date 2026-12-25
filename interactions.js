const assets={"hero": "assets/hero.jpg", "tax": "assets/tax.jpg", "invoice": "assets/invoice.jpg", "award2": "assets/award2.jpg", "awardh1": "assets/awardh1.jpg", "awardh2": "assets/awardh2.jpg", "comic": "assets/comic.jpg", "led": "assets/led.jpg", "song": "assets/song.jpg", "game2": "assets/game2.jpg", "game1": "assets/game1.svg", "keyring": "assets/keyring.jpg", "stand": "assets/stand.jpg", "badge": "assets/badge.jpg", "audio": "assets/audio.mp3", "video": "assets/video.mp4", "taxprocess": "assets/tax-process.jpg", "taxprocessleft": "assets/tax-process-left.png", "taxprocessright": "assets/tax-process-right.png", "crossbefore": "assets/70202-before.jpg", "crossafter": "assets/70202-after.jpg"},names={"keyring": "八人吊飾組", "stand": "暖陽・壓克力立牌", "badge": "暖陽・徽章"};

// Show the cached thumbnail while decoding the original. A late response
// from a previously closed work must not replace the current one.
const zoom=document.querySelector('#zoom');
if(zoom){
 const picture=zoom.querySelector('img'), close=zoom.querySelector('button');
 let trigger=null, ticket=0;
 const note=document.createElement('span');
 note.setAttribute('role','status');
 note.style.cssText='position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:14px;color:white;background:#25221ee6;padding:4px 12px;white-space:nowrap';
 note.hidden=true;
 zoom.appendChild(note);
 function showMessage(text){note.textContent=text;note.hidden=!text}
 for(const button of document.querySelectorAll('[data-zoom]')){
  button.addEventListener('click',()=>{
   const key=button.dataset.zoom;
   const preview=button.querySelector('img')||document.querySelector('[data-zoom="'+key+'"] img');
   const full=assets[key];
   const id=++ticket;
   trigger=button;
   picture.alt=preview?.alt||button.getAttribute('aria-label')||'展品放大';
   picture.src=preview?.currentSrc||preview?.src||full;
   zoom.setAttribute('aria-modal','true');
   zoom.hidden=false;close.focus({preventScroll:true});
   showMessage('');
   if(picture.src===new URL(full,document.baseURI).href)return;
   const hi=new Image();
   hi.fetchPriority='high';
   const timer=setTimeout(()=>{if(id===ticket)showMessage('正在載入原圖…')},350);
   hi.onload=async()=>{
    try{await hi.decode()}catch{}
    clearTimeout(timer);
    if(id!==ticket)return;
    picture.src=hi.src;
    showMessage('');
   };
   hi.onerror=()=>{
    clearTimeout(timer);
    if(id===ticket)showMessage('原圖暫時無法載入，請稍後再試。');
   };
   hi.src=full;
  });
 }
 function hide(){
  if(zoom.hidden)return;
  ++ticket;zoom.hidden=true;showMessage('');
  picture.removeAttribute('src');trigger?.focus({preventScroll:true});trigger=null;
 }
 zoom.addEventListener('click',hide);
 document.addEventListener('keydown',e=>{
  if(zoom.hidden)return;
  if(e.key==='Escape')hide();
  if(e.key==='Tab'){e.preventDefault();close.focus()}
 });
}
const checkout=document.querySelector('#checkout');
if(checkout){const bag=new Set;const buttons=[...document.querySelectorAll('[data-product]')];const receipt=document.querySelector('#receipt');function sync(){document.querySelector('#bagcount').textContent=bag.size;checkout.disabled=bag.size===0;for(const b of buttons){const active=bag.has(b.dataset.product);b.setAttribute('aria-pressed',String(active));b.textContent=active?'已收藏　－':'加入收藏袋 ＋'}receipt.hidden=true}
for(const b of buttons)b.addEventListener('click',()=>{const k=b.dataset.product;bag.has(k)?bag.delete(k):bag.add(k);sync()});
checkout.addEventListener('click',()=>{if(!bag.size)return;const ul=document.querySelector('#receiptitems'),dl=document.querySelector('#downloads');ul.replaceChildren();dl.replaceChildren();for(const k of bag){const li=document.createElement('li');const item=document.createElement('span');item.textContent=names[k];const zero=document.createElement('span');zero.textContent='NT$0';li.append(item,zero);ul.append(li);const a=document.createElement('a');a.href=assets[k];a.download=names[k]+'＿展覽紀念圖.jpg';a.textContent='下載　'+names[k]+' ↓';a.className='download-button';dl.append(a)}receipt.hidden=false;receipt.focus({preventScroll:true});receipt.scrollIntoView({behavior:'smooth',block:'start'})});}
