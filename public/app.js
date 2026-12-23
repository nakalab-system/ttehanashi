const $=s=>document.querySelector(s), esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={shorts:'M5 3h14v18H5ZM10 8l5 4-5 4Z',home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',find:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',saved:'M5 3h14v18l-7-5-7 5Z',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.2',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',yes:'M5 12l5 5L20 6',no:'M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v.1'};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[n]+'"/></svg>';
for(let n of ['home','shorts','find','saved','info'])$('#'+n).insertAdjacentHTML('afterbegin',icon(n));
$('#place').insertAdjacentHTML('afterbegin',icon('pin'));
function art(a){
const night=a.title.includes('イルミネーション'),market=/出店|マーケット/.test(a.title);
if(!night&&!market)return '';
let seed=a.region==='fukuoka'?37:93,r=()=>((seed=seed*16807%2147483647)/2147483647),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const dot=(x,y,w,c)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+w+'" fill="'+c+'"/>';
let pic=night?`<defs><linearGradient id="sky${a.id}" x2="0" y2="1"><stop stop-color="#101344"/><stop offset=".75" stop-color="#6557ad"/><stop offset="1" stop-color="#ffad87"/></linearGradient></defs>
<rect width="720" height="300" fill="url(#sky${a.id})"/>${many(96,()=>dot(r()*720,r()*170,1,'#fbecff'))}
<circle cx="414" cy="64" r="23" fill="#fff1c3"/><circle cx="414" cy="64" r="34" fill="#fff4d818"/>
${many(35,i=>{let h=32+r()*75;return '<g transform="translate('+i*22+' '+(222-h)+')"><rect width="24" height="110" fill="#282354"/>'+many(9,j=>'<rect x="'+(4+j%3*6)+'" y="'+(6+Math.floor(j/3)*11)+'" width="3" height="6" fill="'+(r()<.5?'#fec583':'#726ec4')+'"/>')+'</g>'})}
<path fill="#111739" d="M0 211H720V300H0Z"/><path fill="#494481" d="M330 211h60l208 89H122Z"/>${many(120,()=>{let y=r()*89;return '<path stroke="'+(r()<.5?'#ffa59566':'#b6c7ff66')+'" stroke-width="2" d="M'+(360+(r()-.5)*(50+4*y))+' '+(211+y)+'h'+(r()*22)+'"/>'})}
${[0,1].map(side=>'<g transform="'+(side?'translate(720 0) scale(-1 1)':'')+'">'+many(6,i=>{let k=[.22,.31,.45,.63,.9,1.38][i];return `<g transform="translate(${360-229*k} ${208+62*k}) scale(${k})"><path d="M0 0v-150M0-65l-62-81M0-85l69-71M-20-92l-48-17M24-110l11-68" stroke="#161338" stroke-width="10"/>${many(220,j=>{let t=r()*6.28,d=Math.sqrt(r()),x=j<28?r()*8-4:Math.cos(t)*d*100,y=j<28?-r()*102:-151+Math.sin(t)*d*71;return dot(x,y,6,'#ffb54b32')+dot(x,y,(1+r()*1.8).toFixed(1),r()<.65?'#fff6bf':'#ffa345')})}<path d="M-40-155h30m-15-15v30M21-116h25m-12-12v24" stroke="#fffcd3" stroke-width="2"/></g>`}).concat('</g>')).join('')}
${[315,387,444].map((x,i)=>`<g transform="translate(${x} ${[246,231,263][i]}) scale(${[.85,.58,1.12][i]})"><path d="M-5 0v-24H6V0" stroke="#121634" stroke-width="6"/><path fill="${['#ff8356','#181736','#191935'][i]}" d="M-14-12l7-35h15l6 35Z"/>${dot(0,-51,8,'#151535')}<path d="M-8-43h17" stroke="#ffd18c" stroke-width="5"/></g>`).join('')}`:
`<rect width="720" height="300" fill="#ffdea1"/><circle cx="544" cy="75" r="52" fill="#fff6ce"/><path fill="#84aea0" d="M0 154Q120 30 250 140T540 144T720 129V300H0Z"/><path fill="#da9657" d="M0 242H720V300H0Z"/>
${[0,1,2].map(i=>`<g transform="translate(${i*255-20} ${i===1?40:80})"><rect x="10" y="58" width="225" height="184" fill="#744338"/><rect x="23" y="65" width="200" height="133" fill="#ffbc75"/>${many(9,j=>'<path fill="'+(j%2?'#fff6dc':['#338c89','#ec5d40','#547295'][i])+'" d="M'+(j*27)+' 0h27l6 70q-17 29-34 0Z"/>')}${many(6,j=>dot(30+j*36,101,6,'#fffbd2'))}${many(8,j=>dot(35+j*25,180,13,j%2?'#ef7640':'#b04c39'))}<rect y="185" width="240" height="60" fill="#ad5c38"/></g>`).join('')}
<path d="M0 0Q360 115 720 0" stroke="#58352b" fill="none" stroke-width="3"/>${many(18,i=>dot(20+40*i,10+57*(1-((i-8.5)/9)**2),6,'#fffdf0'))}`;
return '<figure><svg aria-hidden="true" viewBox="0 0 720 300">'+pic+'</svg><figcaption>イメージ</figcaption></figure>'
}
const params=new URLSearchParams(location.search);
let region=params.get('region')==='fukuoka'?'fukuoka':'saga',mode=params.get('view')==='shorts'?'shorts':'home',filter=0,data,seq=0,timer,flash,active,sound=false,signature='';
const saved=new Set(JSON.parse(localStorage.getItem('saves')||'[]'));
const short=()=>mode==='shorts';
const toast=s=>{clearTimeout(flash);$('output').textContent=s;flash=setTimeout(()=>$('output').textContent='',2000)};
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
 const v=e.target;
 if(!short()||!v.isConnected)continue;
 if(e.intersectionRatio>.57){active=v;v.muted=!sound;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}else v.pause()
 }
},{threshold:[0,.58]});
function media(a){
 if(!a.video)return art(a)+'<div class="preparing">動画を準備中</div>';
 return `<div class="media">${short()?art(a):''}<video ${short()?'loop muted':'controls'} playsinline preload="metadata" src="${esc(a.video)}" aria-label="${esc(a.title)}"></video>${short()?'<button class="sound"></button><button class="toggle" aria-label="再生・一時停止"></button>':'<button class="play" aria-label="音声付きで再生">'+art(a)+'<span>▶　動画を再生</span></button>'}</div>`
}
function actions(a){
 return `<div class="vote">${[['yes','本当っぽい',a.yes],['no','疑わしい',a.total-a.yes]].map(([v,t,n])=>'<button aria-pressed="'+(a.mine===v)+'" data-vote="'+(a.mine===v?'clear':v)+'">'+icon(v)+t+' '+n+'</button>').join('')}<button class="save" aria-label="記事を保存" aria-pressed="${saved.has(a.id)}">${icon('saved')}</button></div>`
}
function meta(a){return `<b class="${a.status==='うわさ'?'':'up'}">${a.status}</b><strong>${esc(a.area)}</strong> · 投稿者${a.authorCount}人・未確認`}
function article(a,i,list){
 return `<article id="${a.id}">${short()?'<div class="episode"><span>● '+(region==='saga'?'佐賀':'福岡')+' のショート</span><b>'+(i+1)+' / '+list.length+'</b></div>':''}${media(a)}<div class="content"><div class="meta">${meta(a)}</div>
 <button class="read">${esc(a.title)}</button><p class="lead">${esc(a.lead)} <button class="more">続きを読む ›</button></p>
 ${actions(a)}</div>${short()?'<small class="swipe">'+(i+1===list.length?'↓ 前の話題へ':'↑ スワイプで次の話題へ')+'</small>':''}</article>`
}
function render(){
 if(!data)return;
 const {items,state}=data;
 for(let area of new Set(items.map(x=>x.area)))if(![...$('#area').options].some(o=>o.value===area))$('#area').add(new Option(area,area));
 const q=$('input').value.trim();
 const list=items.filter(a=>(!$('#area').value||a.area===$('#area').value)&&[true,a.status==='うわさ',a.status==='事実っぽい',!!a.mine][filter]&&(mode!=='saved'||saved.has(a.id))&&(mode!=='find'||(a.area+a.title+a.body+a.lead).includes(q)));
 const key=JSON.stringify([region,short(),items.map(a=>[a.id,a.video,a.title,a.body,a.lead])]);
 const feed=$('#feed');
 if(key!==signature){
  signature=key;observer.disconnect();active=null;
  feed.innerHTML=items.map(article).join('')+'<p class="empty" hidden></p>';
  if(short())feed.querySelectorAll('video').forEach(v=>observer.observe(v));
 }
 const visible=new Set(list.map(a=>a.id));
 for(const a of items){
  const el=document.getElementById(a.id);
  const hidden=!visible.has(a.id);
  if(hidden!==el.hidden){
   if(hidden)el.querySelector('video')?.pause();
   el.hidden=hidden;
  }
  const votes=JSON.stringify([a.mine,a.yes,a.total,a.status,saved.has(a.id)]);
  if(el.dataset.votes!==votes){
   el.querySelector('.vote').outerHTML=actions(a);
   el.querySelector('.meta').innerHTML=meta(a);
   el.dataset.votes=votes;
  }
 }
 const empty=feed.querySelector('.empty');
 empty.hidden=list.length>0;
 if(!list.length)empty.textContent=mode==='saved'?'保存した記事はここに表示されます':'条件に合う話題はまだありません';
 document.querySelectorAll('.sound').forEach(b=>b.textContent=sound?'音声 ON':'音声 OFF');
 $('#refresh').hidden=data.published;$('#refresh').disabled=state.busy;$('#refresh').textContent=state.busy?'記事を準備中…':'Xから話題を更新';
 $('#status').textContent=data.published?'':('X　'+state.x+' ／ 記事生成　'+state.llm+'　'+state.message);
 $('#notice').textContent=data.localOnly?'デモ版 · 投票はこの端末のみ':'';
}
async function request(url='/feed',body){
 const n=++seq;clearTimeout(timer);
 try{
 const r=await fetch(url+'?region='+region,url==='/feed'?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})});
 if(!r.ok)throw Error();const result=await r.json();if(n!==seq)return;
 if(result.localOnly){
 const votes=JSON.parse(localStorage.getItem('localVotes')||'{}');
 if(body){votes[body.id]=body.vote==='clear'?null:body.vote;localStorage.setItem('localVotes',JSON.stringify(votes))}
 for(const a of result.items){a.mine=votes[a.id];a.total=a.mine?1:0;a.yes=a.mine==='yes'?1:0}
 }
 data=result;render();if(body)toast(body.vote==='clear'?'投票を取り消しました':'投票しました')
 }catch{toast('通信できませんでした')}
 if(n===seq)timer=setTimeout(()=>request(),data?.state.busy?2500:30000)
}
$('#feed').insertAdjacentHTML('beforebegin','<input hidden type="search" placeholder="地名やキーワードでさがす" aria-label="話題を検索"><div id="notice"></div>');
$('#pane').innerHTML='<h2>って話。の楽しみ方</h2><p>地元で話題の投稿をAIで記事にしています。ニュースでじっくり読むか、ショートで上下にスワイプ。見出しから元の投稿を確認できます。</p><p>「本当っぽい」「疑わしい」のどちらかに1票。同じボタンで取り消し。5票以上で賛成70%以上なら「事実っぽい」に変わります。どちらも未確認情報です。</p><button id="refresh" hidden></button><p id="status"></p>';
$('#pane').insertAdjacentHTML('afterend','<div id="story" hidden></div>');
function modal(story){$('#story').hidden=!story;$('#pane').hidden=!!story;if(active)active.pause();$('dialog').showModal()}
$('#info').onclick=()=>modal(false);$('#close').onclick=()=>$('dialog').close();$('dialog').onclose=()=>{if(short()&&active)active.play().catch(()=>{})};
$('#refresh').onclick=()=>request('/refresh');
$('#area').onchange=()=>{offsets.clear();render()};$('input').oninput=render;
const tabs=[...document.querySelectorAll('nav button')];
const offsets=new Map();
function selectFilter(i){
 filter=i;
 tabs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',String(i===j))});
 render()
}
tabs.forEach((b,i)=>b.onclick=()=>{
 if(filter===i)return;
 const y=window.scrollY;
 offsets.set(filter,y);
 selectFilter(i);
 const empty=!$('#feed .empty').hidden;
 window.scrollTo(0,empty?0:(offsets.get(i)??y));
});
function layout(){
 document.body.classList.toggle('short',short());document.body.dataset.region=region;
 document.querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.r===region));
 document.querySelectorAll('footer button').forEach(b=>b.classList.toggle('on',b.id===mode));
 $('input').hidden=mode!=='find';if(mode==='find')$('input').focus();
 $('#area').value='';$('h1').textContent=mode==='find'?'話題をさがす':mode==='saved'?'保存済み':(region==='saga'?'佐賀':'福岡')+'の話題';
 history.replaceState(null,'','?region='+region+'&view='+(short()?'shorts':'news'));
 offsets.clear();selectFilter(0);window.scrollTo(0,0)
}
document.querySelectorAll('footer button').forEach(b=>b.onclick=()=>{mode=b.id;layout()});
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{
 if(region===b.dataset.r)return;
 region=b.dataset.r;data=null;signature='';$('#area').length=1;$('#feed').textContent='読み込み中…';layout();request()
});
$('#feed').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const el=b.closest('article'),id=el.id,v=el.querySelector('video');
 if(b.matches('.play')){v.muted=false;v.play().then(()=>b.hidden=true).catch(()=>toast('再生できませんでした'));return}
 if(b.matches('.sound')){sound=!sound;v.muted=!sound;v.play().catch(()=>{});render();return}
 if(b.matches('.toggle')){if(v.paused)v.play();else v.pause();return}
 if(b.matches('.read,.more')){
 const a=data.items.find(a=>a.id===id);
 $('#story').innerHTML='<h2>'+esc(a.title)+'</h2><div class="meta">'+meta(a)+'</div><p>'+esc(a.lead)+'</p><p>'+esc(a.body)+'</p><small>'+new Date(a.created).toLocaleString('ja-JP')+' 掲載 ・ AI生成'+(a.edited?'・編集済み':'')+'</small><div class="links">'+a.sourceIds.map((s,i)=>'<a target="_blank" rel="noopener noreferrer" href="https://x.com/i/status/'+s+'">Xの投稿 '+(i+1)+' ↗</a>').join('')+'</div>';modal(true);return
 }
 if(b.dataset.vote)return request('/vote',{id,vote:b.dataset.vote});
 if(saved.has(id))saved.delete(id);else saved.add(id);localStorage.setItem('saves',JSON.stringify([...saved]));render();toast(saved.has(id)?'記事を保存しました':'保存を解除しました')
};
$('#feed').addEventListener('play',e=>{
 if(e.target.tagName!=='VIDEO')return;
 for(const v of document.querySelectorAll('video'))if(v!==e.target)v.pause();
 if(!short()&&e.target.nextElementSibling)e.target.nextElementSibling.hidden=true;
 else e.target.parentNode.querySelector('.toggle').textContent=''
},true);
$('#feed').addEventListener('pause',e=>{if(short()&&e.target.tagName==='VIDEO')e.target.parentNode.querySelector('.toggle').textContent='▶'},true);
document.addEventListener('keydown',e=>{if(short()&&!$('dialog').open&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();$('#feed').scrollBy({top:$('#feed').clientHeight*(e.key==='ArrowUp'?-1:1),behavior:'smooth'})}});
layout();request();

