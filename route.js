(() => {const params=new URLSearchParams(location.search),q=params.get('route'),pathName=location.pathname.split('/').pop();
const fromRevision=pathName==='archive-anti.html';
if(fromRevision){
 const counter=document.querySelector('.navinfo>span'),rail=document.querySelector('.progress-track i'),back=document.querySelector('#choice-return a');
 if(counter)counter.textContent='03 / 05';if(rail)rail.style.width='66.7%';
 if(back){back.setAttribute('href','03-revision.html#next-decision');back.textContent='返回改稿展區 ←';}
}
if(!['tax-first','anti-first'].includes(q))return;

// Room numbers are catalogue labels; the narrow header counter follows the actual route.
if(q==='anti-first'&&!fromRevision){
const path=location.pathname.split('/').pop();const first=['02-anti.html','archive-anti.html','expressions.html','character.html','series-70202.html','series-90110.html'].includes(path),second=['01-tax.html','archive-tax.html','compare-70202.html'].includes(path);
if(first||second){const counter=document.querySelector('.navinfo>span');const rail=document.querySelector('.progress-track i');if(counter)counter.textContent=first?'01 / 05':'02 / 05';if(rail)rail.style.width=first?'33.3%':'50%';}
}
const exits=document.querySelectorAll('[data-route-exit]');
for(const a of exits){const room=a.dataset.routeExit;let target,label;
if(q==='anti-first'&&room==='anti'){target='01-tax.html';label='走向另一條路'}
else if(q==='anti-first'&&room==='tax'){target='03-revision.html';label='看見作品背後'}
else if(room==='tax'){target='02-anti.html';label='進入下一個展室'}
else{target='03-revision.html';label='看見作品背後'}
a.setAttribute('href',target);a.textContent=label+' ';const span=document.createElement('span');span.textContent='→';span.setAttribute('aria-hidden','true');a.append(span);}
for(const a of document.querySelectorAll('a[href]')){const h=a.getAttribute('href');if(!h||!/^[-\w]+\.html(?:[?#].*)?$/.test(h)||h==='junction.html'||h==='index.html')continue;const [path,hash]=h.split('#');if(path.includes('?')&&path!=='archive-anti.html?from=revision')continue;a.setAttribute('href',path+(path.includes('?')?'&':'?')+'route='+q+(hash?'#'+hash:''))}
})();