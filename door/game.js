// センサーのランプが緑の間に近づく(か手を振る)と開く。ほかの客が来ると、必ずすぐ開く
let pos,view,open,openTill,miss,state,guest,nextGuest,lampAt,waveT,bump,walkT,byGuest,startAt;
const NOW=()=>performance.now();
const CYCLE=2600,GREEN=750,lit=()=>state==='play'&&!guest&&(NOW()-lampAt)%CYCLE>CYCLE-GREEN;
function fresh(){const t=NOW();pos=0;view=0;open=0;openTill=0;miss=0;state='play';guest=null;nextGuest=t+9000;lampAt=t;waveT=bump=walkT=-9999;byGuest=false;startAt=t;restart();say('店に入ってください')}
function chime(){tone(784,.35,.16);setTimeout(()=>tone(622,.5,.16),window.rec?0:160)}
function doOpen(ms,g){openTill=NOW()+ms;byGuest=g;noise(.5,.12,420);if(!g)chime()}
function ignore(t){miss++;say(t);noise(.05,.2,300)}
function sense(t){if(NOW()<openTill)return;if(lit()){doOpen(2300,false);say('開いた。今のうち');buzz(30)}else ignore(t)}
const NG=['反応しない','無視された','見えてないのか','まだ反応しない','いる。ここにいる'];
function fwd(){if(state!=='play')return;walkT=NOW();if(pos<2){pos++;noise(.06,.25,220);if(pos===2)sense(NG[miss%NG.length]);else if(!miss)say('店に入ってください')}
 else if(open>.55){state='in';const n=miss;say(byGuest?'人のついでに入れた':'入れた');tone(880,.4,.12);
  ending((byGuest?'ほかの客のついでに入れた。':'自分の力で入れた。')+(n?'無視された回数 '+n+'回。':'一度も無視されなかった。'),'自動ドアに'+n+'回無視されてから'+(byGuest?'、ほかの客のついでに':'')+'入店した')}
 else{bump=NOW();miss++;noise(.18,.8,170);buzz(60);say(NOW()<openTill+900&&open>0?'閉まった':'ゴン')}}
function back(){if(state!=='play'||!pos)return;walkT=NOW();pos--;noise(.06,.2,220);if(miss)say('一回下がってみる')}
function wave(){if(state!=='play')return;waveT=NOW();if(pos===2)sense('手を振っても無視');else say('遠い')}
$('fwd').onclick=fwd;$('back').onclick=back;$('wave').onclick=wave;$('again').onclick=fresh;
onkeydown=e=>{const f={ArrowUp:fwd,ArrowDown:back,w:wave}[e.key];if(f){e.preventDefault();f()}};
function person(x,y,s,col,o={}){g.save();g.translate(x,y);g.scale(s,s);const st=Math.sin(o.step||0)*9;g.lineCap='round';g.lineWidth=17;g.strokeStyle='#22293a';
 g.beginPath();g.moveTo(-13,-62);g.lineTo(-13,-6-Math.max(0,st));g.moveTo(13,-62);g.lineTo(13,-6-Math.max(0,-st));g.stroke();
 g.strokeStyle=col;g.lineWidth=15;g.beginPath();g.moveTo(-30,-134);g.lineTo(-41,-84);g.moveTo(30,-134);if(o.wave!=null){g.lineTo(52,-160);g.lineTo(52+Math.sin(o.wave)*20,-205)}else g.lineTo(41,-84);g.stroke();
 g.fillStyle=col;g.beginPath();g.roundRect(-34,-148,68,94,20);g.fill();g.fillStyle='#f1c7a5';g.beginPath();g.arc(0,-178,25,0,TAU);g.fill();g.fillStyle='#2c2320';g.beginPath();
 if(o.front){g.arc(0,-183,26,Math.PI,TAU);g.fill();g.beginPath();g.arc(-8,-175,2.6,0,TAU);g.arc(8,-175,2.6,0,TAU);g.fill();g.strokeStyle='#2c2320';g.lineWidth=2.5;g.beginPath();g.arc(0,-170,6,.2,2.9);g.stroke()}else{g.arc(0,-181,27,0,TAU);g.fill()}
 g.restore()}
