// カードの計算。カードは [種類, 数]。状態は v(グラム)・pot(×に足す数)・night(次が2回)・left(残り枚数)
const START=10n;
const begin=n=>({v:START,pot:0,night:false,left:n});
function once(s,[k,n]){
 if(k==='add')s.v+=BigInt(n);else if(k==='mul')s.v*=BigInt(n+s.pot);else if(k==='pot')s.pot+=n;else if(k==='sq')s.v*=s.v;
 else if(k==='left')s.v*=BigInt(s.left);else if(k==='paste')s.v=BigInt(''+s.v+s.v);else if(k==='sort')s.v=BigInt([...''+s.v].sort().reverse().join(''))}
function play(o,c){const s={...o};if(c[0]==='night')s.night=true;else{once(s,c);if(s.night){once(s,c);s.night=false}}s.left--;return s}
// 全部の並べ方の結果(8枚なら 40,320 通り)
function all(deck){const out=[];(function go(s,rest){if(!rest.length){out.push(s.v);return}for(let i=0;i<rest.length;i++)go(play(s,rest[i]),rest.filter((_,j)=>j!==i))})(begin(deck.length),deck);return out}
