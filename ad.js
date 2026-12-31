// 終わりの画面の広告枠。ADS に足すと、開くたびにどれか1つが出る
(()=>{const ADS=[{img:'1.png',alt:'Mokke',text:'デスクトップで暮らすドット絵のペット',sub:'Windows用・体験版は無料',url:'https://mokkepet.itch.io/mokke'}];
const s=document.createElement('style');s.textContent='#ad{display:flex;align-items:center;gap:12px;max-width:440px;margin:18px auto 0;padding:10px;border:1px solid #b9b19c;border-radius:8px;background:#fff;color:#1d2f2a;text-align:left;text-decoration:none;}#ad img{width:42%;flex:none;height:auto;border-radius:4px}#ad span{display:block;font-size:14px;line-height:1.45;font-weight:700}#ad small{display:block;font-size:12px;font-weight:400}#ad .pr{display:inline-block;border:1px solid #1d2f2a;border-radius:3px;padding:0 6px;margin-bottom:3px;font-size:12px;font-weight:700}#ad:focus-visible{outline:3px solid #c8452f;outline-offset:2px}';document.head.append(s);
const d=ADS[Math.random()*ADS.length|0],a=document.createElement('a');a.id='ad';a.href=d.url;a.target='_blank';a.rel='sponsored noopener noreferrer';
a.innerHTML=`<img src="../ad/${d.img}" alt="${d.alt}" width="462" height="174"><span><b class="pr">広告</b><br>${d.text}<small>${d.sub}</small></span>`;
// ボタンの連打で誤って開かないよう、出てから1秒は押せない
let at=0;const e=document.getElementById('end');new MutationObserver(()=>{if(e.classList.contains('on'))at=performance.now()}).observe(e,{attributeFilter:['class']});
a.onclick=v=>{if(performance.now()-at<1000)v.preventDefault()};e.append(a)})();
