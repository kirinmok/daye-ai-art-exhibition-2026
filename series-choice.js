(() => {
 const table=document.querySelector('#series-choice');
 if(!table)return;
 const cards=[...table.querySelectorAll('[data-choice-id]')];
 const status=document.getElementById('series-choice-status'),next=document.getElementById('series-next'),back=document.getElementById('series-back'),reveal=document.getElementById('series-reveal'),result=document.getElementById('series-choice-result'),reset=document.getElementById('series-reset');
 const controls=table.querySelector('.choice-controls');
 let stage='shortlist', short=new Set(), settled=null;
 function render(){
   table.dataset.stage=stage;
   cards.forEach(c=>{
     const id=c.dataset.choiceId,b=c.querySelector('button');
     c.hidden=stage==='compare'&&!short.has(id);
     b.setAttribute('aria-pressed',String(stage==='shortlist'?short.has(id):settled===id));
     c.dataset.selected=String(stage==='result'&&settled===id);
     b.disabled=stage==='result';
   });
   controls.hidden=stage==='result';
   back.hidden=stage!=='compare';
   next.disabled=stage==='shortlist'?short.size!==2:!settled;
   next.textContent=stage==='shortlist'?'留下這兩張 →':'留下這一張 →';
   status.textContent=stage==='shortlist'?'先留下兩張。你可以反悔。':stage==='compare'?'現在只留一張。你會捨棄哪一張？':'選擇之後，再看一眼。';
   reveal.hidden=stage!=='result';
 }
 cards.forEach(c=>c.querySelector('button').addEventListener('click',()=>{
   const id=c.dataset.choiceId;
   if(stage==='shortlist'){
     if(short.has(id))short.delete(id);
     else if(short.size<2)short.add(id);
     else {status.textContent='先取消一張，再留下另一張。';return;}
   }else if(stage==='compare'){settled=settled===id?null:id;}
   render();
 }));
 next.addEventListener('click',()=>{
   if(stage==='shortlist'&&short.size===2){stage='compare';settled=null;render();cards.find(c=>!c.hidden).querySelector('button').focus({preventScroll:true});}
   else if(stage==='compare'&&settled){
     stage='result';render();
     const title=cards.find(c=>c.dataset.choiceId===settled).querySelector('.candidate-title').textContent;
     result.replaceChildren();
     const strong=document.createElement('strong');strong.textContent='你留下了：'+title;
     const p=document.createElement('p');
     p.textContent=settled==='40'?'你與策展選輯選了同一張：沒有重來鍵。':'策展選輯留下了另一張：沒有重來鍵。這不是標準答案；你看重的是什麼？';
     result.append(strong,p);
     result.setAttribute('tabindex','-1');result.focus({preventScroll:true});
   }
 });
 back.addEventListener('click',()=>{stage='shortlist';settled=null;render();});
 reset.addEventListener('click',()=>{stage='shortlist';short.clear();settled=null;render();table.scrollIntoView({block:'start',behavior:'smooth'});cards[0].querySelector('button').focus({preventScroll:true});});
 render();
})();
