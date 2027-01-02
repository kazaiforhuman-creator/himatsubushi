// 10本続けて挿す。口の白い板が上ならマークの面、下なら裏の面で入る。向きと横の位置が合えば必ず一発で入る。最後は Type-C でどちらでも入る
const N=10;let n,first,miss,t0,secs,up,side,act,actT,ok,state,born,inT,dir,dx=0,struck=false;const NOW=()=>performance.now();
const isC=()=>n===N,fits=()=>isC()||(side===0)===up;
function fresh(){n=0;first=0;t0=0;secs=0;restart();next()}
function next(){n++;miss=0;act=null;actT=-9999;ok=false;struck=false;state='play';born=NOW();dir=Math.random()<.5?-1:1;
 up=n===1||n!==2&&Math.random()<.5;side=n<3?0:Math.random()<.5?0:1;
 say(n===1?'白い板が上なら マークを表に':n===2?'白い板が下なら マークを裏に':isC()?'最後は Type-C':n+'本目')}
const sway=()=>dir*Math.cos((NOW()-born)/(640-n*22))*Math.min(W*.13,62),TOL=17,begin=()=>t0||=NOW();
function flip(){if(state!=='play'||act)return;begin();side^=1;act='flip';actT=NOW();noise(.09,.22,900);if(isC())say('裏返さなくても入る')}
function push(){if(state!=='play'||act)return;begin();dx=sway();act='push';actT=NOW();ok=Math.abs(dx)<TOL&&fits();noise(.07,.2,500)}
function hit(){if(!ok){miss++;noise(.12,.8,260);buzz(45);say(Math.abs(dx)>=TOL?'ずれてる':'向きが逆');return}
 state='in';inT=NOW();if(!miss)first++;noise(.08,.8,1500);tone(miss?520:660+n*30,.16,.14);buzz(20);say(isC()?'どっち向きでも入る':miss?'入った':'一発');
 if(isC()){secs=Math.round((NOW()-t0)/100)/10;const v=first*1e4-secs;let b=null;try{b=JSON.parse(localStorage.usbBest||'null');if(!b||v>b.v)localStorage.usbBest=JSON.stringify({v,first,secs})}catch(e){}
  ending((first===N?'10本ぜんぶ一発。':'10本のうち'+first+'本が一発。')+secs+'秒。'+(b?v>b.v?'自己ベスト更新':'自己ベストは'+b.first+'本、'+b.secs+'秒':''),'USBを10本挿して、'+(first===N?'ぜんぶ':first+'本')+'一発で入った。'+secs+'秒')}}
