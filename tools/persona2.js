// Creative persona reel 1 (no sound in Windows) — v2
const fs = require('fs');
const P = n => `file:///home/claude/build/char/pose${n}.png`;
const d = s => `style="--d:${s}s"`;

const css = `<style>
.pimg{position:absolute;object-fit:cover;
 -webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 46%,#000 62%,transparent 100%);
 mask-image:radial-gradient(ellipse 50% 50% at 50% 46%,#000 62%,transparent 100%)}
.side{width:640px;height:1060px;left:-70px;bottom:-40px;animation:enterL .45s cubic-bezier(.2,.9,.3,1.15) both, bob 2s ease-in-out .45s infinite}
@keyframes enterL{from{opacity:0;transform:translateX(-160px) rotate(-6deg)}to{opacity:1;transform:none}}
@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -10px}}
.hero{width:920px;height:1210px;left:80px;bottom:-50px;animation:breath 1.6s ease-in-out infinite;transform-origin:50% 100%}
@keyframes breath{0%,100%{transform:scale(1)}50%{transform:scale(1.02)}}
/* speed-line burst */
.burst{position:absolute;left:50%;top:1330px;width:1900px;height:1900px;margin:-950px 0 0 -950px;border-radius:50%;
 background:repeating-conic-gradient(from 0deg,rgba(124,240,194,.16) 0deg 4deg,transparent 4deg 14deg);
 -webkit-mask-image:radial-gradient(circle,transparent 22%,#000 40%,transparent 70%);mask-image:radial-gradient(circle,transparent 22%,#000 40%,transparent 70%);
 animation:spin 9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.mute{position:absolute;font-size:130px;left:830px;top:700px;animation:shake .35s ease-in-out infinite}
.mute2{position:absolute;font-size:110px;left:90px;top:760px;color:#FF6B6B;font-weight:900;animation:shake .4s ease-in-out -.2s infinite}
@keyframes shake{0%,100%{transform:rotate(-12deg) scale(1)}50%{transform:rotate(12deg) scale(1.12)}}
.sbubble{position:absolute;top:140px;left:60px;right:60px;background:#E9EEF8;color:#0E1424;border-radius:70px;padding:48px 56px 52px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45);z-index:2;animation:wob 2.4s ease-in-out infinite}
@keyframes wob{0%,100%{transform:rotate(0)}50%{transform:rotate(-1.2deg)}}
.sbubble:after{content:"";position:absolute;bottom:-46px;left:46%;border:34px solid transparent;border-top:52px solid #E9EEF8;border-bottom:0}
.sbubble .t{font-size:104px;line-height:1.18;font-weight:900}
.sbubble .t .g{color:#0D9C6B}
.sbubble .s{font-size:48px;line-height:1.4;font-weight:800;color:#33405E;margin-top:12px}
/* progress */
.prog{position:absolute;top:96px;left:80px;right:80px;display:flex;align-items:center;gap:22px;z-index:3}
.prog .lb{font-size:40px;color:#7CF0C2;font-weight:900;white-space:nowrap}
.prog .segs{flex:1;display:flex;gap:12px;direction:rtl}
.prog .seg{flex:1;height:14px;border-radius:8px;background:#26314F;overflow:hidden}
.prog .seg i{display:block;height:100%;background:#7CF0C2;width:100%}
.prog .seg.now i{animation:fillw 1.2s ease-out both}
.prog .seg.off i{width:0}
@keyframes fillw{from{width:0}to{width:100%}}
.title{position:absolute;top:170px;right:80px;left:80px;font-size:76px;font-weight:900;line-height:1.25;z-index:3}
.title .m{color:#7CF0C2}
/* keycaps that press */
.kb{position:absolute;top:330px;left:0;right:0;display:flex;gap:24px;justify-content:center;direction:ltr;font-size:70px;z-index:3}
.kc{background:#1B2440;border:4px solid #7CF0C2;border-bottom-width:14px;border-radius:24px;padding:12px 42px;color:#fff;font-weight:900;animation:press .5s ease both;animation-delay:var(--d)}
@keyframes press{0%{transform:none}35%{transform:translateY(10px);border-bottom-width:4px;background:#7CF0C2;color:#0E1424;box-shadow:0 0 50px #7CF0C2}100%{transform:none;background:#2A3A5E}}
.pl{color:#8D97B0;align-self:center}
/* mock sound panel */
.panel{position:absolute;top:520px;left:330px;right:70px;background:#18213A;border:3px solid #33406A;border-radius:40px;padding:34px 38px;z-index:3;box-shadow:0 30px 80px rgba(0,0,0,.5);
 transform-origin:0% 100%;animation:fromHand .45s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
@keyframes fromHand{from{opacity:0;transform:translate(-160px,320px) scale(.15)}to{opacity:1;transform:none}}
.panel h4{font-size:46px;font-weight:900;margin-bottom:20px}
.dev{position:relative;z-index:1;height:92px;font-size:44px;font-weight:800;padding:0 26px;border-radius:24px;display:flex;align-items:center;gap:20px}
.dev .rd{width:36px;height:36px;border-radius:50%;border:5px solid #8D97B0;flex:none;position:relative}
.devs{position:relative}
.hl{position:absolute;right:0;left:0;height:92px;border-radius:24px;background:rgba(124,240,194,.16);border:3px solid #7CF0C2;top:92px;animation:mv .35s ease both;animation-delay:var(--d)}
@keyframes mv{to{top:0}}
.dot1,.dot2{position:absolute;width:18px;height:18px;border-radius:50%;background:#7CF0C2;top:4px;right:4px}
.dot1{opacity:0;animation:on .2s both;animation-delay:var(--d)}
.dot2{animation:offx .2s both;animation-delay:var(--d)}
@keyframes on{to{opacity:1}} @keyframes offx{to{opacity:0}}
.vol{display:flex;align-items:center;gap:22px;margin-top:22px;direction:ltr}
.vic{position:relative;width:70px;height:70px;font-size:56px}
.vic span{position:absolute;inset:0}
.v0{animation:offx .15s both;animation-delay:var(--d)}
.v1{opacity:0;animation:on .15s both;animation-delay:var(--d)}
.track{flex:1;height:18px;border-radius:10px;background:#2B3554;overflow:hidden}
.track i{display:block;height:100%;width:0;background:#7CF0C2;animation:fv .5s ease-out both;animation-delay:var(--d)}
@keyframes fv{to{width:75%}}
.waves{position:absolute;left:405px;top:982px;z-index:4}
.waves b{position:absolute;width:60px;height:60px;border:6px solid #7CF0C2;border-radius:50%;left:-30px;top:-30px;opacity:0;animation:ring 1s ease-out infinite;animation-delay:var(--d)}
@keyframes ring{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3.2)}}
.note{position:absolute;left:340px;right:70px;top:1110px;font-size:38px;color:#8D97B0;font-weight:700;z-index:3;text-align:right}
/* breadcrumb chips */
.chips{position:absolute;top:360px;right:80px;left:330px;display:flex;flex-direction:column;gap:20px;z-index:3;align-items:flex-start}
.chip{background:#151D33;border:3px solid #33406A;border-radius:30px;padding:16px 34px;font-size:48px;font-weight:900}
.chip .ar{color:#7CF0C2;margin-left:14px}
.tg{position:absolute;top:880px;right:80px;left:330px;background:#18213A;border:3px solid #7CF0C2;border-radius:36px;padding:32px 36px;display:flex;align-items:center;justify-content:space-between;z-index:3;
 animation:pop .4s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
.tg .nm{font-size:50px;font-weight:900}
.tg .st{font-size:40px;font-weight:800;color:#8D97B0;margin-top:4px;position:relative;height:56px}
.tg .st span{position:absolute;right:0;white-space:nowrap}
.sw{width:170px;height:90px;border-radius:50px;background:#7CF0C2;position:relative;direction:ltr;flex:none;animation:swbg .3s both;animation-delay:var(--d2)}
.sw i{position:absolute;top:10px;left:90px;width:70px;height:70px;border-radius:50%;background:#0E1424;animation:knob .3s both;animation-delay:var(--d2)}
@keyframes swbg{to{background:#3A4566}} @keyframes knob{to{left:10px;background:#E9EEF8}}
.s0{animation:offx .2s both;animation-delay:var(--d2)} .s1{opacity:0;color:#FF8A8A;animation:on .2s both;animation-delay:var(--d2)}
/* scan */
.scan{position:absolute;top:420px;right:80px;left:380px;background:#18213A;border:3px solid #33406A;border-radius:36px;padding:36px;z-index:3;animation:pop .4s both;animation-delay:var(--d)}
.scan .lb2{font-size:44px;font-weight:800;color:#C9D1E3;margin-bottom:22px}
.bar{height:30px;border-radius:16px;background:#26314F;overflow:hidden}
.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7CF0C2,#5BD6FF);animation:fb 1.3s ease-in-out both;animation-delay:var(--d2)}
@keyframes fb{to{width:100%}}
.okb{margin-top:26px;font-size:56px;font-weight:900;color:#7CF0C2;opacity:0;animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d3)}
.glow{position:absolute;left:-120px;top:870px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(255,220,90,.75),rgba(255,220,90,0) 65%);animation:gl .9s ease-in-out infinite;z-index:2;mix-blend-mode:screen}
@keyframes gl{0%,100%{transform:scale(.8);opacity:.6}50%{transform:scale(1.15);opacity:1}}
.spark{position:absolute;font-size:56px;animation:tw 1s ease-in-out infinite;z-index:3}
@keyframes tw{0%,100%{transform:scale(.6) rotate(0);opacity:.4}50%{transform:scale(1.2) rotate(30deg);opacity:1}}
/* CTA */
.ctaimg{width:640px;height:1060px;left:220px;bottom:-70px;animation:popin .5s cubic-bezier(.2,.9,.3,1.3) both}
@keyframes popin{from{opacity:0;transform:scale(.6) translateY(120px)}to{opacity:1;transform:none}}
.ctawrap{position:absolute;inset:0;padding:170px 80px 0;display:flex;flex-direction:column;gap:28px;z-index:3;align-items:center}
.fbtn{position:relative;background:#7CF0C2;color:#0E1424;border-radius:80px;padding:0 90px;font-size:70px;font-weight:900;min-width:520px;text-align:center;height:132px}
.fbtn span{position:absolute;left:0;right:0;top:0;line-height:132px}
.f0{animation:offx .15s both;animation-delay:1.75s}
.f1{opacity:0;animation:on .15s both;animation-delay:1.75s}
.fbtn{animation:pop .4s both .6s, tap .3s ease 1.6s both}
@keyframes tap{50%{transform:scale(.9)}100%{transform:scale(1);background:#E9EEF8}}
.cursor{position:absolute;font-size:110px;z-index:5;left:600px;top:655px;animation:cur .9s cubic-bezier(.3,.8,.3,1) 1s both}
@keyframes cur{0%{opacity:0;transform:translate(160px,260px)}60%{opacity:1;transform:translate(0,0)}75%{transform:translate(0,0) scale(.85)}100%{opacity:1;transform:translate(0,0) scale(1)}}
.heart{position:absolute;font-size:70px;opacity:0;animation:fly 1.6s ease-out infinite;z-index:4}
@keyframes fly{0%{opacity:0;transform:translateY(0) scale(.5)}20%{opacity:1}100%{opacity:0;transform:translateY(-420px) scale(1.2)}}
.handle{z-index:6}
</style>`;

