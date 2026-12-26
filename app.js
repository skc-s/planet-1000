'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const ICON={
 lab:'M9 3h6m-5 0v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3M7 14h10M10 17h.1M14 18h.1',
 settings:'M10 2h4l.7 2.8 2.1 1.3 2.8-.8 2 3.4-2.1 2v2.6l2.1 2-2 3.4-2.8-.8-2.1 1.3L14 22h-4l-.7-2.8-2.1-1.3-2.8.8-2-3.4 2.1-2v-2.6l-2.1-2 2-3.4 2.8.8 2.1-1.3z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 off:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',on:'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8 M18 5q7 7 0 14',
 close:'M5 5l14 14M19 5 5 19',go:'M6 5l7 7-7 7M13 5l7 7-7 7',play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14',
 ai:'M7 5h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2V7q0-2 2-2M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 leaf:'M19 3q-1 2-9 3C0 8 3 20 11 20Q22 20 19 3ZM3 22Q7 14 14 11',
 rocket:'M8 13Q11 4 21 3q-1 10-10 13z M10 9Q6 8 3 13l5 1m7 0q1 4-4 7l-1-5M6 17l-3 4 4-2M16 8l-1 1',
 health:'M12 21C-7 9 7-1 12 7 17-1 31 9 12 21ZM9 12h6m-3-3v6',
 music:'M9 18V6l11-3v12M9 9l11-3M9 18a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M20 15a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0',
 people:'M9 12a4 4 0 1 0-.01 0M2 21q0-6 7-6t7 6M16 5q5 3 0 6m2 4q4 1 4 6',
 happy:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 5 8 0M9 9v1m6-1v1',
 gem:'M7 4h10l5 6-10 11L2 10zM2 10h20M12 21 8 10l4-6 4 6z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 tree:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4m-7 4v-4h14v4',
 star:'M12 2l3 7 7 .4-5.5 5 1.7 7-6.2-4-6.2 4 1.7-7-5.5-5L9 9z',
 check:'M4 13l5 5L20 6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3',
 store:'M3 8h18l1 4q-2 4-5 1-3 3-5 0-3 3-5 0-3 3-5-1zM3 8l2-5h14l2 5M4 14v7h16v-7m-10 7v-5h4v5',
 save:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',again:'M3 11a9 9 0 1 1 1 6M3 4v7h7'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='pause'?4:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+ICON[k]+'"/></svg>';
