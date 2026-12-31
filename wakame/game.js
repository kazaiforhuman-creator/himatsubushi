// 8枚のカードを好きな順に使い、わかめを増やす。順番だけで結果が変わる。終わったら全部の並べ方の中での順位を出す
const NOW=()=>performance.now(),day=new Date(),
 deck=DECKS[((Math.round((Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())-Date.UTC(2027,0,4))/864e5)+8)%30+30)%30];
const UNIT=['','万','億','兆','京','垓','秭','穣','溝','澗','正','載','極','恒河沙','阿僧祇','那由他','不可思議','無量大数'];
function read(v){const p=[];let i=0;for(let x=v;x>0n;x/=10000n,i++)if(x%10000n)p.push((x%10000n)+UNIT[i]);return p.reverse().slice(0,2).join('')+'g'}
// 重さ(g)。おおよその値
const THAN=[[4e3,'猫'],[6e6,'ゾウ'],[4e9,'東京タワー'],[6e12,'ピラミッド'],[2.75e16,'琵琶湖の水'],[1.4e24,'海の水ぜんぶ'],[7.35e25,'月'],[5.97e27,'地球'],[1.99e33,'太陽'],[3e45,'天の川銀河']];
const than=v=>THAN.filter(t=>Number(v)>t[0]).pop()?.[1],log=v=>Math.log10(Number(v));
let s,used,tries=0,best=null,L=1,pop=-1e4,last=NOW(),ranks,done;
const CARD={add:n=>['もう一袋','+'+n+'g'],mul:n=>[n>4?'お湯で戻す':'水で戻す','×'+(n+s.pot)],pot:n=>['大きい鍋','これから「戻す」の数が +'+n],night:()=>['ひと晩おく','次の1枚が2回効く'],sq:()=>['わかめ×わかめ','今の数 × 今の数'],
 left:()=>['残りの枚数だけ倍','今なら ×'+s.left],paste:()=>['コピペ','数字を2回並べる 12→1212'],sort:()=>['並べかえ','大きい順に 1052→5210']};
const btn=deck.map((c,i)=>{const b=document.createElement('button');b.onclick=()=>use(i);$('pad').append(b);return b});
function cards(){deck.forEach((c,i)=>{const [a,b]=CARD[c[0]](c[1]);btn[i].innerHTML=`${a}<small>${b}</small>`;btn[i].disabled=used.includes(i)});$('pad').classList.toggle('twice',s.night)}
function show(big,sub){const m=$('msg');m.textContent='';const b=document.createElement('b');b.textContent=big;m.append(b,sub)}
function fresh(){s=begin(deck.length);used=[];done=false;restart();cards();show('わかめ 10g','8枚を好きな順に使って増やす')}
const rankOf=v=>{ranks||=all(deck);let r=1;for(const x of ranks)if(x>v)r++;return r};
function use(i){if(done||used.includes(i))return;used.push(i);const was=s.v;s=play(s,deck[i]);cards();
 if(s.v>was){pop=NOW();const n=Math.min(9,Math.ceil(log(s.v)-log(was)));noise(.16,.3,380);for(let k=0;k<=n;k++)setTimeout(()=>tone(260*2**((log(was)+k)/14),.12,.1),window.rec?0:k*45);buzz(20+n*5)}else tone(330,.12,.1);
 const t=than(s.v);show(read(s.v),s.night?'次の1枚が2回効く':t?t+'より重い':'まだ軽い');
 if(!s.left){done=true;tries++;setTimeout(finish,window.rec?0:700)}}
function pct(r){const p=r/ranks.length*100;return p<.1?p.toFixed(2):p<10?p.toFixed(1):Math.round(p)}
function finish(){const v=s.v,r=rankOf(v),N=ranks.length.toLocaleString(),t=than(v),up=best!==null&&v>best;
 show(read(v),(t?t+'より重い\n':'')+N+'通り中 '+r.toLocaleString()+'番目');for(const f of r<=ranks.length*.01?[523,659,784,1047]:r<=ranks.length*.1?[523,784]:[392])tone(f,.5,.09);
 ending('並べ方は'+N+'通り。\n'+(r===1?'これより大きい並べ方はない。':'上から'+r.toLocaleString()+'番目（上位'+pct(r)+'%）。')+(up?'\n自己最高。':''),
  'わかめを戻しすぎて '+read(v)+' になった\n'+(t?t+'より重い\n':'')+N+'通りの並べ方のうち、上から'+r.toLocaleString()+'番目（'+tries+'回目）');if(best===null||v>best)best=v}
