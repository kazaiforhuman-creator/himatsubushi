// 4つの動きの正解を当てるとドアが開く。1つごとに ○合ってる △順番ちがい ×ちがう が出るので、必ず絞り込める。初回は日替わりで全員同じ正解
const MV=['前','後','手','跳'],LEN=4,MAX=6,STEP=230;const NOW=()=>performance.now();
let ans,rows,cur,state,judgeT,shown,open,openTill,peek,guest,act,actT,view,daily=true,isDaily;
const d0=new Date,day=d0.getFullYear()+'-'+(d0.getMonth()+1)+'-'+d0.getDate();
function pick(key){let h=2166136261;for(const ch of 'door'+key)h=Math.imul(h^ch.charCodeAt(),16777619);const a=[];for(let i=0;i<LEN;i++){h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;a.push((h>>>0)%4)}return new Set(a).size<2?pick(key+'x'):a}
function mark(m,a=ans){const r=m.map((v,i)=>v===a[i]?2:0),rest=a.filter((v,i)=>m[i]!==v);m.forEach((v,i)=>{if(r[i])return;const j=rest.indexOf(v);if(j>=0){r[i]=1;rest.splice(j,1)}});return r}
function fresh(){isDaily=daily;ans=pick(daily?day:String(Math.random()));daily=false;rows=[];cur=[];state='play';shown=0;open=0;openTill=0;peek=0;guest=null;act=null;actT=-9999;view=0;restart();say('4つの動きで 開けてください')}
function move(m){if(state!=='play')return;if(!cur.length&&rows.length)say(rows.length+1+'回目');cur.push(m);act=m;actT=NOW();noise(.06,.25,[240,190,700,330][m]);if(cur.length===LEN){state='judge';judgeT=NOW()+380;shown=0;rows.push({m:cur,r:mark(cur)});cur=[]}}
function undo(){if(state==='play'&&cur.length){cur.pop();noise(.05,.15,300)}}
function chime(){tone(784,.35,.16);setTimeout(()=>tone(622,.5,.16),window.rec?0:160)}
const grid=()=>rows.map(r=>r.r.map(v=>['⬛','🟨','🟩'][v]).join('')).join('\n'),name=()=>(isDaily?'今日の自動ドア':'自動ドア');
function judged(){const n=rows.length,ok=rows[n-1].r.filter(v=>v===2).length;
 if(ok===LEN){state='in';act=null;actT=NOW();openTill=1e15;chime();buzz([20,40,20]);say('開いた');ending((isDaily?'今日の正解を':'')+n+'回目で当てて、自分の力で入れた。',name()+'、'+n+'回目で開いた\n'+grid());return}
 if(n===MAX){state='in';actT=NOW()+900;guest={t0:NOW()};openTill=1e15;noise(.5,.12,420);say('ほかの客のついでに入れた');ending('自分では開けられず、ほかの客のついでに入れた。正解は '+ans.map(v=>MV[v]).join('・')+'。',name()+'、'+MAX+'回無視されて、ほかの客のついでに入った\n'+grid());return}
 state='play';peek=ok;actT=-9999;act=null;openTill=NOW()+520;noise(.12,.2+ok*.1,300);
 say(['無視された','ちょっと気づいた','迷ってる','あと1つ'][ok]);if(n%2===0){guest={t0:NOW()+700};}}
['fwd','back','wave','jump'].forEach((id,i)=>$(id).onclick=()=>move(i));$('undo').onclick=undo;$('again').onclick=fresh;
onkeydown=e=>{const k={ArrowUp:0,ArrowDown:1,w:2,' ':3}[e.key];if(e.target.tagName==='BUTTON'&&e.key===' ')return;if(k!=null){e.preventDefault();move(k)}else if(e.key==='Backspace')undo()};
function person(x,y,s,col,o={}){g.save();g.translate(x,y);g.scale(s,s);const st=Math.sin(o.step||0)*9;g.lineCap='round';g.lineWidth=17;g.strokeStyle='#22293a';
 g.beginPath();g.moveTo(-13,-62);g.lineTo(-13,-6-Math.max(0,st));g.moveTo(13,-62);g.lineTo(13,-6-Math.max(0,-st));g.stroke();
 g.strokeStyle=col;g.lineWidth=15;g.beginPath();g.moveTo(-30,-134);g.lineTo(-41,-84);g.moveTo(30,-134);if(o.wave!=null){g.lineTo(52,-160);g.lineTo(52+Math.sin(o.wave)*20,-205)}else g.lineTo(41,-84);g.stroke();
 g.fillStyle=col;g.beginPath();g.roundRect(-34,-148,68,94,20);g.fill();g.fillStyle='#f1c7a5';g.beginPath();g.arc(0,-178,25,0,TAU);g.fill();g.fillStyle='#2c2320';g.beginPath();
 if(o.front){g.arc(0,-183,26,Math.PI,TAU);g.fill();g.beginPath();g.arc(-8,-175,2.6,0,TAU);g.arc(8,-175,2.6,0,TAU);g.fill();g.strokeStyle='#2c2320';g.lineWidth=2.5;g.beginPath();g.arc(0,-170,6,.2,2.9);g.stroke()}else{g.arc(0,-181,27,0,TAU);g.fill()}
 g.restore()}
