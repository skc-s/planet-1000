'use strict';
let flight=null;
function confirmJump(){
  if(mode!=='play'||filmOpen||flight||state.y>=3026)return;
  const check=$('#launchCheck');
  check.innerHTML='<div class="lessonTop">'+slime(28)+'<h2 id="jumpTitle">'+L('3026年へ跳びますか？','Jump to 3026?')+'</h2></div><p>'+
    L('今の政策に合わせて、ミントが質問に答えるよ。選んだ答えとその後は、地球の記録に残るよ。','Mint will answer every remaining question using your current policies. You can read the choices and their effects in Earth’s journal.')+
    '</p><p>'+L('途中で画面をタップすれば、その年で止まれるよ。','Tap the screen during the jump to stop in that year.')+'</p><div class="actions"><button id="cancelJump">'+
    L('戻る','Go back')+'</button><button id="confirmJump" class="primary">'+icon('rocket')+L('跳ぶ','Jump')+'</button></div>';
  $('#cancelJump').onclick=()=>check.close();
  $('#confirmJump').onclick=beginFlight;
  check.showModal()
}
function beginFlight(){
  $('#launchCheck').close();
  flight={from:state.y,time:0,last:0,savedAt:state.y};
  elapsed=0;notice='';noticeUntil=0;state.stopAt=0;
  $('#play').inert=true;
  document.body.classList.add('cinema','flying');
  $('#flight').hidden=false;
  $('#flightTitle').innerHTML='<div>'+icon('rocket')+L('時間跳躍','TIME JUMP')+'</div><strong></strong>'+L('<small>年</small>','')+'<span><i></i></span>';
  $('#flightInfo div').textContent=L('今の政策で、未来を育てています','Your policies are shaping the future');
  $('#land').innerHTML=icon('pause')+L('タップしてここで止まる','Tap to stop here');
  $('#land').focus({preventScroll:true});
  music.update(state);music.warp(true);
  old=0;lastPaint=-1;flyFrame(0)
}
function flyFrame(ms){
  if(!flight)return;
  const f=flight;
  if(f.last&&ms>f.last)f.time+=ms-f.last;
  f.last=ms;
  const p=Math.min(1,f.time/5700),ease=p*p*(3-2*p);
  const target=f.from+Math.floor((3026-f.from)*ease);
  if(target>state.y){
    flyTo(state,target);
    if(state.y>=f.savedAt+100){save();f.savedAt=state.y}
  }
  if(p>=1){landFlight();return}
  $('#flightTitle strong').textContent=state.y;
  $('#flightTitle i').style.transform='scaleX('+((state.y-2026)/1000)+')';
  sky.warp(motion.matches?-1:p)
}
function landFlight(){
  if(!flight)return;
  flight=null;
  music.warp(false);sky.warp(-1);music.update(state);
  $('#flight').hidden=true;document.body.classList.remove('cinema','flying');
  $('#play').inert=false;
  old=0;elapsed=0;lastPaint=-1;sceneId=-1;
  if(state.y===3026){
    view('end');music.cue(9)
  }else{
    paused=true;state.rest=5.12;view('play');
    if(state.pending===-1)say(L(state.y+'年に着いたよ。再生で続きを始めよう。','You landed in '+state.y+'. Press Play to continue.'),5,'arrived');
    $('#pause').focus({preventScroll:true})
  }
  save()
}
document.addEventListener('keydown',e=>{if(flight&&e.key==='Escape')landFlight()});
