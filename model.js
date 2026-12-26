'use strict';
// Data stays as short editorial records so dates and outcomes can be audited.
const EVENTS=[], TREE=[], ACH=[], NEWS=Array.from({length:10},()=>[]), ENDS=[];
const labels='antlcPHTNR', splitRows=t=>t.trim().split(/\n/).filter(r=>r.trim()).map(r=>r.trim().split('|'));
function condition(expr) {
  return expr.split('&').map(part=>{
    let [,key,op,value]=part.trim().match(/^([a-zA-Z]\d*)\s*(>=|<=|==|=|>|<)\s*(\d+(?:\.\d+)?)$/)||[];
    if(!key) throw Error(expr);
    return {key,op,value:+value};
  });
}
function events(cat,lines){
  for(let [a,b,c,ja,en,...data] of splitRows(lines)) {
    let choices=[];
    while(data.length) {
      let [j,e,d,r,q,cause,why]=data.splice(0,7);
      if(!cause||!why)throw Error('Missing choice explanation: '+ja);
      const delta=[0,0,0,0,0];
      for(let part of d.split(',')){
        let i='PHTNR'.indexOf(part[0]);
        if(i===-1||!Number.isFinite(+part.slice(1))) throw Error(part);
        delta[i]+=+part.slice(1);
      }
      choices.push({label:[j,e],delta,result:[r,q],outlook:[cause,why]});
    }
    const id=EVENTS.length,cond=condition(c),rule=cond[0];
    // Allow a wider range of strategies without changing the subject of the story.
    if(id!==100){
      let d='antlc'.includes(rule.key)?8:rule.key==='P'?7:4;
      rule.value=bound(rule.value+(rule.op==='<'?d:-d),0,rule.key==='P'?300:100);
    }
    const from=Math.max(2026,+a-(+a>=2850?26:12)),to=Math.min(3026,+b+20);
    EVENTS.push({id,cat,from,to,cond,text:[ja,en],choices});
  }
}
function techTree(lines){
  for(let [y,c,p,fx,j,e,r,q] of splitRows(lines))
    TREE.push({id:TREE.length+1,year:+y,cond:condition(c),parent:+p,fx,name:[j,e],desc:[r,q]});
}
function achievements(lines) {
  for(let [c,j,e,r,q] of splitRows(lines))
    ACH.push({id:ACH.length,cond:condition(c),name:[j,e],desc:[r,q]});
}
function endings(lines) {
  for(let [targets,fx,j,e,t,u,r,q] of splitRows(lines))
    ENDS.push({id:ENDS.length,targets:targets.split(',').map(Number),fx,name:[j,e],title:[t,u],desc:[r,q]});
}
const bound=(x,min=0,max=100)=>Math.min(max,Math.max(min,x));
const startValues=[82,60,25,65,75], basePolicy=[50,50,50,50,50], limits=[300,100,100,100,100];
function record(){return {f:0,ends:[],awards:[],seen:[]}}
function random(s) {
  s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;
  return s.seed/4294967296;
}
// Spaced 25–30 years apart, clear of the century cards. The final story has time for its sequel.
const dates=[2038,2067,2097,2122,2152,2182,2208,2236,2266,2291,2317,2347,2377,2407,2437,2464,2494,2519,2548,2573,2603,2633,2663,2693,2722,2752,2782,2812,2842,2872,2902,2932,2957,2987];
const K={paper:0,local:1,tech:2,award:3,choice:4,later:5,century:6,science:7};
function frameCopy(s){
  return {y:s.y,p:s.p.slice(),z:s.z.slice(),tech:s.tech.slice(),rec:{awards:s.rec.awards.slice()},ending:s.ending}
}
function nextSlot(s){
  return dates.find(y=>y>=s.y+24) || 3027;
}
function upgrade(s){
  if(s.v===4)return s;
  s.stopAt=0;
  if(s.v===3){s.v=4;return s}
  // Older saves have the choices and ten-year graph but no dates for unlocks or policies.
  s.v=4;s.feed=[];s.future=[];s.read=0;s.rest=5.12;s.storySeed=s.seed;s.issue=0;s.issueY=s.y+6;
  s.frames=[frameCopy(s)];s.next=nextSlot(s);
  for(const [i,[y]] of s.log.entries()){
    s.feed.push([y,K.choice,i]);
    if(y+100>s.y&&s.y<2996)queueSequel(s,i);
  }
  return s;
}
function queueSequel(s,i){
  const [y,id,opt]=s.log[i],span=Math.min(100,3026-y);
  if(span<30)return;
  let due=y+30+((s.storySeed%137+id*17+opt*13)%(span-29));
  due=Math.max(s.y+1,due);
  for(let k=0;k<=span-30;k++){
    if(due>3026||due>y+span)due=Math.max(y+30,s.y+1);
    if(!s.future.some(p=>p[0]===due)&&!dates.includes(due)&&(due-2026)%100!==0)break;
    due++;
  }
  if(due<=y+span)s.future.push([due,i]);
  s.future.sort((a,b)=>a[0]-b[0]);
}
function dispatch(s){
  while(s.future.length&&s.future[0][0]<=s.y)s.feed.push([s.y,K.later,s.future.shift()[1]]);
  if(s.y!==s.issueY)return;
  const era=Math.min(9,Math.floor((s.y-2026)/100));
  if(s.issue%4===1){
    // These dispatches reflect actual policy choices. Rotate subjects within each era.
    let ranked=[0,1,2,3,4].sort((a,b)=>s.p[b]-s.p[a]||((s.storySeed+a*3)%5)-((s.storySeed+b*3)%5));
    let seen=new Set(s.feed.filter(r=>r[1]===K.local).map(r=>r[2]));
    let id=ranked.map(i=>era*10+i*2+(s.p[i]>=60?1:0)).find(j=>!seen.has(j));
    if(id!=null)s.feed.push([s.y,K.local,id]);else dispatchPaper(s,era)
  }else dispatchPaper(s,era);
  s.issue++;
  s.issueY+=5+Math.floor(random(s)*6);
}
function dispatchPaper(s,era){
  const id=era*108+((s.storySeed+era*23+s.issue*37)%108);
  s.feed.push([s.y,K.paper,id]);
}
function game(seed,rec=record()){
  const s={v:4,stopAt:0,feed:[],future:[],frames:[],read:0,rest:5.12,storySeed:seed>>>0,issue:0,issueY:2032,y:2026,seed:seed>>>0,p:basePolicy.slice(),mean:basePolicy.slice(),z:startValues.slice(),tech:[],history:[startValues.slice()],log:[],pending:-1,d:0,m:0,next:2038,ending:-1,rec};
  milestones(s);
  s.frames.push(frameCopy(s));
  return s;
}
function readouts(s){
  return s.z.map((x,i)=>Math.round(x*10)/10);
}
function values(s){
  const a={y:s.y,e:s.log.length,m:s.m,k:s.tech.length,d:s.d,b:s.rec.ends.length,f:s.rec.f,x0:0,x1:0,x2:0,x3:0,x4:0,x5:0};
  for(let i=0;i<5;i++){
    a[labels[i]]=s.p[i]; a[labels[i+5]]=s.z[i]; a['ABCDE'[i]]=s.mean[i];
  }
  for(const [,id] of s.log) a['x'+EVENTS[id].cat]++;
  return a;
}
function eligible(cond,a){
  for(let {key,op,value:v} of cond){
    let x=a[key];
    if(!(op==='>='?x>=v:op==='<='?x<=v:op==='<'?x<v:op==='>'?x>v:x===v)) return false;
  }
  return true;
}
function milestones(s){
  let a=values(s);
  for(let t of TREE){
    if(t.year>s.y||s.tech.includes(t.id)||(t.parent&&!s.tech.includes(t.parent))||!eligible(t.cond,a)) continue;
    s.tech.push(t.id);s.feed.push([s.y,K.tech,t.id]);
    a.k++;
  }
  for(let r of ACH) if(eligible(r.cond,a)&&!s.rec.awards.includes(r.id)) {s.rec.awards.push(r.id);s.feed.push([s.y,K.award,r.id])}
}
function project(p,w){
  const [a,n,t,l,c]=p.map(x=>x/100);
  const strain=Math.max(0,a+n+t+l+c-2.8);
  return [
    82+w*(4+77*l+31*t+20*a+12*n+9*c-18*strain-14*(1-l)),
    37+27*l+25*c+9*n+5*a+4*t-7*strain,
    25+w*(12+45*a+14*t+8*l+5*c-3*strain),
    51+45*n+7*a-10*t-5*l-9*strain+5*w,
    67+23*n+10*a+15*t*w-15*l-7*t-6*c-19*strain
  ];
}
// A small immediate response plus gradual change. No spending lock or absorbing zero.
function change(s,p,count=true){
  let before=project(s.p,.52),after=project(p,.52);
  if(count&&p.some((x,i)=>x!==s.p[i])) s.d++;
  s.p=p.slice();
  for(let i=0;i<5;i++) s.z[i]=bound(s.z[i]+(after[i]-before[i])*.24,i?1:20,limits[i]);
  milestones(s);
}
function commitEvent(s,choice,manual,inFlight=false){
  if(s.pending===-1)return;
  const ev=EVENTS[s.pending], opt=ev.choices[choice];
  opt.delta.forEach((d,i)=>s.z[i]=bound(s.z[i]+d,i?1:20,limits[i]));
  s.log.push([s.y,s.pending,choice,inFlight?2:manual?1:0]);
  if(manual)s.m++;
  s.pending=-1;
  s.feed.push([s.y,K.choice,s.log.length-1]);
  queueSequel(s,s.log.length-1);
  s.next=nextSlot(s);
  s.rest=5.12;
  milestones(s);
}
function suggestion(s){
  const ev=EVENTS[s.pending];
  let best=-Infinity,id=0;
  const [a,n,t,l,c]=s.p,weights=[l+t,c+l,2*a,n*2,n+t];
  ev.choices.forEach(({delta},i)=>{
    let score=delta.reduce((r,d,j)=>r+d*(.1+weights[j]/125+(1-s.z[j]/limits[j])*.6),0);
    if(score>best){best=score;id=i}
  });
  return id;
}
function pick(s) {
  const a=values(s);
  const pool=EVENTS.filter(e=>e.from<=s.y&&s.y<=e.to&&eligible(e.cond,a)&&!s.log.some(row=>row[1]===e.id));
  if(!pool.length){s.next+=3;return}
  // Give priority to stories the player hasn't seen across earlier runs.
  const fresh=pool.filter(e=>!s.rec.seen.includes(e.id)), list=fresh.length?fresh:pool;
  // Every new run starts with a familiar choice at a flower bed.
  // Favor interests and less-seen fields while keeping every eligible story in play.
  const weights=list.map(v=>{
    const priority=s.p[[0,1,2,3,4,3][v.cat]];
    const count=a['x'+v.cat];
    return (1+priority/100)*(1+(v.to<s.y+25?.5:0))/(1+.25*count);
  });
  let roll=random(s)*weights.reduce((x,y)=>x+y,0);
  const e=s.log.length===0&&s.y===2038 ? pool.find(v=>v.id===100) :
    list.find((v,i)=>(roll-=weights[i])<=0)||list.at(-1);
  s.pending=e.id;
  if(!s.rec.seen.includes(e.id))s.rec.seen.push(e.id);
}
function resultIndex(s) {
  // Match to the closest authored world. Long-term policy counts most.
  const profile=s.mean.map((x,i)=>x*.8+.2*s.p[i]);
  const reference=project(profile,1);
  profile[0]+= .65*(s.z[2]-reference[2]);
  profile[1]+= .48*(s.z[3]-reference[3]);
  profile[2]+= .48*(s.z[4]-reference[4]);
  profile[3]+= .36*(s.z[0]-reference[0]);
  profile[4]+= .6*(s.z[1]-reference[1]);
  let best=Infinity,id=0;
  for(let e of ENDS){
    const d=e.targets.reduce((r,x,i)=>r+(x-profile[i])**2,0);
    if(d<best){best=d;id=e.id}
  }
  return id;
}
function step(s){
  if(s.pending!==-1||s.y>=3026) return;
  const years=++s.y-2026;
  let target=project(s.p,years/1000);
  for(let i=0;i<5;i++){
    s.mean[i]+=(s.p[i]-s.mean[i])/years;
    s.z[i]=bound(s.z[i]+(target[i]-s.z[i])*.013,i?1:20,limits[i]);
  }
  if(years%10===0)s.history.push(readouts(s));
  dispatch(s);
  if(s.y===3026){
    s.ending=resultIndex(s);
    s.rec.f++;
    if(!s.rec.ends.includes(s.ending))s.rec.ends.push(s.ending);
  }else if(s.y===s.next && s.log.length<dates.length) pick(s);
  if(years%5===0||s.y===2100||s.y===2222||s.y===3000||s.y===3026)milestones(s);
  if(years%10===5)scienceNews(s);
  if(years%100===0){
    s.frames.push(frameCopy(s));
    s.feed.push([s.y,K.century,s.frames.length-1]);
  }
}

