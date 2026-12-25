(() => {
  'use strict';
  const key = 'before-choice.preview5';
  let memory = [];
  const $ = s => document.querySelector(s);
  const labels = {
    coin:'從一枚硬幣出發。', tablet:'從一顆白色藥錠出發。',
    toSong:'從一枚魚鉤，走到一首歌。',toHook:'從一首歌，走到一枚魚鉤。',
    toMotion:'從十字路口，走進一段動畫。',toRoad:'從動畫，回到十字路口。',
    toHand:'從一張海報，走到一個拒絕的手勢。',toTime:'從一個手勢，走回《把時間還給生活》。',
    comic:'選了漫畫。',image:'選了靜態圖像。',movie:'選了影片。',gif:'選了動態圖像。',audio:'選了歌曲。',game:'選了遊戲。',match:'選了表情配對。',
    left:'你選了文字較少的初稿。', right:'你選了有標語的初稿。',skip:'你直接看了定稿。',
    leftRight:'第一次，你選了文字較少的那張。\n再看一眼，你改選了有標語的那張。',
    rightLeft:'第一次，你選了有標語的那張。\n再看一眼，你改選了文字較少的那張。',
    backLeft:'看過兩張，你又回到最初選的那張。\n那張圖上，文字少一些。',
    backRight:'看過兩張，你又回到最初選的那張。\n那張圖上，有一句標語。',
    s42:'留下《遠離毒品與電子煙》。',s41:'留下《別鬧了》。',s40:'留下《方塊世界反毒圖卡｜沒有重來鍵》。',
    keyring:'帶走一組吊飾的設計圖。',stand:'帶走一座立牌的設計圖。',badge:'帶走一枚徽章的設計圖。'
  };
  const read=()=>{
    if(document.body.hasAttribute('data-sampler'))return memory;
    try{
      const a=JSON.parse(sessionStorage.getItem(key)||'[]');
      return Array.isArray(a)?a.filter(x=>Array.isArray(x)&&Object.hasOwn(labels,x[1])):[];
    }catch{return memory}
  };
  const write=a=>{
    memory=a;
    if(document.body.hasAttribute('data-sampler'))return;
    try{if(a.length)sessionStorage.setItem(key,JSON.stringify(a));else sessionStorage.removeItem(key)}catch{}
  };
  function set(group,...ids){
    const a=read().filter(v=>v[0]!==group);
    ids.forEach(id=>{if(Object.hasOwn(labels,id))a.push([group,id])});
    write(a);
  }
  function clear(){write([])}
  function paint(){
    let box=$('#trace-sheet'); if(!box)return;
    let a=read();
    const list=$('#trace-list');
    list.replaceChildren();
    box.hidden=!a.length;
    const start=a.find(v=>v[0]==='start');
    box.dataset.first=start?start[1]:'';
    const goods=a.filter(x=>x[0]==='bag');
    for(const [g,k] of a){
      const l=document.createElement('li');
      if(g==='bag'&&goods.length>1){
        if(k!==goods[0][1])continue;
        const names={badge:'徽章',stand:'立牌',keyring:'吊飾'};
        l.textContent='帶走'+goods.map(v=>names[v[1]]).join('、')+'的設計圖。';
      }else l.textContent=labels[k];
      list.appendChild(l);
    }
  }
  if($('#entrance'))clear();
  if($('#ending'))paint();
  addEventListener('pageshow',()=>{if($('#entrance'))clear();if($('#ending'))paint()});
  document.addEventListener('click',e=>{
    const a=e.target.closest('button,a');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.disabled||a.getAttribute('aria-disabled')==='true')return;
    if(a.matches('.cover-enter,.return-link,[data-restart]'))clear();
    if(a.matches('#choice-left,#choice-right')){
      clear();set('start',a.id==='choice-left'?'coin':'tablet');
    }
    if(a.matches('[data-pair]')){
      const g='pair'+a.dataset.pair;
      if(!read().some(x=>x[0]===g))set(g,a.dataset.trace);
    }
    if(a.closest('.media-compass')&&a.matches('a')){
      const mode={'comic.html':'comic','#representative-anti':'image','#screening-room':'movie','#moving-image':'gif','#listening-room':'audio','#play-room':'game','expressions.html':'match'}[a.getAttribute('href').split('?')[0]];
      if(mode)set('media',mode);
    }
    if(a.matches('[data-vote]')){
      const v=a.dataset.vote, old=read().find(row=>row[0]==='vote')?.[1];
      // A retry alone is not a choice. Keep only the first and current directions and whether a switch occurred.
      if(v==='skip'){ if(!old)set('vote','skip'); }
      else if(v==='left'||v==='right'){
        if(!old||old==='skip')set('vote',v);
        else if(['left','leftRight','backLeft'].includes(old))
          set('vote',v==='right'?'leftRight':old==='left'?'left':'backLeft');
        else set('vote',v==='left'?'rightLeft':old==='right'?'right':'backRight');
      }
    }
    if(a.matches('#series-reset'))set('series');
    if(a.matches('[data-product]'))set('bag');
    if(a.matches('#checkout'))set('bag',...Array.from(document.querySelectorAll('[data-product][aria-pressed="true"]'),x=>x.dataset.product));
    if(a.matches('[data-open-ending]'))paint();
  },true);
  document.addEventListener('click',e=>{
    if(e.target.closest('#series-next')&&$('#series-choice')?.dataset.stage==='result'){
      const chosen=$('[data-choice-id][data-selected="true"]');
      if(chosen)set('series','s'+chosen.dataset.choiceId);
    }
    if(e.target.closest('#forget-traces')){
      clear();paint();$('#look-again').focus({preventScroll:true});$('#look-again').scrollIntoView({behavior:'instant'});
    }
  });
  const details=$('#afterword-door');
  if(details){
    function openAnchor(){
      if(['#curator-afterword','#afterword-title','#door-answer'].includes(location.hash)){
        details.open=true;
        document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
      }
    }
    addEventListener('hashchange',openAnchor);openAnchor();
  }
})();
