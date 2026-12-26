'use strict';
// Entries refer to their source by ID. Switching language also translates past news.
function dispatchText(k,id){
  return tr(k===K.science?LAB[id].title:k===K.local?DISPATCHES[id]:NEWS[Math.floor(id/108)][id%108])
}
function sequelText(i){
  const [,id,j]=state.log[i];
  return tr(ECHOES[id][j])
}
function markJournal(){
  const el=$('#journal'),on=state.read<state.feed.length;
  el.classList.toggle('unread',on);
  if(on&&el.dataset.count!==String(state.feed.length)){
    if(!motion.matches)el.animate([{background:'#1d645a'},{background:'#1220388a'}],{duration:1250});
    el.dataset.count=String(state.feed.length);
  }
  el.setAttribute('aria-label',L('地球の記録','Earth journal')+(on?L('　新着あり',' · New entries'):''));
}
function entryView([y,k,id],fresh=false){
  let tag,title='',body='',tail='',sign=['book','leaf','ai','star','check','again','rocket','lab'][k];
  switch(k){
    case K.paper:case K.local:
      tag=k===K.local?tr(policies[Math.floor(id%10/2)]):L('地球新聞','Earth Daily');
      if(k===K.local)sign=policyIcons[Math.floor(id%10/2)];
      body=dispatchText(k,id);break;
    case K.science:{
      const story=LAB[id];
      tag=L('科学 · ','Science · ')+tr(labTags[story.field]);
      title=tr(story.title);body=tr(story.detail);break
    }
    case K.tech:
      tag=L('新しい技術','Discovery');title=tr(TREE[id-1].name);body=tr(TREE[id-1].desc);break;
    case K.award:
      tag=L('実績を獲得','Achievement');title=tr(ACH[id].name);body=tr(ACH[id].desc);break;
    case K.choice:{
      const [,evt,j,manual]=state.log[id],e=EVENTS[evt],opt=e.choices[j];
      tag=manual===2?L('時間跳躍で選択','Time jump'):manual?L('あなたの選択','Your choice'):L('ミントにおまかせ','Mint’s choice');
      title=tr(opt.label);body=tr(opt.result);
      tail='<details><summary>'+L('このときの質問','Original question')+'</summary><p>'+tr(e.text)+'</p><p>'+tr(opt.outlook)+'<br>'+effectText(opt)+'</p></details>';break
    }
    case K.later:{
      const [start,evt,j]=state.log[id],opt=EVENTS[evt].choices[j];
      tag=L('あの選択のその後','Years later');
      title=L(start+'年「'+tr(opt.label)+'」から'+(y-start)+'年',(y-start)+' years after “'+tr(opt.label)+'” ('+start+')');
      body=sequelText(id);break
    }
    case K.century:{
      const a=state.frames[id-1],b=state.frames[id];
      tag=L('地球の移り変わり','Earth through time');
      title=a.y+' – '+b.y;
      body=centuryText(a,b)[0];
      tail='<button class="revisit" data-century="'+id+'">'+icon('play')+L('地球を見比べる','Compare the planets')+'</button>';break
    }
  }
  return '<article class="entry log k'+k+'"><div class="dateline">'+icon(sign)+'<b>'+y+L('年','')+'</b><span>'+tag+'</span>'+(fresh?'<em>'+L('新着','New')+'</em>':'')+'</div>'+(title?'<h4>'+title+'</h4>':'')+'<p>'+body+'</p>'+tail+'</article>'
}
function showEntries(el,filter='all'){
  const cutoff=state.read,rows=state.feed;
  const periods=Array.from({length:10},(_,i)=>2026+100*i).filter(y=>y<=state.y);
  el.innerHTML='<div class="filters"><select id="kind" aria-label="'+L('種類','Category')+'">'+
    [['all',L('すべての記録','All entries')],['science',L('科学ニュース','Science')],['choice',L('選んだこと','Decisions')],['echo',L('その後','Years later')],['press',L('出来事ニュース','News')],['century',L('100年ごと','Centuries')]].map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+
    '</select><select id="era" aria-label="'+L('年代','Period')+'"><option value="0">'+L('全期間','All years')+'</option>'+
    periods.map(y=>'<option value="'+y+'">'+y+'–'+Math.min(y===2926?3026:y+99,state.y)+'</option>').join('')+
    '</select><button id="order" title="'+L('順番を変える','Reverse order')+'"></button></div><div id="clippings"></div>';
  let ascending=false;
  function refresh(){
    const k=$('#kind').value,from=+$('#era').value;
    const ok={choice:[4],echo:[5],press:[0,1,2,3,7],science:[7],century:[6],all:[0,1,2,3,4,5,6,7]}[k];
    const shown=[];
    rows.forEach((r,i)=>{if(ok.includes(r[1])&&(!from||r[0]>=from&&r[0]<from+(from===2926?101:100)))shown.push(entryView(r,i>=cutoff))});
    if(!ascending)shown.reverse();
    $('#order').textContent=ascending?L('古い順','Oldest'):L('新しい順','Newest');
    $('#clippings').innerHTML=shown.join('')||'<p class="desc">'+L('この記録はこれから増えていきます。','New stories will appear here as time passes.')+'</p>';
    el.scrollTop=0
  }
  $('#kind').value=filter;
  $('#kind').onchange=$('#era').onchange=refresh;
  $('#order').onclick=()=>{ascending=!ascending;refresh()};
  refresh();state.read=state.feed.length;markJournal();save()
}
function centuryText(a,b){
  const ds=b.z.map((n,i)=>Math.round(n)-Math.round(a.z[i]));
  const i=ds.reduce((top,n,j)=>Math.abs(n)>Math.abs(ds[top])?j:top,0);
  const n=ds[i],newTech=b.tech.filter(id=>!a.tech.includes(id));
  const high=L(['新しい街が育ち、暮らす人が増えた。','毎日を楽しく過ごす人が増えた。','暮らしを支える新しい技術が広がった。','森や海で生き物が暮らせる場所が広がった。','暮らしに使える資源にゆとりが生まれた。'],
    ['New communities have room for more people.','More people enjoy their daily lives.','New technology is changing everyday life.','More wildlife can make a home on land and at sea.','More resources are available for daily life.']);
  const low=L(['街に暮らす人が少なくなった。','暮らしにもう少し楽しみがほしい人が増えた。','技術の歩みが少しゆっくりになった。','森や海の生き物のすみかが小さくなった。','使える材料が少なくなった。'],
    ['Fewer people now live in these communities.','More people would like a little more joy in daily life.','The pace of discovery has slowed.','Wildlife has less room to live.','Fewer building materials are available.']);
  const change=n?(n>0?high[i]:low[i]):L('街の明かりが、新しい時代を迎えた。','City lights welcome a new age.');
  let bonus='';
  if(newTech.length){
    const name=tr(TREE[newTech.at(-1)-1].name);
    bonus=L('「'+name+'」など、'+newTech.length+'件の技術が生まれた。',newTech.length===1?'One discovery came to life — '+name+'.':newTech.length+' discoveries, including '+name+'.')
  }else{
    const rows=state.feed.filter(([y,k])=>k===K.later&&y>a.y&&y<=b.y);
    bonus=rows.length?sequelText(rows.at(-1)[2]):L('地球の記録に、新しい一ページが加わった。','A new chapter begins in Earth’s journal.')
  }
  return [change,bonus,nameOf(i)+'　'+stat(a.z[i],i)+' → '+stat(b.z[i],i)]
}
let filmOpen=false,filmReplay=false,filmIndex=0;
function showCentury(i,replay=false){
  const film=$('#film'),a=state.frames[i-1],b=state.frames[i];
  if(!a||!b)return;
  if(drawer.open)drawer.close();
  filmReplay=replay;filmIndex=i;filmOpen=true;
  if(!replay){state.stopAt=i;save()}
  document.body.classList.add('cinema');
  $('#play').inert=true;$('#end').inert=true;
  const [line,detail,delta]=centuryText(a,b);
  film.hidden=false;
  film.innerHTML='<div class="eraCard"><div class="eraTitle">'+icon('star')+L((b.y-a.y)+'年の変化','After '+(b.y-a.y)+' years')+icon('star')+'</div><h2>'+b.y+L('<small>年</small>','')+'</h2><div class="compare" data-view="both"><figure><div></div><figcaption>'+a.y+L('年','')+'</figcaption></figure><figure><div></div><figcaption>'+b.y+L('年','')+'</figcaption></figure></div><div class="timeTabs"><button data-view="before">'+a.y+L('年','')+'</button><button data-view="both">'+L('見比べる','Both')+'</button><button data-view="after">'+b.y+L('年','')+'</button></div><div class="caption"><b>'+delta+'</b><p>'+line+'</p><p>'+detail+'</p></div><button class="minor" id="skipFilm">'+L(replay?'記録に戻る':state.y===3026?'結末へ':'次へ',replay?'Back to journal':state.y===3026?'View ending':'Next')+icon('go')+'</button></div>';
  $$('.compare figure div').forEach((el,j)=>{
    const cv=sky.portrait(j?b:a,0,636,500,393);
    cv.setAttribute('aria-label',String(j?b.y:a.y));el.append(cv)
  });
  $('#skipFilm').onclick=finishCentury;
  const tabs=$$('.timeTabs button');
  function compare(view){
    $('.compare').dataset.view=view;
    tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view))
  }
  tabs.forEach(b=>b.onclick=()=>compare(b.dataset.view));
  compare('both');
  film.scrollTop=0;
  $('.timeTabs button[data-view=both]').focus({preventScroll:true});old=0;
  if(!replay)music.cue(8)
}
function finishCentury(){
  if($('#film').hidden)return;
  $('#film').hidden=true;$('#film').replaceChildren();filmOpen=false;
  $('#play').inert=false;$('#end').inert=false;
  document.body.classList.remove('cinema');
  old=0;lastPaint=-1;
  if(filmReplay){filmReplay=false;journal(0,'century');return}
  state.stopAt=0;save();
  if(state.y===3026){view('end');music.cue(9);return}
  guide();save();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-century]');
  if(b)showCentury(+b.dataset.century,true)
});
