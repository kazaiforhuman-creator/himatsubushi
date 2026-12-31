// 器の線(REF g)と前回の印を見て、いつ離すかを決める。1回だけ注げる。注ぐ勢いはだんだん増え、離しても少し出る。毎回同じ出方なので、慣れれば合わせられる
const NOW=()=>performance.now(),FULL=400,BOTTLE=500;
// お題は日替わり。2027/1/4 が 100g
const LIST=[100,37,150,80,210,55,120,180,64,240,90,45,135,190,72,111,160,50,225,85],day=new Date(),
 goal=LIST[((Math.round((Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())-Date.UTC(2027,0,4))/864e5)%20)+20)%20];
const REF=goal<=80?100:goal<180?200:300;
let prev=null,state,gr,rate,held,tilt,at,last,tries=0,snd=0,final,spill;
function fresh(){state='ready';gr=rate=held=tilt=spill=0;last=NOW();restart();say('しょうゆを\n目分量で '+goal+'g')}
function down(){if(state!=='ready')return;state='pour';tries++;last=NOW()}
function up(){if(state==='pour'&&held<.4){state='ready';tries--;gr=rate=held=0;say('まだ出てない\n長めに押して')}else if(state==='pour'){state='tail';at=NOW()}}
const RANK=[[0,'人間はかり'],[.03,'料理人の手'],[.1,'味見すれば平気'],[.25,'家庭の味']],OVER=[[.6,'水で薄めよう'],[1.5,'ごはんが足りない'],[9e9,'海']],LESS=[[.5,'減塩'],[.85,'気持ちだけ'],[9e9,'香り']];
function rank(n){const d=(n-goal)/goal,f=l=>l.find(r=>Math.abs(d)<=r[0]);return(f(RANK)||f(d>0?OVER:LESS))[1]}
function step(d){
 if(state==='pour'){held+=d;const t=held-.25;rate=t<0?0:(14+46*Math.min(1,t/2.5)**1.5)*(1+.22*Math.sin(held*15));if(gr>=BOTTLE){state='tail';at=NOW();rate=0}}
 else if(state==='tail')rate*=Math.exp(-d/.18);
 tilt+=((state==='pour'?1:0)-tilt)*Math.min(1,d*(state==='pour'?14:7));gr=Math.min(BOTTLE,gr+rate*d);if(gr>FULL)spill=gr-FULL}
function update(){const t=NOW();let n=Math.min(60,Math.round((t-last)/5));last+=n*5;if(t-last>300)last=t;while(n-->0)step(.005);
 if(rate>3&&t-snd>75){snd=t;noise(.13,.12+rate/400,500+gr*3+Math.sin(held*15)*140)}
 if(state==='tail'&&t-at>1000){state='count';at=t;final=Math.round(gr);say('……')}
 if(state==='count'){if(t-snd>55){snd=t;tone(700,.04,.05)}
  if(t-at>1100){state='done';at=t;const r=rank(final),gap=final-goal;say(final+'g\n'+r);
   if(Math.abs(gap)<=goal*.1){tone(660,.18,.14);setTimeout(()=>tone(990,.4,.14),window.rec?0:130)}else noise(.3,.6,180);buzz(40);
   ending('お題 '+goal+'g'+(gap?'より '+Math.abs(gap)+'g '+(gap>0?'多い':'少ない'):'ぴったり')+'。'+tries+'回目。','しょうゆを目分量で'+goal+'g注いだら'+final+'gだった（'+tries+'回目）\n判定は「'+r+'」')}}}
