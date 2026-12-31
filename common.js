// しょうもないゲーム共通: 画面・音・終わりの表示
const $=i=>document.getElementById(i),c=$('c'),g=c.getContext('2d'),TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
let W,H,sound=true,ac,shareText='',endT;
function fit(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fit);fit();
const wake=()=>{ac||=new (window.AudioContext||webkitAudioContext)();ac.resume()};addEventListener('pointerdown',wake);addEventListener('keydown',wake);
function out(len,vol){const v=ac.createGain(),t=ac.currentTime;v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+len);v.connect(ac.destination);return v}
function noise(len,vol,hz){window.rec&&rec('n',len,vol,hz);if(!sound||!ac)return;const n=ac.sampleRate*len|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=hz;f.Q.value=.8;s.connect(f).connect(out(len,vol));s.start()}
function tone(hz,len,vol){window.rec&&rec('t',len,vol,hz);if(!sound||!ac)return;const o=ac.createOscillator();o.type='triangle';o.frequency.value=hz;o.connect(out(len,vol));o.start();o.stop(ac.currentTime+len)}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}},say=t=>$('msg').textContent=t;
function ending(text,share){shareText=share;$('res').textContent=text;$('pad').style.visibility='hidden';endT=setTimeout(()=>$('end').classList.add('on'),1300)}
function restart(){clearTimeout(endT);$('end').classList.remove('on');$('pad').style.visibility=''}
$('snd').onclick=()=>{sound=!sound;$('snd').textContent=sound?'音 あり':'音 なし';$('snd').setAttribute('aria-pressed',sound)};
$('share').onclick=()=>{const u=new URL('https://twitter.com/intent/tweet');u.searchParams.set('text',shareText);if(location.protocol==='https:')u.searchParams.set('url',location.origin+location.pathname);open(u,'_blank','noopener')};
