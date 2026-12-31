// 最初の向きは必ず入らない。2回裏返して元の向きに戻ると入る。横のズレも合っていないと入らない
let flips,tries,state,side,ang,act,actT,ok,hold;const NOW=()=>performance.now();
function fresh(){flips=0;tries=0;state='play';side=0;ang=0;act=null;actT=-9999;ok=false;hold=0;restart();say('USBを挿してください')}
const sway=()=>Math.sin((NOW()-hold)/620)*Math.min(W*.13,62),TOL=17;
function flip(){if(state!=='play'||act)return;flips++;side^=1;act='flip';actT=NOW();noise(.09,.22,900);say(flips===1?'逆だったかも':flips===2?'もう一回、逆':'もう何回目か分からない')}
let dx=0;function push(){if(state!=='play'||act)return;dx=sway();tries++;act='push';actT=NOW();ok=Math.abs(dx)<TOL&&flips>=2;noise(.07,.2,500)}
function hit(){if(ok){state='in';noise(.08,.8,1500);tone(660,.18,.14);setTimeout(()=>tone(990,.4,.14),window.rec?0:130);buzz([20,40,20]);say(flips%2?'入った':'最初の向きで入った');
  ending((flips%2?'':'最初と同じ向きだった。')+'裏返した回数 '+flips+'回、挿した回数 '+tries+'回。','USBを'+flips+'回裏返して'+tries+'回目で挿した。'+(flips%2?'':'最初と同じ向きだった'))}
 else{noise(.12,.8,260);buzz(45);say(Math.abs(dx)>=TOL?'ずれてる':flips?'こっちでもない':'入らない')}}
$('flip').onclick=flip;$('push').onclick=push;$('again').onclick=fresh;
onkeydown=e=>{const f={ArrowUp:push,ArrowDown:flip}[e.key];if(f){e.preventDefault();f()}};
let struck=false;
function draw(){const t=NOW(),u=Math.min(W,480),cx=W/2,py=H*.3,k=u/480;let x=sway(),lift=0,q=1;
 if(act==='flip'){q=Math.cos(Math.PI*clamp((t-actT)/300));if(t-actT>300)act=null}
 if(act==='push'){const p=(t-actT)/170;x=dx;if(p>=1&&!struck){struck=true;hit()}lift=ok&&state==='in'?1:p<1?p*.62:Math.max(0,.62-(p-1)*.35);if(state!=='in'&&p>2.8){act=null;struck=false;hold+=t-actT}}
 if(state==='in'){lift=1;x=dx*Math.max(0,1-(t-actT-170)/120)}else if(state==='play'&&!act)struck=false;
 g.fillStyle='#a8432f';g.fillRect(0,0,W,H);g.fillStyle='#98392a';for(let i=-H;i<W;i+=44){g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.lineTo(i+H+14,0);g.lineTo(i+14,H);g.fill()}
 g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,py+62*k,W,12);g.fillStyle='#c9ced4';g.fillRect(0,py-58*k,W,120*k);g.fillStyle='#e6e9ec';g.fillRect(0,py-58*k,W,10*k);g.fillStyle='#aeb5bd';g.fillRect(0,py+48*k,W,14*k);
 const pw=132*k,ph=50*k;g.fillStyle='#7f8790';g.beginPath();g.roundRect(cx-pw/2-7,py-ph/2-7,pw+14,ph+14,6);g.fill();g.fillStyle='#14171b';g.fillRect(cx-pw/2,py-ph/2,pw,ph);g.fillStyle='#f3f3ee';g.fillRect(cx-pw/2+9,py-ph/2+5,pw-18,15*k);g.fillStyle='#d9a441';for(let i=0;i<4;i++)g.fillRect(cx-pw/2+20*k+i*27*k,py-ph/2+14*k,13*k,6*k);
 const y0=H*.56,y=y0+(py-56*k-y0)*lift,vis=q>=0?side:1-side,s=Math.max(.05,Math.abs(q)),front=act==='flip'&&(t-actT)<150?side^1:side;
 g.save();g.translate(cx+x,y);if(state==='play')g.rotate(x*.0009);g.scale(s,1);
 const mw=122*k,mh=92*k;if(lift>.95){g.beginPath();g.rect(-W,py+ph/2-y-4,W*2,H*2);g.clip()}
 g.fillStyle='#d5dbe0';g.fillRect(-mw/2,0,mw,mh);g.fillStyle='#f4f6f7';g.fillRect(-mw/2,0,9*k,mh);g.fillStyle='#9ba4ac';g.fillRect(mw/2-7*k,0,7*k,mh);g.fillStyle='#59636c';for(const h of[-1,1])g.fillRect(h*30*k-11*k,24*k,22*k,22*k);if(front)g.fillRect(-1.5,0,3,mh);
 g.fillStyle='#272b30';g.beginPath();g.roundRect(-88*k,mh-4,176*k,150*k,14*k);g.fill();g.fillStyle='#363c43';g.beginPath();g.roundRect(-88*k,mh-4,20*k,150*k,10*k);g.fill();
 if(!front){g.strokeStyle=g.fillStyle='#f3f3ee';g.lineWidth=5*k;const c0=mh+110*k;g.beginPath();g.moveTo(0,c0);g.lineTo(0,mh+26*k);g.moveTo(0,c0-20*k);g.lineTo(-24*k,c0-38*k);g.lineTo(-24*k,c0-52*k);g.moveTo(0,c0-34*k);g.lineTo(24*k,c0-50*k);g.lineTo(24*k,c0-62*k);g.stroke();g.beginPath();g.arc(0,c0,8*k,0,TAU);g.fill();g.beginPath();g.moveTo(-9*k,mh+30*k);g.lineTo(9*k,mh+30*k);g.lineTo(0,mh+14*k);g.fill();g.fillRect(18*k,c0-72*k,12*k,12*k);g.beginPath();g.arc(-24*k,c0-54*k,6*k,0,TAU);g.fill()}
 g.fillStyle='#1b1e22';g.fillRect(-28*k,mh+144*k,56*k,34*k);g.fillRect(-13*k,mh+176*k,26*k,H);g.restore()}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