const P=$('pour');P.onpointerdown=e=>{e.preventDefault();P.setPointerCapture(e.pointerId);down()};P.onpointerup=P.onpointercancel=P.onlostpointercapture=up;oncontextmenu=e=>e.preventDefault();onblur=up;
onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&state==='ready'&&(e.target===P||e.target===document.body)){e.preventDefault();down()}else if(state==='pour')e.preventDefault()};onkeyup=e=>{if(e.key===' '||e.key==='Enter')up()};
$('again').onclick=()=>{prev=final;fresh()};
// 半球の器に v(0〜1) 入れたときの深さ(0〜1)
function depth(v){let a=0,b=1;for(let i=0;i<20;i++){const h=(a+b)/2;h*h*(3-h)/2<v?a=h:b=h}return a}
function draw(){update();const k=Math.min(W/480,H/760,1.15),cx=W/2,R=118*k,ty=Math.min(H*(window.rec?.74:.6),H-150),by=ty-92*k,cy=by-R;
 g.fillStyle='#e8b84a';g.fillRect(0,0,W,H);g.fillStyle='#e0ad3a';for(let x=cx%48-48;x<W;x+=48)g.fillRect(x,0,24,ty);
 g.fillStyle='#8a5a34';g.fillRect(0,ty,W,H);g.fillStyle='#754926';g.fillRect(0,ty,W,9*k);
 if(spill){g.fillStyle='#3a1a10';g.beginPath();g.ellipse(cx,ty+20*k,(110+spill*1.6)*k,(8+spill*.12)*k,0,0,TAU);g.fill()}
 // はかり
 g.fillStyle='#fff8e6';g.beginPath();g.roundRect(cx-112*k,by+10*k,224*k,84*k,[8*k,8*k,14*k,14*k]);g.fill();g.fillStyle='#d8cfb8';g.fillRect(cx-112*k,by+82*k,224*k,6*k);g.fillStyle='#aeb5bd';g.beginPath();g.roundRect(cx-126*k,by-2*k,252*k,14*k,5*k);g.fill();
 g.fillStyle='#1f2a26';g.beginPath();g.roundRect(cx-66*k,by+24*k,132*k,48*k,6*k);g.fill();g.fillStyle='#9be3a8';g.textAlign='center';g.font=`700 ${32*k}px Consolas,monospace`;
 const shown=state==='done'?final:state==='count'?Math.round(final*(1-(1-clamp((NOW()-at)/1000))**3)):null;g.fillText(shown===null?'??? g':shown+' g',cx,by+59*k);
 // 器としょうゆ
 const h=depth(clamp(gr/FULL)),ly=by-4*k-(R-8*k)*h,wob=rate>3?Math.sin(NOW()/45)*1.6*k:0;g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(cx,cy,R,0,Math.PI);g.fill();
 if(gr>0){g.save();g.beginPath();g.arc(cx,cy,R-6*k,0,Math.PI);g.clip();g.fillStyle='#3a1a10';g.fillRect(cx-R,ly+wob,R*2,R*2);g.fillStyle='#6b3018';g.fillRect(cx-R,ly+wob,R*2,4*k);g.restore()}
 // 基準の線と前回の印。文字は器の右に出し、近いときは上下にずらす
 {const Y=v=>by-4*k-(R-8*k)*depth(clamp(v/FULL)),ry=Y(REF),line=(v,t,col,dash,ty)=>{const y=Y(v),x=Math.sqrt(Math.max(0,R*R-(y-cy)**2));g.strokeStyle=col;g.lineWidth=3*k;g.lineCap='butt';g.setLineDash(dash);g.beginPath();g.moveTo(cx-x+4*k,y);g.lineTo(cx+x-4*k,y);g.stroke();g.setLineDash([]);g.fillStyle='#1d2f2a';g.textAlign='left';g.font=`800 ${Math.max(13,17*k)}px "Yu Gothic UI","Hiragino Kaku Gothic ProN",Meiryo,sans-serif`;g.fillText(t,cx+Math.max(x+8*k,R*.72),ty)};
 if(prev>0&&prev<FULL){const y=Y(prev),gap=Math.max(16,20*k);line(prev,'前回'+prev+'g','#fff',[4*k,5*k],(Math.abs(y-ry)<gap?ry+(y<ry?-gap:gap):y)+5*k)}
 line(REF,REF+'g','#c8452f',[],ry+5*k);g.textAlign='center'}
 if(spill){g.strokeStyle='#3a1a10';g.lineWidth=9*k;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.arc(cx,cy,R+3*k,s<0?Math.PI*.62:0,s<0?Math.PI:Math.PI*.38);g.stroke()}}
 g.strokeStyle='#fff';g.lineWidth=5*k;g.lineCap='round';g.beginPath();g.arc(cx,cy,R,0,Math.PI);g.stroke();g.globalAlpha=.7;g.lineWidth=6*k;g.beginPath();g.arc(cx,cy,R-18*k,Math.PI*.74,Math.PI*.9);g.stroke();g.globalAlpha=1;
 // ビンは左に立てておき、注ぐ間だけ注ぎ口を (mx,my) に持っていく
 const mx=cx+14*k,my=cy-46*k;if(rate>1){const w=(2+rate*.1)*k;g.fillStyle='#3a1a10';g.beginPath();g.moveTo(mx-w*.7,my);g.lineTo(mx+w*.7,my);g.lineTo(mx+w*.4-4*k,Math.min(ly,by)+4*k);g.lineTo(mx-w*.4-4*k,Math.min(ly,by)+4*k);g.fill()}
 g.save();const px=cx-182*k,py=ty-200*k;g.translate(px+(mx-px)*tilt,py+(my-py)*tilt);g.rotate(tilt*(1.7+Math.min(.25,held*.06)));
 const body=()=>{g.beginPath();g.moveTo(-13*k,14*k);g.lineTo(13*k,14*k);g.lineTo(15*k,48*k);g.quadraticCurveTo(40*k,62*k,40*k,86*k);g.lineTo(40*k,190*k);g.quadraticCurveTo(40*k,200*k,30*k,200*k);g.lineTo(-30*k,200*k);g.quadraticCurveTo(-40*k,200*k,-40*k,190*k);g.lineTo(-40*k,86*k);g.quadraticCurveTo(-40*k,62*k,-15*k,48*k);g.closePath()};
 body();g.fillStyle='#4a2114';g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-32*k,84*k,8*k,104*k);
 g.fillStyle='#fff8e6';g.fillRect(-40*k,98*k,80*k,70*k);g.fillStyle='#1d2f2a';g.font=`800 ${17*k}px "Yu Gothic UI","Hiragino Kaku Gothic ProN",Meiryo,sans-serif`;g.fillText('しょうゆ',0,139*k);
 g.fillStyle='#c8452f';g.beginPath();g.roundRect(-17*k,0,34*k,20*k,4*k);g.fill();g.restore()}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