function draw(){const t=NOW();
 if(state==='judge'){const k=Math.floor((t-judgeT)/STEP);while(shown<LEN&&k>=shown){const v=rows.at(-1).r[shown++];tone([150,330,520][v],.14,.12)}if(k>=LEN+1)judged()}
 const gt=guest?(t-guest.t0)/1900:0;if(guest&&gt>1&&state!=='in')guest=null;
 const gOpen=guest&&gt>=0&&gt<.75;if(gOpen&&!guest.s){guest.s=1;noise(.5,.12,420);if(state==='play'&&!cur.length)say('ほかの客には開く')}
 const aim=state==='in'||gOpen?1:t<openTill?peek*.11:0;open+=(aim-open)*.16;
 const u=Math.min(W,520),cx=W/2,S=Math.round(H*.53),fl=S*.84,top0=Math.max(H*.08,56)+44,dh=Math.min(fl-top0-50,u*.66),dw=Math.min(u*.62,dh*1.25),top=fl-dh,z=dh/250;
 g.fillStyle='#2f4a7a';g.fillRect(0,0,W,H);g.fillStyle='#e8e2d2';g.fillRect(0,top-46,W,dh+46);g.fillStyle='#d8513c';g.fillRect(0,top-46,W,10);g.fillStyle='#8d98a8';g.fillRect(0,fl,W,S-fl);g.fillStyle='#7c8797';g.fillRect(0,fl+(S-fl)*.45,W,2);
 g.save();g.beginPath();g.rect(cx-dw/2,top,dw,dh);g.clip();g.fillStyle='#fff3c9';g.fillRect(cx-dw/2,top,dw,dh);
 for(let r=0;r<3;r++){const y=top+dh*(.3+r*.23);g.fillStyle='#b98d52';g.fillRect(cx-dw/2,y,dw,6);for(let i=0;i<9;i++){g.fillStyle=['#d8513c','#3f8f6b','#f4c95d','#5b7fc4'][(i*3+r)%4];g.fillRect(cx-dw/2+4+i*dw/9,y-24*z,dw/9-8,24*z)}}
 g.fillStyle='#ead9a8';g.fillRect(cx-dw/2,fl-dh*.12,dw,dh);
 const P=.82*z,gx=cx+dw*.22;if(guest&&gt>=0&&gt<.4)person(gx,fl-dh*.07*(1-gt/.4),P*(.72+.28*gt/.4),'#e08a3c',{front:1,step:t/70});
 const inn=state==='in'?clamp((t-actT)/600):0;if(inn>.5)person(cx-dw*.08,fl-dh*.06*(inn-.5)*2,P*(1.12-.3*inn),'#3f8f6b',{step:inn<1?t/70:0});
 const hw=dw/2;for(const sd of[-1,1]){const x=sd<0?cx-hw-open*hw*.93:cx+open*hw*.93;g.fillStyle='rgba(160,215,226,.62)';g.fillRect(x,top,hw,dh);g.strokeStyle='#59677b';g.lineWidth=6;g.strokeRect(x+3,top+3,hw-6,dh-6);g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(x+hw*.2,top+dh*.5);g.lineTo(x+hw*.6,top+dh*.1);g.lineTo(x+hw*.75,top+dh*.1);g.lineTo(x+hw*.2,top+dh*.68);g.fill()}
 g.restore();g.strokeStyle='#59677b';g.lineWidth=8;g.strokeRect(cx-dw/2,top,dw,dh);
 const CO=['#6b7482','#f4c95d','#5cf08a'],R=rows.at(-1),lw=116;g.fillStyle='#22293a';g.beginPath();g.roundRect(cx-lw/2,top-31,lw,25,6);g.fill();
 for(let i=0;i<LEN;i++){const on=R&&(state==='judge'?i<shown:!cur.length||state==='in');g.fillStyle=on?CO[R.r[i]]:'#3a4358';g.beginPath();g.arc(cx+(i-1.5)*26,top-18.5,7,0,TAU);g.fill()}
 if(guest&&gt>=.4)person(gx+(gt-.4)/.6*W*.62,fl+(S-fl)*.3,P*1.05,'#e08a3c',{front:1,step:t/70});
 if(inn<=.5){const q=act==null?1:clamp((t-actT)/420),b=Math.sin(Math.PI*q),off=act===0?-b*.9:act===1?b*.9:0;
  person(cx-dw*.08,fl+(S-fl)*(.62+off*.34)-(act===3?b*46*z:0)-inn*(S-fl)*.8,P*(1.18+off*.1),'#3f8f6b',{step:inn||((act===0||act===1)&&q<1)?t/45:0,wave:act===2&&q<1?t/60:null})}
 // 記録の表
 const y0=S+8,bot=H-100,lh=18,rh=Math.min(44,(bot-y0-lh)/MAX),ch=rh-5,cw=Math.min(ch*1.75,64),F='"Yu Gothic UI",Meiryo,sans-serif';g.textBaseline='middle';g.textAlign='center';g.font='700 13px '+F;g.fillStyle='#fff8e6';g.fillText('○ 合ってる　△ 順番がちがう　× ちがう',cx,y0+lh/2-1);
 for(let r=0;r<MAX;r++)for(let i=0;i<LEN;i++){const x=cx+(i-1.5)*(cw+6)-cw/2,y=y0+lh+r*rh+3,row=rows[r],now=r===rows.length,v=row?row.m[i]:now?cur[i]:null,done=row&&(r<rows.length-1||state!=='judge'||i<shown);
  g.fillStyle=done?CO[row.r[i]]:'#263d66';g.beginPath();g.roundRect(x,y,cw,ch,5);g.fill();if(now&&state==='play'){g.strokeStyle=i===cur.length?'#fff8e6':'#6f86b3';g.lineWidth=2;g.stroke()}
  if(v!=null){g.fillStyle=done&&row.r[i]?'#1d2f2a':'#fff8e6';g.font='800 '+Math.round(ch*.58)+'px '+F;g.fillText(MV[v]+(done?'×△○'[row.r[i]]:''),x+cw/2,y+ch/2+1)}}
 g.textBaseline='alphabetic'}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
