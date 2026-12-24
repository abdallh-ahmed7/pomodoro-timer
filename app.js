let mode='focus', total=25*60, left=total, timer=null;
const $=id=>document.getElementById(id);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function sessions(){const s=JSON.parse(localStorage.getItem('pomodoro')||'{}');return s[today()]||0}
function addSession(){const s=JSON.parse(localStorage.getItem('pomodoro')||'{}');s[today()]=(s[today()]||0)+1;localStorage.setItem('pomodoro',JSON.stringify(s))}
function draw(){
  $('time').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
  $('fill').style.width=((total-left)/total*100)+'%';
  $('mode').textContent=mode==='focus'?'وقت التركيز':'وقت الراحة';
  $('sessions').textContent=sessions();
  document.title=$('time').textContent+' · بومودورو';
}
function setMode(m){
  mode=m; total=left=(m==='focus'?+$('focus-min').value:+$('break-min').value)*60; draw();
}
let audioCtx=null; // one shared context; browsers cap how many can exist
function beep(){
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  const ctx=audioCtx;
  if(ctx.state==='suspended')ctx.resume();
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.connect(g);g.connect(ctx.destination);o.frequency.value=880;
  g.gain.setValueAtTime(.15,ctx.currentTime);o.start();o.stop(ctx.currentTime+.6);
}
function tick(){
  left--;
  if(left<0){
    beep();
    if(mode==='focus')addSession();
    setMode(mode==='focus'?'break':'focus');
    return;
  }
  draw();
}
$('toggle').onclick=()=>{
  if(timer){clearInterval(timer);timer=null;$('toggle').textContent='كمل'}
  else{timer=setInterval(tick,1000);$('toggle').textContent='إيقاف مؤقت'}
};
$('reset').onclick=()=>{clearInterval(timer);timer=null;$('toggle').textContent='ابدأ';setMode(mode)};
$('skip').onclick=()=>{if(mode==='focus')addSession();setMode(mode==='focus'?'break':'focus')};
$('focus-min').onchange=$('break-min').onchange=()=>{if(!timer)setMode(mode)};
draw();