// Six fields, ten eras, five original stories per field per era. The stable ID
// also lets a save opened in a different language look up the same story.
const LAB=[],labTags=[['物理','Physics'],['化学','Chemistry'],['生物','Biology'],['医療','Medicine'],['宇宙','Space'],['AI','AI']];
function labStories(field,lines){
  const counts=Array(10).fill(0);
  for(const [era,j,e,jd,ed] of splitRows(lines)){
    const id=+era*30+field*5+counts[+era]++;
    if(LAB[id]||!j||!e||!jd||!ed)throw Error('Science story '+id);
    LAB[id]={id,field,era:+era,title:[j,e],detail:[jd,ed]};
  }
  if(counts.some(n=>n!==5))throw Error('Incomplete field '+field)
}
// Main research field of each technology in the existing tree, indexed by tech ID.
const labField=[-1,
  5,2,4,3,0, 5,1,1,3,0,
  5,0,4,3,0, 0,0,2,1,0,
  5,2,4,2,5, 1,2,4,0,0,
  5,1,4,3,4, 5,2,0,2,0,
  5,0,4,3,0, 5,2,4,3,4,
  5,0,4,3,1, 5,2,4,3,0,
  0,1,4,0,4, 5,2,4,3,1,
  5,1,4,2,0, 5,0,4,3,4,
  5,2,1,2,0, 5,1,4,1,4,
  5,2,4,2,0, 5,1,4,2,4
];
function scienceNews(s){
  const era=Math.floor((s.y-2026)/100),offset=era*30;
  const available=Array.from({length:6},()=>[0,1,2,3,4]);
  const unlocked=Array(6).fill(0);
  let last=-1;
  for(let i=s.feed.length-1;i>=0;i--){
    const [year,kind,id]=s.feed[i];
    if(year<2026+era*100)break;
    if(kind===K.science&&id>=offset){
      const field=Math.floor((id-offset)/5);
      if(last===-1)last=field;
      const group=available[field];
      if(group&&group.includes(id%5))group.splice(group.indexOf(id%5),1)
    }
    if(kind===K.tech)unlocked[labField[id]]+=year>s.y-10?1:.22;
  }
  const [a,n,t,h,c]=s.p.map(x=>x/100);
  const effort=[.52*c+.28*a+.2*t,.4*c+.3*n+.3*h,n,h,t,a];
  const weights=effort.map((x,j)=>available[j].length?(j===last?.48:1)*(1+8*x**3)*(1+Math.min(3,unlocked[j])*1.4):0);
  // Sampling is independent of the event generator so unlocking science doesn't change choices.
  const dice={seed:(s.storySeed+Math.imul(s.y,2654435761))>>>0};
  dice.seed=Math.imul(dice.seed^(dice.seed>>>16),2246822507)>>>0;
  random(dice);let r=random(dice)*weights.reduce((x,y)=>x+y,0);
  const field=weights.findIndex(w=>(r-=w)<0);
  const group=available[field];
  const id=offset+field*5+group[Math.floor(random(dice)*group.length)];
  s.feed.push([s.y,K.science,id]);
}
// Both paths use the same step/commit functions including unlocks, the graph and later stories.
function flyTo(s,year){
  const through=Math.min(3026,Math.max(s.y,Math.floor(year)));
  if(s.pending!==-1)commitEvent(s,suggestion(s),false,true);
  while(s.y<through){
    step(s);
    if(s.pending!==-1)commitEvent(s,suggestion(s),false,true);
  }
}