function draw(){const t=NOW();if(state==='play'&&!guest&&t>nextGuest){guest={t0:t};doOpen(1500,true);say('ほかの客には開く')}
 if(guest&&t-guest.t0>2300){guest=null;nextGuest=t+11000;lampAt=t}
 open+=((t<openTill||state==='in'?1:0)-open)*.16;view+=(pos-view)*.18;
 const u=Math.min(W,520),cx=W/2,fl=H*.62,dw=u*.62,dh=Math.min(H*.36,u*.8),top=fl-dh;
 g.fillStyle='#2f4a7a';g.fillRect(0,0,W,H);g.fillStyle='#e8e2d2';g.fillRect(0,top-62,W,dh+62);g.fillStyle='#d8513c';g.fillRect(0,top-62,W,15);g.fillStyle='#8d98a8';g.fillRect(0,fl,W,H-fl);
 g.fillStyle='#7c8797';for(let i=1;i<5;i++)g.fillRect(0,fl+(H-fl)*i*i/18,W,2);
 g.save();g.beginPath();g.rect(cx-dw/2,top,dw,dh);g.clip();g.fillStyle='#fff3c9';g.fillRect(cx-dw/2,top,dw,dh);
 for(let r=0;r<3;r++){g.fillStyle='#b98d52';g.fillRect(cx-dw/2,top+dh*(.3+r*.23),dw,6);for(let i=0;i<9;i++){g.fillStyle=['#d8513c','#3f8f6b','#f4c95d','#5b7fc4'][(i*3+r)%4];g.fillRect(cx-dw/2+8+i*dw/9,top+dh*(.3+r*.23)-24,dw/9-9,24)}}
 g.fillStyle='#ead9a8';g.fillRect(cx-dw/2,fl-dh*.14,dw,dh);
 const gt=guest?(t-guest.t0)/2300:0;if(guest&&gt<.42)person(cx+dw*.2,fl-dh*.08*(1-gt/.42),.55+.32*gt/.42,'#e08a3c',{front:1,step:t/70});
 if(state==='in')person(cx,fl-dh*.07,.72,'#3f8f6b',{step:t/80});
 const hw=dw/2;for(const sd of[-1,1]){const x=sd<0?cx-hw-open*hw*.93:cx+open*hw*.93;g.fillStyle='rgba(160,215,226,.62)';g.fillRect(x,top,hw,dh);g.strokeStyle='#59677b';g.lineWidth=6;g.strokeRect(x+3,top+3,hw-6,dh-6);g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(x+hw*.2,top+dh*.5);g.lineTo(x+hw*.6,top+dh*.1);g.lineTo(x+hw*.75,top+dh*.1);g.lineTo(x+hw*.2,top+dh*.68);g.fill()}
 g.restore();g.strokeStyle='#59677b';g.lineWidth=8;g.strokeRect(cx-dw/2,top,dw,dh);
 const on=lit()||guest||t<openTill;g.fillStyle='#22293a';g.beginPath();g.roundRect(cx-34,top-36,68,27,6);g.fill();g.fillStyle=on?'#5cf08a':'#c33d33';g.beginPath();g.arc(cx,top-22.5,8,0,TAU);g.fill();if(on){g.fillStyle='rgba(92,240,138,.3)';g.beginPath();g.arc(cx,top-22.5,17,0,TAU);g.fill()}
 if(guest&&gt>=.42){const q=(gt-.42)/.58;person(cx+dw*.2+q*W*.6,fl+(H-fl)*.16*q,.87+.4*q,'#e08a3c',{front:1,step:t/70})}
 if(state!=='in'){const z=view/2,b=Math.max(0,1-(t-bump)/220);person(cx-6-dw*.13*z+Math.sin(b*20)*b*8,fl+(H-fl)*(.62-.52*z)-b*8,1.75-.62*z,'#3f8f6b',{step:t-walkT<260?t/45:0,wave:t-waveT<900?t/60:null})}}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
