'use strict';
// 「千年の朝」 / A Thousand Dawns. Original score in D, 12/8.
// The first note is the bass. Four upper voices move independently over it.
const music=(()=>{
  const chords={
    D:[38,50,57,64,66], F:[42,50,57,62,69], Y:[45,50,57,64,66],
    G:[31,50,55,59,66], J:[35,50,55,62,69], S:[43,50,57,59,62],
    B:[35,47,54,62,69], K:[35,50,57,61,66], E:[40,47,55,62,66],
    L:[40,52,55,59,62], A:[33,52,57,61,71], U:[33,50,55,59,64],
    V:[33,52,55,61,64], M:[42,49,57,61,64], C:[37,52,57,61,64],
    R:[38,50,55,59,62], H:[38,50,57,59,66], O:[43,50,57,62,66]
  };
  // Harmony, answering line, then triplets of onset / melodic note / length.
  // The opening rising fourth reappears as the high strings in the final movement.
  const movements=[
    [ // I. First light
      ['D',57, 0,66,5, 5,69,1, 6,74,5],
      ['F',62, 2,73,2, 4,71,2, 6,69,5],
      ['G',59, 0,66,4, 4,62,2, 6,71,3, 10,69,2],
      ['U',55, 0,64,8],
      ['B',54, 0,62,3, 3,66,2, 5,69,1, 6,74,5],
      ['M',57, 0,73,4, 6,69,3, 9,66,2],
      ['S',59, 0,67,5, 5,69,1, 6,71,4, 10,74,2],
      ['A',61, 0,76,4, 4,73,2, 6,69,4]
    ],
    [ // II. The gardens
      ['G',55, 0,71,3, 3,74,2, 5,76,1, 6,78,5],
      ['F',57, 0,76,3, 3,74,6, 10,69,2],
      ['E',59, 0,67,3, 3,66,2, 5,64,1, 6,71,5],
      ['K',54, 1,69,2, 3,66,5, 9,62,2],
      ['J',55, 0,67,5, 6,71,2, 8,74,1, 9,76,2],
      ['Y',57, 0,78,5, 6,76,2, 8,74,4],
      ['L',59, 2,71,3, 5,67,1, 6,64,5],
      ['V',55, 0,64,4, 4,67,2, 6,69,4, 11,73,1]
    ],
    [ // III. Crossing the orbit
      ['B',62, 0,74,4, 5,78,1, 6,81,4],
      ['C',61, 0,76,6, 8,73,2, 10,69,2],
      ['D',57, 0,66,2, 2,69,1, 3,74,5, 9,76,3],
      ['O',59, 0,78,6, 6,74,4],
      ['E',55, 0,71,4, 4,74,2, 6,78,3, 9,76,3],
      ['M',57, 2,73,2, 4,69,2, 6,76,5],
      ['G',59, 0,74,2, 2,76,1, 3,78,3, 6,81,4],
      ['U',55, 0,79,4, 4,76,1, 5,74,1, 6,69,4]
    ],
    [ // IV. Across a sea of lights
      ['L',55, 0,64,4, 4,67,2, 6,71,5],
      ['F',57, 0,69,3, 3,66,5, 9,62,3],
      ['G',59, 0,67,6, 6,66,2, 8,62,2, 10,59,2],
      ['D',54, 0,64,4, 4,66,5],
      ['E',59, 0,71,3, 3,74,3, 6,76,6],
      ['B',54, 2,78,2, 4,74,3, 8,69,4],
      ['R',55, 0,67,3, 3,71,3, 6,74,5],
      ['A',52, 0,73,4, 4,71,2, 6,69,4]
    ],
    [ // V. The far horizon
      ['G',59, 0,74,3, 3,78,3, 6,81,5],
      ['Y',57, 0,78,3, 3,76,2, 5,74,1, 6,69,4],
      ['K',54, 0,71,4, 4,73,2, 6,74,3, 9,78,2],
      ['A',57, 0,76,6, 7,73,2, 9,69,3],
      ['L',55, 0,67,2, 2,71,1, 3,76,4, 8,79,3],
      ['F',57, 0,78,4, 5,76,1, 6,74,4, 10,69,2],
      ['S',59, 0,71,3, 3,74,3, 6,79,4],
      ['U',55, 0,76,3, 3,74,2, 5,71,1, 6,69,5]
    ],
    [ // VI. The year 3026
      ['H',57, 0,66,2, 2,69,1, 3,74,5, 9,78,3],
      ['G',59, 0,81,7, 8,78,2, 10,74,2],
      ['D',57, 0,76,4, 4,74,2, 6,69,5],
      ['B',54, 1,66,2, 3,69,5, 9,71,3],
      ['E',55, 0,67,4, 4,71,2, 6,76,5],
      ['U',52, 0,74,4, 4,71,2, 6,69,4],
      ['R',59, 0,67,3, 3,71,3, 6,74,5],
      ['H',57, 0,66,3, 3,69,2, 6,74,6]
    ]
  ];
  // Upper indices refer to chord voices raised one octave.
  const patterns=[
    [1,0,0,3,0,0,2,0,0,4,0,0],
    [1,0,2,3,0,0,4,0,2,3,0,0],
    [1,2,3,4,0,3,2,0,3,4,0,2],
    [2,0,0,1,0,4,3,0,0,2,0,0],
    [1,2,3,4,3,0,5,4,3,2,0,3],
    [1,0,2,3,0,4,3,0,0,2,0,0]
  ];
  const clamp=x=>Math.max(0,Math.min(1,x));
  let ctx,master,score,fx,buses,waves,room,shimmer,drift;
  let enabled=false,hidden=document.hidden,quiet=false,timer,muteTimer,flight=null;
  let century=0,discovery=0,happiness=.6,p=[.5,.5,.5,.5,.5];
  let next=0,bar=0,step=0,movement=0,cycle=0,slice=.3,row,notes=chords.D,previous=notes,changeAt=0;
  let lastCue=Array(10).fill(-100),lastSlider=-100;
  const hz=midi=>440*Math.pow(2,(midi-69)/12);
  const now=()=>ctx.currentTime;
  function gain(dest,level=1){
    const g=ctx.createGain();g.gain.value=level;g.connect(dest);return g;
  }
  function filter(dest,type,f){
    const node=ctx.createBiquadFilter();
    node.type=type;node.frequency.value=f;node.Q.value=.56;node.connect(dest);return node;
  }
  function move(node,v,tau=.34){
    if(Math.abs((node.goal??-10)-v)<.004)return;
    node.goal=v;node.gain.setTargetAtTime(v,now(),tau);
  }
  // A short predelay, discrete reflections and a diffuse stereo tail with
  // faster high-frequency decay. No audio files, decoding or remote samples.
  function hall(dest){
    const c=ctx.createConvolver(),rate=ctx.sampleRate;
    const ir=ctx.createBuffer(2,Math.ceil(rate*2.96),rate);
    let seed=1729;
    for(let ch=0;ch<2;ch++){
      const x=ir.getChannelData(ch);
      let low=0;
      for(let i=Math.ceil(.035*rate);i<x.length;i++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const white=seed/2147483648-1,time=i/rate;
        low+=.29*(white-low);
        x[i]=Math.min(1,(time-.035)*24)*(low*Math.exp(-2.24*time)+.24*white*Math.exp(-5*time));
      }
      for(const t of [.024,.039,.061,.094,.128])x[Math.floor((t+ch*.007)*rate)]+=2.8;
    }
    c.buffer=ir;c.connect(dest);return filter(c,'highpass',180);
  }
  function setup(){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return false;
    ctx=new AC({latencyHint:'interactive'});
    master=gain(ctx.destination,0);
    const comp=ctx.createDynamicsCompressor();
    comp.threshold.value=-12;comp.knee.value=10;comp.ratio.value=4;
    comp.attack.value=.006;comp.release.value=.33;comp.connect(master);
    const out=filter(comp,'highpass',35);
    room=hall(gain(out,.69));
    shimmer=gain(room,.26);
    for(const [delay,pos] of [[.397,-.58],[.613,.58]]){
      const d=ctx.createDelay(1);d.delayTime.value=delay;
      const echo=filter(d,'lowpass',2650);shimmer.connect(echo);
      const pan=ctx.createStereoPanner();pan.pan.value=pos;d.connect(pan);
      pan.connect(out);
      d.connect(gain(echo,.22));d.connect(gain(room,.59));
    }
    score=gain(out);fx=gain(out);fx.connect(gain(room,.46));fx.connect(shimmer);
    buses={};
    for(const [name,send,delay] of [
      ['low',.1,0],['strings',.53,0],['piano',.45,.48],['horn',.5,0],
      ['harp',.4,.54],['stars',.7,.82],['pulse',.13,0]
    ]){
      const node=buses[name]=gain(score,0);
      node.connect(gain(room,send));
      if(delay)node.connect(gain(shimmer,delay));
    }
    // Harmonic profiles, fundamental first. Shift phases slightly for each voice.
    waves={};
    const harmonics={
      low:[1,.39,.22,.08,.046,.026], strings:[1,.5,.3,.19,.13,.08,.047,.043,.017,.016,.012],
      horn:[1,.64,.29,.19,.12,.042], piano:[1,.34,.13,.067,.057,.035,.011,.019],
      harp:[1,.21,.11,.08,.025,.008], stars:[1,.074,.027,.05], pulse:[1,.13,.05]
    };
    for(const [part,h] of Object.entries(harmonics)){
      const phi=h.map((_,i)=>.41*i*i);
      waves[part]=ctx.createPeriodicWave(
        new Float32Array([0,...h.map((a,i)=>a*Math.sin(phi[i]))]),
        new Float32Array([0,...h.map((a,i)=>a*Math.cos(phi[i]))]));
    }
    drift=ctx.createOscillator();drift.frequency.value=.17;
    const mod=ctx.createGain();mod.gain.value=2.4;drift.connect(mod);drift.start();drift=mod;
    bar=step=cycle=0;next=now()+.05;row=null;
    refresh();return true;
  }
  function refresh(){
    if(!ctx||!buses)return;
    const [ai,nature,space,life,arts]=p,age=century/10;
    move(buses.low,.71+life*.34);
    move(buses.strings,.62+.33*nature+.14*age);
    move(buses.horn,.12+.62*nature+.3*age);
    move(buses.piano,.64+.38*arts+.1*happiness);
    move(buses.harp,.19+.61*ai+.24*discovery);
    move(buses.stars,.1+.71*space+.26*age);
    move(buses.pulse,.12+.68*life+.2*age);
    if(flight?.mix)move(score,.28,.22);
    else move(score,quiet?.52:1,quiet?.31:.86);
  }
  // Attack, body, and release are scheduled on the audio clock. All sources
  // turn themselves off, including the quieter detuned string doubles.
  function note(part,n,t,a,body,release,level,pos=0,cents=0,isCue=false,route=null){
    const osc=ctx.createOscillator(),env=ctx.createGain(),pan=ctx.createStereoPanner();
    osc.setPeriodicWave(waves[part]);osc.frequency.value=hz(n);osc.detune.value=cents;
    if(part==='strings'||part==='horn')drift.connect(osc.detune);
    const peak=t+a,finish=peak+body+release,g=env.gain;
    g.setValueAtTime(0,t);g.linearRampToValueAtTime(level,peak);
    const swell=part==='low'||part==='strings'||part==='horn';
    if(body>0)g.exponentialRampToValueAtTime(level*(swell?.78:.41),peak+body);
    if(swell)g.linearRampToValueAtTime(level*.36,peak+body+.36*release);
    g.exponentialRampToValueAtTime(.000012,finish);
    g.linearRampToValueAtTime(0,finish+.016);
    pan.pan.value=pos;osc.connect(env);env.connect(pan);pan.connect(route||(isCue?fx:buses[part]));
    osc.start(t);osc.stop(finish+.02);
    if(part==='strings'||part==='horn'){
      osc.onended=()=>{drift.disconnect(osc.detune)};
    }
    return osc;
  }
  function key(n,t,length,v,x,ui=false){
    note('piano',n,t,.013,length*.5,1.56,v,x,-.8,ui);
    note('harp',n+12,t+.004,.008,.065,.72,v*.18,x+.08,2.3,ui);
    note('stars',n,t+.012,.023,.18,1.3,v*.28,x-.08,3.4,ui);
  }
  function chooseBar(t){
    const target=Math.floor(century/2);
    if(!row||bar%4===0&&movement!==target){
      movement=target;bar=0;cycle=0;
    }
    row=movements[movement][bar];
    previous=notes;notes=chords[row[0]];changeAt=t;
    const [ai,nature,space,life,arts]=p;
    const bpm=[64,70,74,65,76,60][movement]+3*(ai-.5)+3*(arts-.5);
    slice=20/bpm;
    const span=12*slice;
    const arc=[.89,.84,.97,.77,.93,.98,1,.72][bar];
    note('low',notes[0],t,.145,span-.32,.98,.107*arc);
    // Strings enter at staggered times with quiet doubles opposite the principal.
    const seat=[0,.24,-.31,.49,-.55];
    for(let j=1;j<5;j++){
      const a=.45+j*.083+.21*nature;
      const v=(.037-.002*j)*arc;
      note('strings',notes[j],t+.022*j,a,span-a-.15,1.52,v,seat[j],j%2?2:-3);
      note('strings',notes[j],t+.049*j,a+.21,span-a-.39,1.74,v*.61,-seat[j],j%2?-6:5);
    }
    // A lower countermelody, then a broad high line as the world develops.
    note('horn',row[1],t+.34,.61,span*.43,1.31,.042*arc,.21,-2.8);
    if(movement>=2||nature>.73)note('strings',row[1]+12,t+.38,.84,span*.39,1.55,.022,-.41,5);
    if(movement>=1||life>.68)note('pulse',notes[0],t,.019,.16,1.2,.057);
    if((bar===0||bar===4)&&(movement>0||space>.62)){
      note('stars',notes[3]+12,t+.024,.12,.54,3.82,.029,.37,1.3);
    }
  }
  function playStep(t){
    if(step===0||!row){ step=0;chooseBar(t) };
    const [ai,nature,space,life,arts]=p;
    const soft=quiet||cycle%3===2;
    const tap=t+[0,.009,.017,.004,.01,.013,.002,.011,.018,.003,.006,.009][step];
    for(let i=2;i<row.length;i+=3){
      if(row[i]!==step)continue;
      const n=row[i+1],beats=row[i+2];
      const vol=(beats<2?.047:beats<4?.063:.078)*(n>=78?.79:1);
      if(soft&&beats===1)continue;
      key(n,tap,slice*beats,vol,-.13);
      if(beats>=4&&(arts>.58||movement>=3||cycle%2)){
        note('horn',n-12,tap+.07,.24,beats*slice*.51,1.42,.044,.17,-2);
      }
      if((movement===4||movement===5)&&beats>=4&&!quiet){
        note('strings',n,tap+.016,.29,beats*slice*.53,1.51,.021,.36,3.2);
      }
    }
    const arp=patterns[movement][step];
    const index=arp||(ai>.73&&step%3===2?(bar%2?3:2):0);
    if(index&&(!soft||step%3===0)){
      const k=index===5?notes[2]+12:notes[index];
      const upper=cycle%2&&step%6>1?12:0;
      const strength=[1,.55,.63,.76,.51,.55,.86,.57,.62,.8,.5,.58][step];
      note('harp',k+upper,tap+.02,.018,.14,1.51,.046*strength,(step%2?.38:-.27),-1.5);
    }
    if(step===6&&(life>.64||movement===2||movement===4)&&!soft){
      note('low',notes[0]+12,t,.09,.42,.92,.044,.04);
      note('pulse',notes[0]+12,t,.024,.09,.84,.037);
    }
    if(step===9&&(bar%2||space>.64)&&!soft){
      note('stars',notes[3]+(bar%3?12:24),t+.06,.045,.35,2.63,.024,-.54,2.6);
    }
    if(++step===12){step=0;if(++bar===8){bar=0;cycle++}}
  }
  function tick(){
    if(!ctx||!enabled||hidden)return;
    const t=now();
    if(flight?.mix&&t-flight.start>5.64)warp(false);
    if(next<t-.055)next=t+.035;
    while(next<t+.245){playStep(Math.max(t+.007,next));next+=slice}
  }
  function sync(){
    if(!ctx)return;
    clearInterval(timer);clearTimeout(muteTimer);
    if(!enabled||hidden){
      if(!enabled)releaseFlight();
      move(master,0,.014);
      if(hidden)ctx.suspend().catch(()=>{});
      else muteTimer=setTimeout(()=>{if(!enabled)ctx.suspend().catch(()=>{})},115);
      return;
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    move(master,1.23,.095);
    startFlight();
    tick();timer=setInterval(tick,92);
  }
  // 5.6-second transition to 3026. This has its own gain and source list.
  // A skip releases the whole ensemble without interrupting the regular score.
  function releaseFlight(){
    if(!flight?.mix)return;
    const t=now(),release=enabled&&!hidden&&t-flight.start>=5.18 ? .36 : .088;
    flight.mix.gain.setTargetAtTime(0,t,release/6);
    for(const src of flight.sources)src.stop(t+release);
    flight.mix=null;flight.sources=[];
    refresh();
  }
  function warp(on){
    if(!on){releaseFlight();flight=null;return}
    if(flight)return;
    flight={wall:performance.now(),mix:null,sources:[]};
    startFlight();
  }
  function startFlight(){
    if(!flight||flight.mix||!ctx||!enabled||hidden)return;
    // If sound was turned on partway through, join at the current beat.
    const elapsed=(performance.now()-flight.wall)/1000;
    if(elapsed>=5.6){flight=null;return}
    flight.start=now()+.025-elapsed;
    flight.mix=gain(fx,.94);
    refresh();
    function play(part,n,at,attack,hold,tail,volume,pos=0,cents=0){
      if(at+.003<elapsed){
        const left=at+attack+hold-elapsed;
        if(left<.12)return;
        attack=Math.min(.14,left*.45);hold=left-attack;at=elapsed;
      }
      const osc=note(part,n,flight.start+at,attack,hold,tail,volume,pos,cents,false,flight.mix);
      flight.sources.push(osc);
    }
    // Increasingly close downbeats, rising inversions, then a suspension
    // over A resolving to D6/9, the same harmony that opens the epilogue.
    const lift=[
      [0,   1.34,38,.060,[50,57,64,66],[50,54,57,64,66,69]],
      [1.34,1.11,35,.074,[50,55,59,69],[55,59,62,67,71,74]],
      [2.45, .93,40,.086,[52,59,66,67],[59,62,64,67,71,76]],
      [3.38, .72,33,.094,[52,57,62,67],[62,64,69,74,76,79]],
      [4.10, .52,45,.084,[55,61,64,69],[64,67,69,73,76,81]],
      [4.62, .97,38,.125,[54,59,64,69],[66,69,74,78,81,86]]
    ];
    for(const [beat,span,root,v,chord,run] of lift){
      const arrival=beat===4.62;
      play('low',root,beat,.09,span-.16,.64,v);
      for(let j=0;j<4;j++){
        const x=[-.38,.41,-.27,.6][j];
        play('strings',chord[j],beat+j*.013,span*.43,span*.46,.78,v*.36,x,j%2?4:-4);
      }
      for(let j=0;j<6;j++){
        const a=j/5;
        play(j<4?'harp':'stars',run[j],beat+span*j/6,.012,.088,arrival?1.8:.94,
          v*(.46-.21*a),-.58+1.16*a,j%2?2:-1);
      }
    }
    // State the theme in the horns, with its last note answered an octave above.
    for(const [at,n,length] of [[.09,54,.54],[.76,57,.49],[1.34,62,.87],[2.45,66,.77],
      [3.38,69,.41],[4.1,73,.31],[4.62,74,.85]]){
      play('horn',n,at,.12,length-.10,.74,.046+at*.008,-.09,-1.6);
    }
    play('pulse',38,4.62,.02,.12,1.31,.098);
    play('stars',86,4.67,.076,.48,2.42,.039,.32,2.7);
  }
  function enable(on){
    if(on&&!ctx){
      try{if(!setup())return false}
      catch{if(ctx)ctx.close().catch(()=>{});ctx=null;return false}
    }
    if(enabled===!!on&&(!ctx||ctx.state==='running'))return enabled;
    enabled=!!on;sync();return enabled;
  }
  function update(s){
    if(!s)return;
    p=s.p.map(x=>clamp(x*.01));
    discovery=clamp((s.tech?.length||0)/100);
    happiness=clamp((s.z?.[1]??60)*.01);
    century=Math.floor(clamp((s.y-2026)*.001)*10);
    quiet=s.pending>=0;
    refresh();
  }
  function cue(i){
    if(!enabled||!ctx||hidden||i<0||i>9)return;
    const t=now()+.014;
    if(t-lastCue[i]<(i<5?.23:i===8?2:.35))return;
    if(i<5&&t-lastSlider<.12)return;
    lastCue[i]=t;
    const chord=t<changeAt?previous:notes;
    function ping(part,n,at,v,x=.04,tail=1.51){
      note(part,n,t+at,.01,.108,tail,v,x,1.1,true);
    }
    if(i<5){
      lastSlider=t;
      const n=chord[[3,2,4,1,3][i]]+12;
      const pan=.14*(i-2);
      ping(['harp','piano','stars','piano','harp'][i],n,0,.053,pan,.89);
      ping('stars',i===2?n+12:chord[4]+12,.075,.023,-pan,1.21);
    }else if(i===5){
      quiet=false;refresh();
      if(movement===5&&century<10){row=null;next=t+.51}
      for(let j=0;j<4;j++)ping('harp',chord[j+1]+12,j*.126,.056,-.28+j*.19,2.33);
      note('horn',chord[1],t,.3,.56,1.9,.046,-.08,1.4,true);
    }else if(i===6){
      quiet=true;refresh();
      ping('piano',chord[2]+12,0,.086,-.05);
      ping('stars',chord[4]+12,.235,.079,.14,1.93);
    }else if(i===7){
      quiet=false;refresh();
      ping('harp',chord[4]+12,0,.069,.15);
      ping('piano',chord[3]+12,.13,.079,-.08,1.8);
      ping('stars',chord[3]+24,.155,.015,-.19,2.42);
    }else if(i===8){
      for(let j=0;j<6;j++){
        const n=chord[1+j%4]+(j<4?12:24);
        ping('stars',n,.105*j,.042,.43-.18*j,2.24);
      }
      note('strings',chord[3],t,.3,.48,2.2,.039,.32,-3,true);
    }else{
      // Land on D, with a single wide cadence before a quieter epilogue.
      quiet=false;century=10;row=null;step=0;next=t+.74;
      refresh();
      for(const [n,at] of [[57,0],[62,.16],[66,.31],[69,.53],[74,.74],[78,1.28],[81,1.98]]){
        ping('harp',n,at,.061,(n-69)/34,3.25);
      }
      note('horn',50,t+.49,.52,1.33,2.7,.062,.03,0,true);
    }
  }
  document.addEventListener('visibilitychange',()=>{hidden=document.hidden;sync()});
  window.addEventListener('pagehide',()=>{hidden=true;sync()});
  window.addEventListener('pageshow',()=>{hidden=document.hidden;sync()});
  return {enable,update,cue,warp};
})();
