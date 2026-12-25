const fs = require('fs');
const { css, P, d } = require('./persona2.js');
const extra = `<style>
.hero5{position:absolute;object-fit:cover;object-position:50% 0;width:720px;height:1260px;left:180px;bottom:-30px;animation:breath 1.6s ease-in-out infinite;transform-origin:50% 100%;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 13%,#000 87%,transparent 100%);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 13%,#000 87%,transparent 100%);mask-composite:intersect}
.sideF{position:absolute;object-fit:cover;object-position:50% 0;width:600px;height:1080px;left:-60px;bottom:-30px;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 6%,#000 75%,transparent 100%),linear-gradient(to right,transparent 0,#000 12%,#000 84%,transparent 100%);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(to bottom,transparent 0,#000 6%,#000 75%,transparent 100%),linear-gradient(to right,transparent 0,#000 12%,#000 84%,transparent 100%);mask-composite:intersect;
 animation:enterL .45s cubic-bezier(.2,.9,.3,1.15) both, bob 2s ease-in-out .45s infinite}
.gib{font-size:84px;font-weight:900;color:#FF7A7A;display:inline-block;animation:shake .4s ease-in-out infinite}
.fixchip{display:inline-flex;gap:12px;align-items:center;margin-top:18px;background:#0E1424;color:#7CF0C2;border-radius:24px;padding:10px 30px;font-size:50px;font-weight:900}
.fixchip span{direction:ltr}
.field2{position:absolute;top:640px;left:360px;right:70px;background:#F4F6FB;color:#0E1424;border-radius:28px;padding:22px 34px;font-size:70px;font-weight:900;z-index:3;height:130px;overflow:hidden;white-space:nowrap;box-shadow:0 20px 50px rgba(0,0,0,.45)}
.field2 .a,.field2 .b{position:absolute;top:22px}
.field2 .a{right:34px;color:#E04848;animation:offx .15s both;animation-delay:var(--d)}
.field2 .b{left:34px;direction:ltr;opacity:0;animation:on .1s both;animation-delay:var(--d)}
.field2 .b i{font-style:normal;display:inline-block;overflow:hidden;vertical-align:top;width:0;animation:typew .7s steps(5,end) both;animation-delay:var(--d)}
.chal{position:absolute;top:120px;left:0;right:0;text-align:center;z-index:3}
.chal .tt{font-size:80px;font-weight:900}
.chal .tt .m{color:#7CF0C2}
.word{position:absolute;top:330px;left:80px;right:80px;text-align:center;font-size:150px;font-weight:900;color:#fff;z-index:3;text-shadow:0 0 40px rgba(124,240,194,.35);animation:pop .4s cubic-bezier(.2,.9,.3,1.3) both}
.cnt{position:absolute;top:560px;left:0;right:0;text-align:center;z-index:3;height:180px}
.cnt b{position:absolute;left:0;right:0;font-size:150px;color:#7CF0C2;opacity:0;animation:cd .4s ease-out both;animation-delay:var(--d)}
@keyframes cd{0%{opacity:0;transform:scale(2)}30%{opacity:1;transform:scale(1)}90%{opacity:1}100%{opacity:0;transform:scale(.7)}}
.ans{position:absolute;top:580px;left:200px;right:200px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:40px;padding:20px;font-size:110px;font-weight:900;direction:ltr;z-index:3;opacity:0;animation:pop .4s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d)}
.qbox{position:absolute;top:580px;left:200px;right:200px;text-align:center;border:6px dashed #7CF0C2;border-radius:40px;padding:14px;font-size:110px;font-weight:900;color:#7CF0C2;z-index:3;animation:pop .4s both, wob 1s ease-in-out infinite;animation-delay:var(--d),0s}
.cm{position:absolute;top:800px;left:80px;right:80px;text-align:center;font-size:62px;font-weight:900;z-index:3;animation:up .4s both;animation-delay:var(--d)}
.cm .m{color:#7CF0C2}
.arrowdown{display:block;font-size:90px;animation:bob .6s ease-in-out infinite}
@keyframes typew{to{width:5.2ch}}
</style>`;
const C = css + extra;

const v = { scenes: [
  { dur: 2.6, raw: true, html: `${C}
<div class="burst"></div>
<img class="hero5" src="${P(5)}">
<div class="sbubble"><div class="t" style="font-size:82px">كتبت <span dir="ltr">hello</span> فظهرت</div>
<div class="gib">«اثممخ» 😅</div><br>
<div class="fixchip">الحل: <span>Win + Space</span></div></div>` },

  { dur: 2.6, raw: true, html: `${C}
<div class="title a-side" style="top:150px">اضغط معًا… وتتبدّل اللغة:</div>
<img class="sideF" src="${P(10)}">
<div class="kb" style="top:330px"><span class="kc" style="--d:.2s">Win</span><span class="pl">+</span><span class="kc" style="--d:.4s">Space</span></div>
<div class="field2" style="--d:.75s"><span class="a">اثممخ</span><span class="b"><i>hello</i></span></div>
<div class="note a-up" style="--d:1.2s;top:820px;left:480px">ثبّت Win واضغط Space للتنقّل بين اللغات ✅</div>` },

  { dur: 3.0, raw: true, html: `${C}
<div class="chal"><div class="tt a-pop">تحدٍّ 😏 <span class="m">خمّن الكلمة</span></div></div>
<div class="word">لخخلمث</div>
<div class="cnt"><b style="--d:.5s">3</b><b style="--d:.9s">2</b><b style="--d:1.3s">1</b></div>
<div class="ans" style="--d:1.75s">google</div>
<img class="sideF" src="${P(4)}" style="width:520px;height:940px">
<div class="spark" style="left:760px;top:560px;animation-delay:-.3s">✨</div>` },

  { dur: 2.8, raw: true, html: `${C}
<div class="chal"><div class="tt a-pop">وهذه؟ 🤔</div></div>
<div class="word">هىسفشلقشة</div>
<div class="qbox" style="--d:.3s">؟</div>
<div class="cm" style="--d:.6s">اكتب جوابك <span class="m">في التعليقات</span><span class="arrowdown">👇</span></div>
<img class="sideF" src="${P(2)}" style="width:520px;height:940px">
<div class="glow" style="left:-150px;top:1000px"></div>` },

  { dur: 3.0, raw: true, noHandle: true, html: `${C}
<img class="pimg ctaimg" src="${P(6)}">
<div class="spark" style="left:170px;top:1150px">⭐</div><div class="spark" style="left:860px;top:1080px;animation-delay:-.5s">✨</div>
<div class="ctawrap">
 <div class="h2 center a-pop">أرسله لصديق يكتب «اثممخ» دائمًا 😂</div>
 <div class="bighandle a-up" ${d(0.25)}>@eng.tasneem.sadi</div>
 <div class="sub center a-up" ${d(0.4)}>حيلة ذكاء اصطناعي وتقنية كل يوم ✨</div>
 <div class="fbtn"><span class="f0">تابِع الآن</span><span class="f1">✓ تتابع</span></div>
</div>
<div class="cursor">👆</div>` },
]};
fs.writeFileSync('/home/claude/build/viral.json', JSON.stringify(v));