$('flip').onclick=flip;$('push').onclick=push;$('again').onclick=fresh;
onkeydown=e=>{const f={ArrowUp:push,ArrowDown:flip}[e.key];if(f){e.preventDefault();f()}};
function draw(){const t=NOW(),u=Math.min(W,480),cx=W/2,py=H*.3,k=u/480;let x=sway(),lift=0,q=1;
 if(act==='flip'){q=Math.cos(Math.PI*clamp((t-actT)/300));if(t-actT>300)act=null}
 if(act==='push'){const p=(t-actT)/170;x=dx;if(p>=1&&!struck){struck=true;hit()}lift=ok&&state==='in'?1:p<1?p*.62:Math.max(0,.62-(p-1)*.35);if(state!=='in'&&p>2.8){act=null;born+=t-actT;struck=false}}
 if(state==='in'&&!isC()&&t-inT>430){next();return draw()}
 const E=a=>1-(1-clamp(a))**3,ox=state==='in'?(isC()?0:-W*clamp((t-inT-290)/140)**2):W*(1-E((t-born)/220));
 if(state==='in'){lift=1;x=dx*Math.max(0,1-(t-actT-170)/120)}else if(state==='play'&&!act)struck=false;
 g.fillStyle='#a8432f';g.fillRect(0,0,W,H);g.fillStyle='#98392a';for(let i=-H;i<W;i+=44){g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.lineTo(i+H+14,0);g.lineTo(i+14,H);g.fill()}
 g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,py+62*k,W,12);g.fillStyle='#c9ced4';g.fillRect(0,py-58*k,W,120*k);g.fillStyle='#e6e9ec';g.fillRect(0,py-58*k,W,10*k);g.fillStyle='#aeb5bd';g.fillRect(0,py+48*k,W,14*k);
 g.textAlign='center';g.fillStyle='#fff8e6';g.font='700 '+Math.max(15,20*k)+'px "Yu Gothic UI",Meiryo,sans-serif';g.fillText(n+' / '+N+'　一発 '+first+'本　'+(t0?state==='in'&&isC()?secs:(t-t0)/1000:0).toFixed(1)+'秒',W/2,py-76*k);
 g.save();g.translate(ox,0);
 const C=isC(),pw=(C?92:132)*k,ph=(C?34:50)*k;g.fillStyle='#7f8790';g.beginPath();g.roundRect(cx-pw/2-7,py-ph/2-7,pw+14,ph+14,C?24*k:6);g.fill();g.fillStyle='#14171b';g.beginPath();g.roundRect(cx-pw/2,py-ph/2,pw,ph,C?17*k:0);g.fill();
 if(C){g.fillStyle='#59636c';g.fillRect(cx-pw/2+18*k,py-4*k,pw-36*k,8*k)}
 else{g.save();g.translate(cx,py);if(!up)g.scale(1,-1);g.fillStyle='#f3f3ee';g.fillRect(-pw/2+9*k,-ph/2+5*k,pw-18*k,16*k);g.fillStyle='#d9a441';for(let i=0;i<4;i++)g.fillRect(-pw/2+19*k+i*27*k,-ph/2+21*k,13*k,6*k);g.restore()}
 const y0=H*.56,y=y0+(py-56*k-y0)*lift,s=Math.max(.05,Math.abs(q)),front=act==='flip'&&(t-actT)<150?side^1:side;
 g.save();g.translate(cx+x,y);if(state==='play')g.rotate(x*.0009);g.scale(s,1);
 const mw=(C?82:122)*k,mh=92*k;if(lift>.95){g.beginPath();g.rect(-W,py+ph/2-y-4,W*2,H*2);g.clip()}
 if(C){g.fillStyle='#d5dbe0';g.beginPath();g.roundRect(-mw/2,0,mw,mh+10*k,15*k);g.fill();g.fillStyle='#f4f6f7';g.fillRect(-mw/2+6*k,14*k,6*k,mh-14*k)}else{g.fillStyle='#d5dbe0';g.fillRect(-mw/2,0,mw,mh);g.fillStyle='#f4f6f7';g.fillRect(-mw/2,0,9*k,mh);g.fillStyle='#9ba4ac';g.fillRect(mw/2-7*k,0,7*k,mh);g.fillStyle='#59636c';for(const h of[-1,1])g.fillRect(h*30*k-11*k,24*k,22*k,22*k);if(front)g.fillRect(-1.5,0,3,mh);}
 g.fillStyle='#272b30';g.beginPath();g.roundRect(-88*k,mh-4,176*k,150*k,14*k);g.fill();g.fillStyle='#363c43';g.beginPath();g.roundRect(-88*k,mh-4,20*k,150*k,10*k);g.fill();
 if(!front&&!C){g.strokeStyle=g.fillStyle='#f3f3ee';g.lineWidth=5*k;const c0=mh+110*k;g.beginPath();g.moveTo(0,c0);g.lineTo(0,mh+26*k);g.moveTo(0,c0-20*k);g.lineTo(-24*k,c0-38*k);g.lineTo(-24*k,c0-52*k);g.moveTo(0,c0-34*k);g.lineTo(24*k,c0-50*k);g.lineTo(24*k,c0-62*k);g.stroke();g.beginPath();g.arc(0,c0,8*k,0,TAU);g.fill();g.beginPath();g.moveTo(-9*k,mh+30*k);g.lineTo(9*k,mh+30*k);g.lineTo(0,mh+14*k);g.fill();g.fillRect(18*k,c0-72*k,12*k,12*k);g.beginPath();g.arc(-24*k,c0-54*k,6*k,0,TAU);g.fill()}
 g.fillStyle='#1b1e22';g.fillRect(-28*k,mh+144*k,56*k,34*k);g.fillRect(-13*k,mh+176*k,26*k,H);g.restore();g.restore()}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
