(() => {
 const box=document.getElementById('revision-final'), vote=document.getElementById('revision-vote'),
 buttons=[...document.querySelectorAll('[data-vote]')], reflect=document.getElementById('revision-reflect');
 if(!box||!vote||!reflect)return;
 box.hidden=true;
 buttons.forEach(b=>b.addEventListener('click',()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   reflect.textContent=b.dataset.vote==='skip'?'再看一次。你比剛才更早發現那枚魚鉤嗎？':'剛才你記下的那個細節，還在嗎？';
   box.hidden=false;
   box.focus({preventScroll:true});
   box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
 document.getElementById('revision-retry').addEventListener('click',()=>{
   const last=buttons.find(x=>x.getAttribute('aria-pressed')==='true');
   box.hidden=true;buttons.forEach(x=>x.removeAttribute('aria-pressed'));
   document.querySelector('.revision-composite').scrollIntoView({block:'start',behavior:'instant'});
   (last?.dataset.vote==='right'?buttons[1]:buttons[0]).focus({preventScroll:true});
 });
})();