$('again').onclick=fresh;
// ここから絵。桁が増えるほど引いていく: 台所→町→海→地球→宇宙
const STAGE=[0,4.6,10,21,30],rnd=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
function frond(x,y,len,a,i,k){const t=NOW()/900,n=9,P=[];for(let j=0;j<=n;j++){const q=j/n,b=a+Math.sin(t+i+q*3)*.22*q;P.push([x+Math.cos(b)*len*q,y+Math.sin(b)*len*q,len*.17*Math.sin(Math.PI*Math.min(1,q*.85+.12))*(1+.35*Math.sin(q*16+i)),b+Math.PI/2])}
 g.fillStyle=i%3?i%2?'#2b7a4f':'#246b45':'#1c5838';g.beginPath();P.forEach(([u,v,w,b],j)=>g[j?'lineTo':'moveTo'](u+Math.cos(b)*w,v+Math.sin(b)*w));P.reverse().forEach(([u,v,w,b])=>g.lineTo(u-Math.cos(b)*w,v-Math.sin(b)*w));g.fill();
 g.strokeStyle='#4fa574';g.lineWidth=Math.max(1,1.6*k);g.beginPath();P.forEach(([u,v],j)=>g[j?'lineTo':'moveTo'](u,v));g.stroke()}
// 山盛り: 底 y から上へ、横 w・高さ h
function pile(x,y,w,h,n,k){g.fillStyle='#1c5838';g.beginPath();g.ellipse(x,y,w*.92,h*.72,0,Math.PI,TAU);g.fill();for(let i=0;i<n;i++){const q=(i*.618)%1*2-1,u=x+q*w*.8,e=Math.sqrt(1-q*q*.8);frond(u,y-h*.42*e*rnd(i),h*(.45+.4*rnd(i+50))*e,-Math.PI/2+q*1.1+(rnd(i+9)-.5)*.6,i,k)}}
function draw(){const now=NOW(),dt=Math.min(.1,(now-last)/1000);last=now;const goal=log(s.v);L+=(goal-L)*(1-Math.exp(-dt*4.5));if(goal<L-1&&s.v===START)L=goal;
 let st=0;while(st<4&&L>=STAGE[st+1])st++;const p=clamp((L-STAGE[st])/((STAGE[st+1]||42)-STAGE[st])),bot=(done&&$('end').classList.contains('on')?$('end').offsetHeight:$('pad').offsetHeight+14),top=150,mid=Math.max(110,H-bot-top),cx=W/2,u=Math.min(W,520,mid*1.5)/2,k=u/200,pp=clamp((now-pop)/260),z=(1.18-.28*p)*(1+.09*Math.sin(Math.PI*pp)),gy=top+mid*.86;
 document.body.style.color=st===3||st===4?'#fff8e6':'#1d2f2a';g.fillStyle=['#f0b9a0','#9fd3e0','#8cc9dc','#13233f','#0d1428'][st];g.fillRect(0,0,W,H);
 if(st>2){for(let i=0;i<90;i++){g.fillStyle=i%7?'#fff8e6':'#f4c95d';g.globalAlpha=.35+.6*rnd(i);const r=.7+rnd(i+3)*1.6;g.fillRect(rnd(i+1)*W,rnd(i+2)*H,r,r)}g.globalAlpha=1}
 if(st===0){g.fillStyle='#e7aa8e';for(let y=0;y<gy;y+=46)for(let x=(y/46%2)*23-23;x<W;x+=46)g.fillRect(x+3,y+3,40,40);g.fillStyle='#fff8e6';g.fillRect(0,gy,W,H);g.fillStyle='#e0d6bd';g.fillRect(0,gy,W,7*k)}
 if(st===1){g.fillStyle='#8fb56b';g.fillRect(0,gy,W,H)}if(st===2){g.fillStyle='#2f86a8';g.fillRect(0,gy-20*k,W,H)}
 g.save();g.translate(cx,gy);g.scale(z,z);
 if(st===0){const R=78*k,h=(18+p*120)*k;pile(0,-R*.72,R*(.72+p*.55),h,8+p*22|0,k);g.fillStyle='#fff';g.beginPath();g.arc(0,-R*.8,R,0,Math.PI);g.fill();g.fillStyle='#c8452f';g.fillRect(-R*.97,-R*.66,R*1.94,7*k);g.fillStyle='#e6e1d4';g.fillRect(-R*.4,R*.1,R*.8,9*k);
  if(p>.55)for(const d of[-1,1])for(let i=0;i<4;i++)frond(d*R*(.6+i*.13),-R*.74,(p-.5)*130*k,Math.PI/2-d*(.2+i*.12),i+(d>0?7:1),k)}
 if(st===1){for(let i=0;i<13;i++){const x=(i-6)*42*k,h=(28+rnd(i+20)*52)*k;g.fillStyle=['#fff8e6','#e8d3b0','#d9e3e6'][i%3];g.fillRect(x-17*k,-h,34*k,h);g.fillStyle='#6f8d99';for(let y=0;y<h/k-14;y+=15)for(const e of[-9,3])g.fillRect(x+e*k,-h+(7+y)*k,6*k,7*k)}
  g.strokeStyle='#d0452c';g.lineWidth=5*k;g.lineJoin='round';g.beginPath();g.moveTo(-34*k,0);g.quadraticCurveTo(-7*k,-60*k,0,-168*k);g.quadraticCurveTo(7*k,-60*k,34*k,0);g.moveTo(-22*k,-34*k);g.lineTo(22*k,-34*k);g.moveTo(-12*k,-78*k);g.lineTo(12*k,-78*k);g.stroke();
  pile(0,8*k,(40+190*p)*k,(24+165*p)*k,10+p*26|0,k)}
 if(st===2){g.fillStyle='#6d8fb5';g.beginPath();g.moveTo(-190*k,-18*k);g.quadraticCurveTo(-60*k,-60*k,-26*k,-150*k);g.lineTo(26*k,-150*k);g.quadraticCurveTo(60*k,-60*k,190*k,-18*k);g.fill();g.fillStyle='#fff8e6';g.beginPath();g.moveTo(-26*k,-150*k);g.lineTo(26*k,-150*k);g.lineTo(46*k,-104*k);g.lineTo(22*k,-116*k);g.lineTo(2*k,-98*k);g.lineTo(-20*k,-116*k);g.lineTo(-46*k,-104*k);g.fill();
  for(const d of[-1,1])pile(d*(150-60*p)*k,0,(60+90*p)*k,(20+130*p)*k,8+p*14|0,k);pile(0,12*k,(60+170*p)*k,(14+110*p)*k,8+p*18|0,k)}
 if(st===3){const R=88*k,y=-105*k;g.fillStyle='#2f86c8';g.beginPath();g.arc(0,y,R,0,TAU);g.fill();g.save();g.clip();g.fillStyle='#8fb56b';for(const [a,b,r,q] of[[-40,-40,38,26],[36,-8,30,44],[-20,44,34,20],[52,-62,24,16]]){g.beginPath();g.ellipse(a*k,y+b*k,r*k,q*k,.3,0,TAU);g.fill()}g.restore();
  const n=6+p*34|0;for(let i=0;i<n;i++){const a=i*2.4;frond(Math.cos(a)*R*(.25+.6*rnd(i)),y+Math.sin(a)*R*(.25+.6*rnd(i)),(26+62*p)*k,a,i,k)}}
 if(st===4){const y=-105*k;g.save();g.translate(0,y);g.scale(1,.62);g.rotate(now/9000);for(let i=0;i<150;i++){const r=(18+i*1.05)*k,a=i*.052*2+(i%2)*Math.PI;g.fillStyle=i%5?'#f4c95d':'#fff8e6';g.globalAlpha=.8-i/260;g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,(2.6-i*.009)*k,0,TAU);g.fill()}g.globalAlpha=1;
  const n=14+p*30|0;for(let i=0;i<n;i++){const r=(10+i*3.6)*k,a=i*.32+(i%2)*Math.PI;frond(Math.cos(a)*r,Math.sin(a)*r,(34+40*p)*k,a+1.2,i,k)}g.restore();g.fillStyle='#fff8e6';g.beginPath();g.arc(0,y,7*k,0,TAU);g.fill()}
 g.restore()}
function loop(){draw();requestAnimationFrame(loop)}fresh();loop();