function slime(id){
  return `<svg class="slime" aria-hidden="true" viewBox="0 0 104 86">
  <defs><radialGradient id="j${id}" cx=".38" cy=".22" r=".83"><stop stop-color="#e6fff6"/><stop offset=".36" stop-color="#8affe3"/><stop offset=".79" stop-color="#42dfbc"/><stop offset="1" stop-color="#0e9fad"/></radialGradient></defs>
  <g transform="rotate(-7 51 49)"><path d="M7 58C8 33 25 10 52 10S96 32 97 58Q100 80 53 80Q5 80 7 58" fill="url(#j${id})" stroke="#ceffef" stroke-width="2.2"/>
  <path d="M12 58Q52 78 92 55Q93 76 53 76Q14 76 12 58" fill="#56fbd4" opacity=".62"/>
  <ellipse cx="31" cy="26" rx="11" ry="5" transform="rotate(-32 31 26)" fill="white" opacity=".9"/>
  <ellipse cx="72" cy="20" rx="4" ry="2.3" transform="rotate(31 72 20)" fill="#fff"/>
  <g fill="#083c50"><ellipse cx="38" cy="46" rx="3.9" ry="6.8"/><ellipse cx="69" cy="46" rx="3.9" ry="6.8"/>
  <path d="M48 52Q54 54 60 52Q54 65 48 52" stroke="#0a4956" stroke-linejoin="round" stroke-width="2"/></g>
  <g fill="#fff"><circle cx="39" cy="43" r="1.4"/><circle cx="70" cy="43" r="1.4"/></g>
  <g fill="#ff9fa7" opacity=".85"><ellipse cx="27" cy="53" rx="7" ry="3.6"/><ellipse cx="80" cy="53" rx="7" ry="3.6"/></g></g>
  <path fill="#aaffef" d="M91 2Q92 10 99 11Q92 12 91 20Q90 12 83 11Q90 10 91 2M14 14Q15 19 19 20Q15 21 14 26Q13 21 9 20Q13 19 14 14"/></svg>`;
}
const resources=[['人口','Population'],['幸福度','Happiness'],['技術レベル','Tech level'],['自然度','Nature'],['資源','Resources']];
const policies=[['AI・技術','AI & tech'],['自然保護','Nature'],['宇宙開発','Space'],['暮らし・医療','Life & health'],['文化・娯楽','Arts & leisure']];
const categories=[['技術','Technology'],['自然・災害','Our planet'],['宇宙','Space'],['暮らし・医療','Life & health'],['文化','Culture'],['社会・経済','Society']];
const colors=['#6dc7ff','#ffc975','#b399ff','#66efb4','#ff92b7'], policyColors=[colors[0],colors[3],colors[2],colors[4],colors[1]];
const slot=location.protocol.startsWith('http')?new URL('.',location.href).pathname:'preview';
const key='planet.1000.v1:'+slot,prefs='planet.options.v1:'+slot,motion=matchMedia('(prefers-reduced-motion: reduce)');
let lang=0,quality=1,mode='home',speed=1,paused=false,state=game(1),saved=null,storageOK=true;
let simClock=0,elapsed=0,old=0,lastPaint=-1,newsIndex=-1,notice='',noticeUntil=0,openTab=0;
const L=(ja,en)=>lang?en:ja,tr=a=>a[lang],nameOf=i=>tr(resources[i]), drawer=$('#drawer');
let sky,volume=true;
function unlockAudio(e){
  if(!volume||e.target.closest?.('#sound'))return;
  music.enable(true);
}
document.addEventListener('click',unlockAudio,true);
document.addEventListener('keydown',unlockAudio,true);
function tool(id,k,label){
  let b=$(id);b.title=label;b.setAttribute('aria-label',label);b.innerHTML=icon(k)
}
function labelsAndIcons(){
  document.documentElement.lang=L('ja','en');
  document.title=L('惑星1000年シミュレーター','Planet • 1,000 Year Simulator');
  $('#brand span').textContent=L('星屑AIラボ','Stardust AI Lab');
  tool('#settings','settings',L('設定','Settings'));tool('#close','close',L('閉じる','Close'));
  tool('#journal','book',L('記録と実績','Journal & achievements'));
  tool('#sound',volume?'on':'off',volume?L('音を消す','Mute'):L('音を出す','Enable sound'));
  $('#sound').setAttribute('aria-pressed',volume);
  $('h1').innerHTML=L('惑星<strong>1000</strong>年','Planet <strong>1000</strong>');
  $('#subtitle').textContent=L('シミュレーター','YEAR SIMULATOR');
  $('#start').innerHTML=slime(1)+L('1000年をはじめる','Begin 1,000 years')+icon('go');
  $('#note').textContent=L('未来の数値はフィクションのシミュレーションです。','All projections in this simulation are fictional.');
  $('#continue').hidden=!saved;
  if(saved)$('#resume').textContent=saved.y===3026&&!saved.stopAt?L('前回の結末を見る','View last ending'):L(saved.y+'年から再開','Resume in '+saved.y);
  if(mode==='play'){buildPanel();showValues();clock();newsIndex=-1;guide();decision()}
  if(mode==='end')ending();
  markJournal()
}
const integer=x=>Number.isInteger(x)&&x>=0;
function valid(s){
  try{
    const vector=(v,limit)=>Array.isArray(v)&&v.length===5&&v.every((n,i)=>Number.isFinite(n)&&n>=0&&n<=limit[i]);
    const ids=(a,n,start=0)=>Array.isArray(a)&&a.length<=n&&new Set(a).size===a.length&&a.every(i=>integer(i)&&i>=start&&i<n+start);
    const rec=s.rec;
    const validFeed=()=>Number.isInteger(s.issueY)&&integer(s.issue)&&integer(s.storySeed)&&integer(s.read)&&Number.isFinite(s.rest)&&s.rest>=0&&s.rest<=5.2
    &&Array.isArray(s.frames)&&s.frames.length>0&&s.frames.length<=11&&s.frames.every(f=>integer(f.y)&&vector(f.p,[100,100,100,100,100])&&vector(f.z,limits)&&ids(f.tech,TREE.length,1)&&ids(f.rec.awards,ACH.length)&&(f.ending===-1||integer(f.ending)&&f.ending<50))
    &&Array.isArray(s.future)&&s.future.length<=34&&s.future.every(r=>r.length===2&&r.every(integer)&&r[1]<s.log.length)
    &&Array.isArray(s.feed)&&s.feed.length<800&&s.feed.every(r=>r.length===3&&r.every(integer)&&r[0]<=s.y&&r[1]<=7&&r[2]<[1080,100,101,100,s.log.length,s.log.length,s.frames.length,300][r[1]]&&(![2,6].includes(r[1])||r[2]>0));
    return (s.v===1||(s.v===3||s.v===4&&integer(s.stopAt)&&s.stopAt<s.frames.length&&(!s.stopAt||s.frames[s.stopAt].y===s.y))&&validFeed())&&integer(s.y)&&s.y>=2026&&s.y<=3026&&integer(s.seed)&&integer(s.next)&&integer(s.d)&&integer(s.m)
    &&vector(s.p,[100,100,100,100,100])&&vector(s.mean,[100,100,100,100,100])&&vector(s.z,limits)
    &&ids(s.tech,TREE.length,1)&&ids(rec.ends,ENDS.length)&&ids(rec.awards,ACH.length)&&ids(rec.seen,EVENTS.length)&&integer(rec.f)
    &&Array.isArray(s.history)&&s.history.length===1+Math.floor((s.y-2026)/10)&&s.history.every(row=>vector(row,limits))
    &&Array.isArray(s.log)&&s.log.length<=34&&s.log.every(row=>Array.isArray(row)&&row.length===4&&row.every(integer)&&row[0]>=2026&&row[0]<=s.y&&!!EVENTS[row[1]]?.choices[row[2]])
    &&(s.pending===-1||integer(s.pending)&&!!EVENTS[s.pending])&&(s.y===3026?integer(s.ending)&&!!ENDS[s.ending]&&s.pending===-1:s.ending===-1)
  }catch{return false}
}
function save(){
  if(mode!=='home')saved=state;
  try{
    localStorage.setItem(prefs,JSON.stringify({lang,quality,volume}));
    if(mode!=='home'){saved=state;localStorage.setItem(key,JSON.stringify(state))}
  }catch{storageOK=false}
}
function restore(){
  try{
    const opts=JSON.parse(localStorage.getItem(prefs)||'{}'),s=JSON.parse(localStorage.getItem(key)||'null');
    lang=opts.lang===1?1:0;volume=opts.volume!==false;
    if([0,1,2].includes(opts.quality))quality=opts.quality;
    if(valid(s))saved=upgrade(s);
  }catch{storageOK=false}
}
function view(next){
  if(next!=='play'){document.body.classList.remove('waiting');sceneId=-1}
  if(next==='play')$('#result').replaceChildren();
  mode=next;
  $('#intro').hidden=mode!=='home';$('#play').hidden=mode!=='play';$('#end').hidden=mode!=='end';
  $('#sound').hidden=false;$('#journal').hidden=mode==='home';$('#calendar').hidden=mode!=='play';
  $('#app').classList.toggle('running',mode==='play');
  labelsAndIcons();lastPaint=-1;drawNow();
}
function start(resume=false){
  state=resume?saved:game(Math.floor(Math.random()*4294967296),saved?.rec);
  speed=1;paused=false;elapsed=0;active=1;collapsed=false;sceneId=-1;lastYear=-1;old=0;notice='';noticeUntil=0;
  view(state.y===3026&&!state.stopAt?'end':'play');music.update(state);if(!resume)music.cue(5);save();
  if(resume&&state.stopAt)showCentury(state.stopAt);else if(!resume)beginLesson()
}
function stat(x,i){
  return i===0?L(Math.round(x)+'億',(x/10).toFixed(1)+'B'):Math.round(x)
}
const policyNames=[['AI','AI'],['自然','Nature'],['宇宙','Space'],['暮らし','Health'],['文化','Arts']];
const guidance=[
  [['技術の進歩がゆっくり','Slower discoveries'],['新しい技術が育つ','Faster discoveries']],
  [['緑が減る','Fewer forests'],['森が広がる','More forests']],
  [['地球の自然を守る','Less land used'],['宇宙の街が増える','More orbital cities']],
  [['資源を節約する','Save supplies'],['元気に暮らせる','Healthier lives']],
  [['資源を節約する','Save supplies'],['楽しみが増える','More ways to play']]
];
const explanations=[
  ['地球と、そのまわりの街で暮らす人の数だよ。暮らしや医療に力を入れると、たくさんの人が暮らせるよ。','How many people live on Earth and nearby. Better homes and health care help support more people.'],
  ['みんなが毎日をどれくらい楽しく過ごせているかだよ。医療や、音楽・遊びを増やすと上がりやすいよ。','How much people enjoy daily life. Better care, music and play can help raise happiness.'],
  ['新しい道具を作ったり、難しい問題を解いたりする力だよ。AIや宇宙開発に力を入れると伸びるよ。','How well people can build new tools and solve problems. AI research and space projects can help.'],
  ['森や海に、生き物が暮らせる場所がどれだけ残っているかだよ。自然保護に力を入れると増えるよ。','How much healthy habitat remains on land and in the sea. Protecting nature gives wildlife more room.'],
  ['ものづくりや暮らしに使える材料のゆとりだよ。全部に力を入れると、材料をたくさん使うよ。','How much material is available for building and daily life. Focusing on everything at once uses more supplies.']
];
const mainEffects=[[2],[3,4],[2,3],[0,1],[1]],statIcons=['people','happy','ai','leaf','gem'],policyIcons=['ai','leaf','rocket','health','music'];
const question=$('#decision'),lesson=$('#lesson');
let active=1,lessonPage=0,practiceState=null,glowTimer,infoMode='news';
function priority(value){
  return L(['今はお休み','少しだけ','ほどほど','力を入れている','かなり力を入れている'],
    ['On hold','Low priority','Balanced','High priority','Top priority'])[value===0?0:value<35?1:value<=60?2:value<85?3:4];
}
function hints(i){
  return '<div class="sides"><span>← '+tr(guidance[i][0])+'</span><span>'+tr(guidance[i][1])+' →</span></div>'
}
function buildPanel(){
  $('#stats').setAttribute('aria-label',L('タップで数値の意味を見る','Tap a number to learn what it means'));
  $('#stats').innerHTML=resources.map((v,i)=>'<button style="--color:'+colors[i]+'">'+icon(statIcons[i])+'<strong></strong></button>').join('');
  $$('#stats button').forEach((b,i)=>b.onclick=()=>statInfo(i));
  $('#policyTabs').innerHTML=policies.map((v,i)=>'<button style="--color:'+policyColors[i]+'" aria-label="'+tr(v)+'" aria-controls="field'+i+'">'+icon(policyIcons[i])+'<span>'+tr(policyNames[i])+'</span></button>').join('');
  $$('#policyTabs button').forEach((b,i)=>b.onclick=()=>selectPolicy(i));
  $('#policies').innerHTML=policies.map((v,i)=>'<div class="policy" id="field'+i+'" style="--color:'+policyColors[i]+'"><label for="slider'+i+'"><b>'+tr(v)+'</b><span></span></label><input type="range" id="slider'+i+'" min="0" max="100" value="'+state.p[i]+'" aria-label="'+tr(v)+'">'+hints(i)+'</div>').join('');
  $$('.policy input').forEach((r,i)=>{
    r.setAttribute('aria-description',L('左で','Left for ')+tr(guidance[i][0])+L('。右で',', right for ')+tr(guidance[i][1]));
    let moving=false;
    paintPolicy(r);
    r.oninput=()=>{
      if(lesson.open||drawer.open||filmOpen)return;
      const p=state.p.slice();p[i]=+r.value;
      change(state,p,!moving);moving=true;paintPolicy(r);showValues();lastPaint=-1;
      glowStats(mainEffects[i]);blink(i);markJournal();
    };
    r.onchange=()=>{moving=false;music.cue(i);save()}
  });
  selectPolicy(active);
  $('#paper b').textContent=L('地球新聞','Earth Daily');
  $('#message .avatar').innerHTML=slime(2)
}
function paintPolicy(r){
  r.style.setProperty('--pc',r.value+'%');
  r.setAttribute('aria-valuetext',priority(+r.value));
  r.parentElement.querySelector('label span').textContent=priority(+r.value)
}
function selectPolicy(i){
  active=i;
  $$('#policyTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $$('.policy').forEach((row,j)=>row.hidden=i!==j);
}
function glowStats(ids){
  clearTimeout(glowTimer);
  $$('#stats button').forEach((b,i)=>b.classList.toggle('lit',ids.includes(i)));
  glowTimer=setTimeout(()=>$$('#stats button').forEach(b=>b.classList.remove('lit')),1550);
}
function statInfo(i){
  $('#drawerTitle').textContent=nameOf(i);
  $('nav').innerHTML='';
  $('#content').innerHTML='<div class="explain" style="--color:'+colors[i]+'"><strong>'+icon(statIcons[i])+stat(state.z[i],i)+'</strong><p>'+tr(explanations[i])+'</p><p class="desc">'+(i===0?L('単位は億人だよ。','B stands for billion people.'):L('数字は100に近いほど高いよ。','The closer to 100, the higher the score.'))+'</p></div>';
  drawer.showModal();
}
function showValues(){
  $('#calendar strong').innerHTML=state.y+'<small>'+L('年',' AD')+'</small>';
  $('#timeline i').style.width=(state.y-2026)/10+'%';
  $$('#stats strong').forEach((el,i)=>{
    const val=stat(state.z[i],i);el.textContent=val;
    el.parentElement.setAttribute('aria-label',nameOf(i)+' '+val+' '+L('説明を見る','Learn more'));
    el.parentElement.title=nameOf(i)
  })
}
function clock(){
  const text=paused?L('再生','Play'):L('一時停止','Pause');
  $('#pause').innerHTML=icon(paused?'play':'pause')+text;
  $('#pause').setAttribute('aria-label',text);
  $('#jump').innerHTML=icon('rocket')+L('3026年へ跳ぶ','Jump to 3026');
  $('#speeds span').textContent=L('速さ','Speed');
  $$('#speeds button').forEach((b,i)=>{
    b.textContent=2**i+L('倍','×');
    b.setAttribute('aria-label',L('速さ '+2**i+'倍','Speed '+2**i+'×'));
    b.setAttribute('aria-pressed',speed===2**i);
  });
  $('#app').classList.toggle('still',paused);
  $('#calendar').dataset.wait=L('回答待ち','On hold');
}
let collapsed=false,sceneId=-1;
function blink(i){
  if(!motion.matches){sky.flash(i,simClock);}
  music.update(state);lastPaint=-1;
}
const broad=matchMedia('(min-width:810px) and (min-aspect-ratio:1/1)');
broad.addEventListener?.('change',()=>{newsIndex=-1;if(mode==='play')guide()});
function news(){
  if(state.pending!==-1||lesson.open)return;
  const count=state.feed.length;
  if(newsIndex===count)return;
  newsIndex=count;
  const row=state.feed.findLast(r=>r[1]<=K.local||!broad.matches&&r[1]===K.science);
  $('#paper b').textContent=row?.[1]===K.science?L('科学','Science'):L('地球新聞','Earth Daily');
  const headline=row?dispatchText(row[1],row[2]):L('地球の記録が始まりました。空に光る星を見上げてみよう。','Your journal begins today. Look up at the stars.');
  const strip=$('#strip span'),text=headline+'　　 ✧　　 ';
  strip.textContent=motion.matches?headline:text+text+text+text;
  $('#paper').setAttribute('aria-label',L('地球の記録を読む','Read Earth’s journal'));
  for(const a of strip.getAnimations())a.currentTime=0;
}
function guide(){
  markJournal();
  const talking=!!notice&&simClock<noticeUntil;
  const pending=state.pending!==-1;
  const research=state.feed.findLast(r=>r[1]===K.science),tile=$('#bulletin');
  tile.hidden=pending;
  if(!pending){
    const article=research&&LAB[research[2]];
    tile.innerHTML=article?'<span>'+icon('lab')+L('科学ニュース','Science')+'　'+research[0]+L('年','')+' · '+tr(labTags[article.field])+'</span><b>'+tr(article.title)+'</b><p>'+tr(article.detail)+'</p>':
     '<span>'+icon('book')+L('地球の記録','Earth journal')+'</span><b>'+L('ここから、千年の旅へ','A thousand years ahead')+'</b><p>'+L('未来の発明や発見は、ここから読めるよ。','Look here for discoveries as they happen.')+'</p>'
  }
  $('#paper').hidden=talking||pending;
  $('#message').hidden=!talking||pending;
  $('#message').classList.toggle('sequel',infoMode==='echo');
  if(talking&&$('#message [role=status]').textContent!==notice)$('#message [role=status]').textContent=notice;
  if(!talking&&!pending)news();
}
function say(msg,seconds=5,kind='history'){
  notice=msg;noticeUntil=simClock+seconds;infoMode=kind;guide()
}
function effectText(c){
  return c.delta.map((n,j)=>n?nameOf(j)+(n>0?' +':' ')+(j===0?L(n+'億',n*100+'M'):n):'').filter(Boolean).join('　')
}
let sheetSlide;
function fold(focus=false){
  const pending=state.pending!==-1,open=pending&&!collapsed,bar=$('#folded');
  bar.hidden=!pending;
  if(pending){
    bar.setAttribute('aria-expanded',open);
    bar.setAttribute('aria-controls','decision');
    bar.innerHTML=slime(13)+'<span>'+(open?L('答えるまで年は進みません','Years wait for your answer'):L('出来事が1件あります','One decision waiting'))+'</span><b>'+ (open?L('たたむ','Hide'):L('開く','Open'))+icon('go')+'</b>'
  }
  document.body.classList.toggle('waiting',pending);
  const wasOpen=!question.hidden&&!question.inert;
  const hide=()=>{question.hidden=true;if(state.pending===-1)question.replaceChildren()};
  if(wasOpen!==open){
    sheetSlide?.cancel();
    question.inert=!open;
    if(open)question.hidden=false;
    if(motion.matches){if(!open)hide()}
    else{
      const poses=[{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'translateY(0)'}];
      sheetSlide=question.animate(open?poses:poses.reverse(),{duration:open?310:220,easing:'cubic-bezier(.22,.76,.3,1)'});
      if(!open)sheetSlide.onfinish=()=>{if(question.inert)hide()}
    }
  }else if(!open&&question.hidden&&!pending)hide();
  if(focus)$(collapsed?'#folded':'#fold').focus({preventScroll:true});
  if(open)fitQuestion();lastPaint=-1
}
function fitQuestion(){
  lastPaint=-1;
  const area=$('#questionBody');
  if(!area||question.hidden)return;
  const score=()=>area.scrollHeight-area.clientHeight;
  question.classList.remove('tight','paired','scrollable');
  if(score()>1)question.classList.add('tight');
  let gap=score(),height=area.scrollHeight;
  if((gap>1||question.classList.contains('tight'))&&area.clientWidth>=316&&$('#answers').children.length===2){
    question.classList.add('paired');
    if(area.scrollHeight>=height)question.classList.remove('paired')
  }
  question.classList.toggle('scrollable',score()>1);
  function edge(){question.classList.toggle('bottom',score()-area.scrollTop<2)}
  area.onscroll=edge;edge()
}
window.addEventListener('resize',()=>requestAnimationFrame(fitQuestion));
function decision(){
  const id=state.pending;
  if(id!==sceneId)collapsed=false;
  sceneId=id;
  if(id===-1){fold();guide();return}
  const e=EVENTS[id],practice=!state.log.length&&id===100;
  question.classList.toggle('triple',e.choices.length===3);
  $('#folded').onclick=()=>{collapsed=!collapsed;fold(true)};
  question.innerHTML='<div class="questionTop">'+slime(3)+'<b>'+(practice?L('練習','Practice'):tr(categories[e.cat]))+'</b><span>'+L('時間制限なし','No time limit')+'</span><button id="fold" aria-controls="answers">'+L('たたむ','Hide')+'<svg aria-hidden="true" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" fill="none" d="M4 8l8 8 8-8"/></svg></button></div>'+
    '<div id="questionBody"><p id="story"><b>'+L('起きたこと','What happened')+'</b> '+tr(e.text)+'</p>'+
    '<h3 id="question">'+L('どうする？','What will you do?')+'</h3><div id="answers">'+
    e.choices.map(c=>'<button class="choice"><strong>'+tr(c.label)+'</strong><span>'+tr(c.outlook)+'</span><small>'+effectText(c)+'</small>'+icon('go')+'</button>').join('')+'</div></div>'+
    '<div class="questionFoot"><span>'+L('回答まで年は停止中','Time stops until you choose')+'</span><button id="delegate">'+icon('star')+L('おまかせで選ぶ','Let Mint choose')+'</button></div>';
  question.setAttribute('aria-label',L('出来事','Question'));
  $('#delegate').setAttribute('aria-label',L('おまかせで選ぶ','Let Mint choose'));
  $('#delegate').innerHTML=icon('star')+L('おまかせ','Ask Mint');
  $('.questionTop').insertBefore($('#delegate'),$('#fold'));
  $('.questionFoot').remove();
  $('.questionTop b').className=practice?'isPractice':'';
  $('#question').textContent+=L('　'+e.choices.length+'つから選べるよ','　Pick one of '+e.choices.length);
  question.dataset.down=L('↓ 下にも選択肢があります','↓ Scroll for more choices');
  $('#fold').onclick=()=>{collapsed=true;fold(true)};
  $$('.choice').forEach((b,i)=>b.onclick=()=>choose(i,true));
  $('#delegate').onclick=()=>choose(suggestion(state),false);
  fold();guide();$('#questionBody').scrollTop=0;
}
function choose(i,manual){
  if(state.pending===-1||question.hidden||drawer.open||lesson.open)return;
  const opt=EVENTS[state.pending].choices[i];
  commitEvent(state,i,manual);elapsed=0;decision();showValues();
  save();blink(5);music.cue(7);
  say(tr(opt.result),4.6);
  glowStats(opt.delta.map((v,j)=>v?j:-1));
}
function beginLesson(){
  if(drawer.open)drawer.close();
  lessonPage=1;
  practiceState={...state,p:state.p.slice(),z:state.z.slice()};
  document.body.classList.add('teaching');
  renderLesson();
}
function renderLesson(){
  const n=lessonPage;
  const titles=L(['地球の未来を育てよう','何に力を入れる？','答えはゆっくり選べるよ'],
    ['Shape Earth’s future','What matters to you?','Take your time']);
  const lines=L([
    'ぼくはミント。2026年から3026年まで、一緒に地球を育てよう！ 数字を押すと、意味がわかるよ。',
    'つまみを右に動かすほど、その分野に力を入れるよ。練習で地球の緑を変えてみよう。',
    '質問中は年だけが止まるよ。つまみは動かせるし、質問はたたんでも大丈夫。答えたあとの物語は本のマークから読めるよ。'
  ],[
    'I’m Mint. Let’s look after Earth together for 1,000 years, from 2026 to 3026. Tap any of the five numbers to see what it means.',
    'Pick a topic. Slide right to give it more attention. Try changing the forests on Earth.',
    'There’s no time limit. You can fold the question and change your sliders. Open the book to see how your choices turn out.'
  ]);
  lesson.innerHTML='<div class="lessonTop">'+slime(4)+'<div><b>'+L('ミントの案内','Mint’s guide')+'　'+n+' / 3</b><h2 id="lessonTitle" tabindex="-1">'+titles[n-1]+'</h2></div></div><p id="lessonInfo">'+lines[n-1]+'</p>'+
    (n===2?'<div class="sample" style="--color:#66efb4"><label for="tryNature"><b>'+tr(policies[1])+'</b><span></span></label><input id="tryNature" type="range" min="0" max="100" value="'+practiceState.p[1]+'">'+hints(1)+'</div>':'')+
    '<div class="actions"><button id="skip">'+L('スキップ','Skip')+'</button><button id="nextLesson" class="primary">'+(n===3?L('わかった','Got it'):L('次へ','Next'))+icon('go')+'</button></div>';
  if(n===2){
    const r=$('#tryNature');paintPolicy(r);
    r.oninput=()=>{practiceState.p[1]=+r.value;paintPolicy(r);lastPaint=-1}
  }
  $('#skip').onclick=finishLesson;
  $('#nextLesson').onclick=()=>{if(n===3)finishLesson();else{lessonPage++;renderLesson()}};
  if(!lesson.open)lesson.showModal();
  $('#lessonTitle').focus({preventScroll:true});lesson.scrollTop=0;lastPaint=-1;
}
function finishLesson(){
  lesson.close();lessonPage=0;practiceState=null;
  document.body.classList.remove('teaching');
  old=0;lastPaint=-1;
  if(mode==='play'){guide();save()}
}
lesson.oncancel=e=>{e.preventDefault();finishLesson()};
function drawNow(force=false){
  if(!sky)return;
  let box=$(flight?'#flightPlanet':mode==='home'?'#homeView':mode==='play'?'#playView':'#endView').getBoundingClientRect();
  if(box.width<1||box.height<1)return;
  const t=motion.matches?0:simClock;
  if(lesson.open){
    const rect=lesson.getBoundingClientRect(),height=Math.max(0,rect.top-105);
    box={width:Math.min(innerWidth*.7,height),height,x:innerWidth/2-Math.min(innerWidth*.7,height)/2,y:82}
  }
  sky.draw(lesson.open&&lessonPage===2?practiceState:state,mode,box,t,quality,1,force);
}

function progress(dt){
  if(mode!=='play'||paused||flight||$('#launchCheck').open||state.pending!==-1||lesson.open||drawer.open||filmOpen||document.hidden)return;
  // Count only seconds during which the controls can actually be used, independent of the speed multiplier.
  const rate=speed*(state.y<2038?1.95:4.1);
  let years=rate*dt;
  if(state.rest>0){
    // Ease into the next scene instead of hitting the next question early and freezing.
    const nextCentury=2026+100*(Math.floor((state.y-2026)/100)+1);
    const room=Math.max(0,Math.min(nextCentury,state.next)-state.y-elapsed);
    if(dt<state.rest)years=Math.min(years,room*(1-((state.rest-dt)/state.rest)**(speed===4?1.66:1.19)));
    state.rest=Math.max(0,state.rest-dt)
  }
  elapsed+=years;
  const before=state.feed.length;
  while(elapsed>=1&&state.pending===-1&&state.y<3026){
    if(state.rest>0&&state.y+1===state.next){elapsed=0;break}
    step(state);elapsed--;
    if((state.y-2026)%100===0){
      elapsed=0;showValues();music.update(state);guide();save();
      showCentury(state.frames.length-1);return
    }
    if(state.y%10===0)save();
  }
  if(state.pending!==-1){
    elapsed=0;decision();showValues();music.update(state);save();music.cue(6);return
  }
  if(state.feed.length>before){
    const items=state.feed.slice(before),later=items.find(r=>r[1]===K.later);
    if(later){
      const [y,id,j]=state.log[later[2]];
      say(L(y+'年の選択のその後', 'Your choice in '+y)+ '　'+sequelText(later[2]),5,'echo');blink(5)
    }else if(!broad.matches&&items.some(r=>r[1]===K.science)&&simClock>=noticeUntil){
      const article=LAB[items.find(r=>r[1]===K.science)[2]];
      say(L('科学　','Science · ')+tr(article.title),4,'science')
    }else if(simClock>noticeUntil){
      const discovery=items.find(r=>r[1]===K.tech),award=items.find(r=>r[1]===K.award);
      if(discovery)say(L('新しい技術　','New discovery · ')+tr(TREE[discovery[2]-1].name),3.1,'tech');
      else if(award)say(L('実績獲得　','Achievement · ')+tr(ACH[award[2]].name),3.1,'award')
    }
    guide()
  }
  if(notice&&simClock>=noticeUntil){notice='';guide()}
  if(lastYear!==state.y){lastYear=state.y;showValues();music.update(state)}
}
let lastYear=-1, paintedYear=-1;
function frame(ms){
  const dt=old?Math.min(.4,(ms-old)/1000):0;old=ms;
  // World motion is independent of calendar time, including while waiting for a choice.
  if(!document.hidden&&!filmOpen){
    simClock+=dt;
    if(flight)flyFrame(ms);
    else if(mode==='play')progress(dt);
    const fps=motion.matches?(flight?12:6):[20,30,40][quality];
    if(!filmOpen&&(lastPaint===-1||(ms-lastPaint>1000/fps&&(!motion.matches||flight||mode==='play'&&paintedYear!==state.y)))){
      drawNow();lastPaint=ms;paintedYear=state.y
    }
  }
  requestAnimationFrame(frame)
}
function options(){
  const choices=(id,sel,items)=>'<div class="tabs" id="'+id+'">'+items.map((label,i)=>'<button aria-pressed="'+(i===sel)+'" class="'+(i===sel?'active':'')+'">'+label+'</button>').join('')+'</div>';
  drawer.querySelector('h2').textContent=L('設定','Settings');
  $('nav').innerHTML='';
  $('#content').innerHTML='<button class="minor" id="howTo">'+slime(5)+L('ミントの案内をもう一度見る','Replay Mint’s guide')+'</button><div class="setting"><b>'+L('言語','Language')+'</b>'+choices('lang',lang,['日本語','English'])+'</div>'+
    '<div class="setting"><b>'+L('画質','Quality')+'</b>'+choices('quality',quality,L(['低','中','高'],['Low','Medium','High']))+'</div>'+
    '<div class="setting"><b>'+L('音楽と効果音','Music & sound')+'</b>'+choices('audioChoice',volume?1:0,L(['なし','あり'],['Off','On']))+'</div>'+
    '<div class="desc">'+L('オリジナル曲「千年の朝」　星屑AIラボ⑪「1000年後の世界をAIに聞いてみたら、街はこうなった」より。','Original score “A Thousand Dawns”. Based on Stardust AI Lab 11, a glimpse of cities a thousand years from now.')+'</div>'+
    '<h3>'+L('データ引き継ぎ','Transfer progress')+'</h3><p class="desc">'+(storageOK?L('進行はこの端末に自動保存します。引き継ぐときは、書き出したコードを新しい端末で読み込んでください。','Progress is saved on this device. Export a code here and import it on your new device.'):L('この環境では自動保存できません。コードを書き出してください。','Local storage is unavailable. Export a code to keep your progress.'))+'</p>'+
    '<textarea id="code" aria-label="'+L('引き継ぎコード','Transfer code')+'" spellcheck="false"></textarea>'+
    '<div class="actions"><button class="minor" id="export">'+L('書き出す','Export')+'</button><button class="minor" id="import">'+L('読み込む','Import')+'</button></div><p role="status" class="status"></p><p class="desc">'+$('#note').textContent+'</p>'+
    '<a class="store" rel="noopener noreferrer" target="_blank" href="https://skc-s.github.io/Free-App-Store/">'+icon('store')+'Free App Store</a>';
  $('#howTo').onclick=beginLesson;
  $$('#audioChoice button').forEach((b,i)=>b.onclick=()=>{if(volume!==!!i)$('#sound').click();options()});
  $$('#lang button').forEach((el,i)=>el.onclick=()=>{
    lang=i;notice='';save();labelsAndIcons();options();lastPaint=-1
  });
  $$('#quality button').forEach((el,i)=>el.onclick=()=>{quality=i;save();options();lastPaint=-1});
  $('#export').onclick=async()=>{
    if(!saved&&mode==='home'){$('.status').textContent=L('プレイを始めると書き出せます。','Start a game to create a save.');return}
    let el=$('#code');
    el.value='P4-'+btoa(JSON.stringify(mode==='home'?saved:state));el.select();
    try{await navigator.clipboard.writeText(el.value);$('.status').textContent=L('コピーしました。','Code copied.')}
    catch{$('.status').textContent=L('コードを選択しました。コピーしてください。','Copy the selected code.')}
  };
  $('#import').onclick=()=>{
    try{
      const raw=$('#code').value.trim();
      if(!/^P[134]-/.test(raw)||raw.length>100000)throw 0;
      const s=JSON.parse(atob(raw.slice(3)));
      if(!valid(s))throw 0;
      if(saved&&!confirm(L('現在のデータを読み込んだ内容に置き換えますか？','Replace your current progress with this save?')))return;
      saved=upgrade(s);drawer.close();start(true)
    }catch{$('.status').textContent=L('コードを確認してください。','Please check the transfer code.')}
  }
  if(!drawer.open)drawer.showModal()
}
function journal(tab=0,filter='all'){
  openTab=tab;
  drawer.querySelector('h2').textContent=L('地球の記録','Earth journal');
  const titles=L(['年表','技術','実績','結末'],['History','Tech','Awards','Endings']);
  $('nav').innerHTML=titles.map((t,i)=>'<button class="'+(i===tab?'active':'')+'">'+t+'</button>').join('');
  $$('nav button').forEach((b,i)=>b.onclick=()=>journal(i));
  let el=$('#content');
  let entry=(title,desc,extra,ok=true)=>'<div class="entry '+(ok?'':'locked')+'"><strong>'+icon(ok?'check':'lock')+title+'</strong><p>'+desc+'</p><small>'+extra+'</small></div>';
  const count=(n,l)=>'<h3>'+n+' / '+l+'</h3>';
  if(tab===0){
    showEntries(el,filter);
  }else if(tab===1){
    let fx=L({green:'森林',ocean:'海岸線',city:'街明かり',cloud:'雲',ice:'氷床',aurora:'オーロラ',ring:'軌道都市',tower:'宇宙エレベーター',moon:'月面都市',mars:'火星航路'},{green:'Forests',ocean:'Coastlines',city:'City lights',cloud:'Clouds',ice:'Ice sheets',aurora:'Aurora',ring:'Orbital cities',tower:'Space elevators',moon:'Moon settlements',mars:'Mars routes'});
    el.innerHTML=count(state.tech.length,TREE.length)+'<p class="desc">'+L('前提技術と条件を満たすと自動で解禁。政策の目盛りは左端が0、右端が100です。','Unlocks automatically when all requirements are met. Policy sliders range from 0 to 100.')+'</p>'+
    TREE.map(t=>entry(t.year+'　'+tr(t.name),tr(t.desc),fx[t.fx]+' · '+t.cond.map(c=>{
      let i=labels.indexOf(c.key);return (i>=5?nameOf(i-5):tr(policies[i]))+' '+c.op.replace('>=','≥').replace('<=','≤')+' '+(i===5?L(c.value+'億',c.value/10+'B'):c.value)
    }).join(' · ')+(t.parent?' ← '+tr(TREE[t.parent-1].name):''),state.tech.includes(t.id))).join('')
  }else if(tab===2){
    el.innerHTML=count(state.rec.awards.length,ACH.length)+'<p class="desc">'+L('政策の目盛りは左端が0、右端が100です。平均は今回の旅の開始から計算します。','Policy sliders run from 0 to 100. Averages cover the current run.')+'</p>'+ACH.slice().sort((a,b)=>+state.rec.awards.includes(b.id)-state.rec.awards.includes(a.id)).map(r=>entry(tr(r.name),tr(r.desc),'',state.rec.awards.includes(r.id))).join('')
  }else {
    el.innerHTML=count(state.rec.ends.length,ENDS.length)+ENDS.map(r=>state.rec.ends.includes(r.id)?entry(tr(r.name),tr(r.desc),tr(r.title)):entry(L('未発見の未来','Uncharted future')+' '+String(r.id+1).padStart(2,'0'),'','',false)).join('')
  }
  el.scrollTop=0;
  if(!drawer.open)drawer.showModal()
}
function graph(cv,print=false){
  const g=cv.getContext('2d'),w=1000,h=print?300:202;cv.width=w;cv.height=h;
  g.font='bold 30px Arial,"Noto Sans CJK JP",sans-serif';
  g.lineWidth=2;g.strokeStyle='#b8d6f535';
  for(let j=0;j<=4;j++){
    let y=(print?65:13)+j*44;g.beginPath();g.moveTo(18,y);g.lineTo(w-18,y);g.stroke()
  }
  g.textAlign='center';
  resources.forEach((v,i)=>{
    if(print){g.fillStyle=colors[i];g.fillText(tr(v),100+i*200,35,185)}
    g.strokeStyle=colors[i];g.lineWidth=5;g.beginPath();
    state.history.forEach((row,j)=>g.lineTo(18+964*j/100,(print?241:189)-row[i]/(i===0?250:100)*176));
    g.stroke();
  });
  if(!print)return;
  g.font='28px Arial';g.fillStyle='#a5c2e5';
  for(let j=0;j<5;j++)g.fillText(2026+j*250,44+j*228,283)
}
function moments(){
  // A printable highlight from each century. The full year-by-year feed stays in the card.
  return Array.from({length:10},(_,i)=>state.log.find(r=>r[0]>=2026+100*i&&r[0]<2126+100*i)).filter(Boolean)
}
function ending(){
  const e=ENDS[state.ending];if(!e)return;
  $('#result').innerHTML='<span class="eyebrow">2026　−　3026</span><h2>'+tr(e.name)+'</h2><h3>'+L('称号　','Title · ')+tr(e.title)+'</h3><p>'+tr(e.desc)+'</p>'+
    '<div id="finalStats">'+L(['人口','幸福度','技術','自然度','資源'],['People','Mood','Tech','Nature','Supplies']).map((name,i)=>'<div style="color:'+colors[i]+'" aria-label="'+nameOf(i)+' '+stat(state.z[i],i)+'">'+name+'<b>'+stat(state.z[i],i)+'</b></div>').join('')+'</div>'+
    '<canvas id="chart" role="img" aria-label="'+L('1000年の推移','A thousand years of change')+'"></canvas><div class="axis"><span>2026</span><span>2276</span><span>2526</span><span>2776</span><span>3026</span></div><h4>'+L('主な出来事','Milestones')+'</h4>'+
    
    '<div id="endList">'+state.feed.map(r=>entryView(r)).join('')+'</div>'+
    '<div class="endTools"><button id="allRecords">'+icon('book')+L('地球の記録　'+state.feed.length+'件','Journal · '+state.feed.length+' entries')+icon('go')+'</button><div class="actions"><button class="minor" id="png">'+icon('save')+L('画像を保存','Save image')+'</button><button class="primary" id="again">'+icon('again')+L('もう一度遊ぶ','Play again')+'</button></div></div>';
  $('#allRecords').onclick=()=>journal();graph($('#chart'));$('#png').onclick=exportImage;$('#again').onclick=()=>start();
  const result=$('#result');
  result.scrollTop=0;

}
function exportImage(){
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1604+moments().length*82;
  const g=cv.getContext('2d'),e=ENDS[state.ending];
  g.fillStyle='#061326';g.fillRect(0,0,1080,1850);
  g.drawImage(sky.portrait(state,motion.matches?0:simClock),0,0);
  let f=g.createLinearGradient(0,674,0,820);f.addColorStop(0,'#06132600');f.addColorStop(1,'#061326');g.fillStyle=f;g.fillRect(0,674,1080,150);
  const put=(text,x,y,size,color='#eef7ff',weight=600,width=980)=>{
    g.font=weight+' '+size+'px Arial, "Noto Sans CJK JP",sans-serif';g.fillStyle=color;g.fillText(text,x,y,width)
  };
  const wrap=(text,x,y,w,step,size)=>{
    g.font='500 '+size+'px Arial, "Noto Sans CJK JP",sans-serif';
    let line='';
    for(let word of (lang?text.split(/(?<= )/):Array.from(text))){
      if(g.measureText(line+word).width>w){put(line.trim(),x,y,size,'#d7e9f9',500,w);y+=step;line=''}
      line+=word
    }
    put(line.trim(),x,y,size,'#d7e9f9',500,w)
  };
  g.textAlign='center';put('2026   —   3026',540,795,32,'#82f2d6');put(tr(e.name),540,878,64);put(tr(e.title),540,939,36,'#82f2d6');
  wrap(tr(e.desc),540,1006,970,43,30);
  const plot=document.createElement('canvas');graph(plot,true);g.drawImage(plot,40,1110,1000,300);
  for(let i=0;i<5;i++)put(stat(state.z[i],i),140+i*200,1452,35,colors[i]);
  g.textAlign='left';
  moments().forEach(([y,id,i],j)=>{put(String(y),60,1525+j*82,30,'#82f2d6');wrap(tr(EVENTS[id].choices[i].result),170,1525+j*82,854,34,27)});
  g.textAlign='center';put(document.title+'   /   '+$('#brand span').textContent,540,cv.height-69,27);put($('#note').textContent,540,cv.height-30,22,'#aec1de',500);
  const a=document.createElement('a');a.download='Planet-3026.png';a.href=cv.toDataURL();a.click()
}
$('#start').onclick=()=>start();
$('#resume').onclick=()=>start(true);
$('#settings').onclick=options;
$('#close').onclick=()=>drawer.close();
$('#journal').onclick=()=>journal();
$('#message').onclick=()=>journal(0,infoMode==='science'?'science':infoMode==='echo'?'echo':infoMode==='history'?'choice':'all');
$('#paper').onclick=()=>journal();
$('#bulletin').onclick=()=>journal(0,'science');
$('#jump').onclick=confirmJump;
$('#flight').onclick=landFlight;
$('#sound').onclick=()=>{
  volume=!volume;
  music.enable(volume);music.update(state);
  tool('#sound',volume?'on':'off',volume?L('音を消す','Mute'):L('音を出す','Enable sound'));
  $('#sound').setAttribute('aria-pressed',volume);save()
};
$('#pause').onclick=()=>{paused=!paused;clock();save();fitQuestion()};
$$('#speeds button').forEach((b,i)=>b.onclick=()=>{speed=2**i;clock()});
window.addEventListener('resize',()=>{lastPaint=-1});
motion.addEventListener?.('change',()=>{lastPaint=-1;newsIndex=-1;if(mode==='play')guide()});
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{old=0;if(flight)flight.last=0;save()});
restore();labelsAndIcons();
sky=makeSky($('#space'));drawNow();requestAnimationFrame(frame);