const prog = n => `<div class="prog"><div class="lb">الحل ${n} من 3</div><div class="segs">${
  [1, 2, 3].map(i => `<div class="seg ${i < n ? '' : i === n ? 'now' : 'off'}"><i></i></div>`).join('')}</div></div>`;

const reel = { scenes: [
  { dur: 2.8, raw: true, html: `${css}
<div class="burst"></div>
<img class="pimg hero" src="${P(9)}">
<div class="mute">🔇</div><div class="mute2">؟!</div>
<div class="sbubble"><div class="t">الصوت اختفى من <span class="g">كمبيوترك؟</span></div>
<div class="s">لا تشترِ سمّاعة جديدة 👇 الحل هنا</div></div>` },

  { dur: 3.4, raw: true, html: `${css}
${prog(1)}
<div class="title a-side">اضغط معًا:</div>
<img class="pimg side" src="${P(8)}">
<div class="kb"><span class="kc" ${d(0.3)}>Win</span><span class="pl">+</span><span class="kc" ${d(0.45)}>Ctrl</span><span class="pl">+</span><span class="kc" ${d(0.6)}>V</span></div>
<div class="panel" ${d(0.85)}>
 <h4>🔊 إخراج الصوت</h4>
 <div class="devs"><div class="hl" ${d(1.5)}></div>
  <div class="dev"><span class="rd"><i class="dot1" ${d(1.75)}></i></span>🎧 السمّاعة</div>
  <div class="dev"><span class="rd"><i class="dot2" ${d(1.75)}></i></span>🖥️ شاشة بلا سمّاعات</div>
 </div>
 <div class="vol"><div class="vic"><span class="v0" ${d(2.1)}>🔇</span><span class="v1" ${d(2.1)}>🔊</span></div><div class="track"><i ${d(2.1)}></i></div></div>
</div>
<div class="waves"><b ${d(2.3)}></b><b ${d(2.6)}></b></div>
<div class="note a-up" ${d(1.2)}>اختر الجهاز الصحيح وارفع الصوت • ويندوز 11 (22H2 أو أحدث)</div>` },

  { dur: 3.0, raw: true, html: `${css}
${prog(2)}
<div class="title a-side">أوقف <span class="m">«تحسينات الصوت»</span></div>
<img class="pimg side" src="${P(3)}">
<div class="chips">
 <div class="chip a-pop" ${d(0.15)}><span class="ar">⚙️</span>الإعدادات</div>
 <div class="chip a-pop" ${d(0.3)}><span class="ar">←</span>النظام</div>
 <div class="chip a-pop" ${d(0.45)}><span class="ar">←</span>الصوت ← جهازك</div>
</div>
<div class="tg" style="--d:.7s;--d2:1.5s"><div><div class="nm">تحسينات الصوت</div><div class="st"><span class="s0">تشغيل</span><span class="s1">إيقاف ✓</span></div></div><div class="sw"><i></i></div></div>` },

  { dur: 2.8, raw: true, html: `${css}
${prog(3)}
<div class="title a-side">شغّل <span class="m">مستكشف أخطاء الصوت</span></div>
<img class="pimg side" src="${P(2)}">
<div class="glow"></div>
<div class="spark" style="left:60px;top:900px">✨</div><div class="spark" style="left:170px;top:850px;animation-delay:-.4s">✨</div>
<div class="scan" style="--d:.2s;--d2:.5s;--d3:1.85s">
 <div class="lb2">من تطبيق «الحصول على المساعدة» (Get Help)</div>
 <div class="bar"><i></i></div>
 <div class="okb">✅ يصلح المشكلة تلقائيًا</div>
</div>` },

  { dur: 3.2, raw: true, noHandle: true, html: `${css}
<img class="pimg ctaimg" src="${P(6)}">
<div class="spark" style="left:170px;top:1150px">⭐</div><div class="spark" style="left:860px;top:1080px;animation-delay:-.5s">✨</div><div class="spark" style="left:840px;top:1420px;animation-delay:-.2s">⭐</div>
<div class="ctawrap">
 <div class="h2 center a-pop">أرسله لصديق اختفى صوت كمبيوتره 🔊</div>
 <div class="bighandle a-up" ${d(0.25)}>@eng.tasneem.sadi</div>
 <div class="sub center a-up" ${d(0.4)}>حيلة ذكاء اصطناعي وتقنية كل يوم ✨</div>
 <div class="fbtn"><span class="f0">تابِع الآن</span><span class="f1">✓ تتابع</span></div>
</div>
<div class="cursor">👆</div>` },
]};
module.exports={css,prog,P,d};
if(require.main===module) fs.writeFileSync('/home/claude/build/reel1p2.json', JSON.stringify(reel));
