const fs = require('fs');
const { css, prog, P, d } = require('./persona2.js');

const extra = `<style>
/* shared new bits */
.hero4{position:absolute;object-fit:cover;object-position:50% 0;width:640px;height:1300px;left:220px;bottom:-30px;animation:breath 1.6s ease-in-out infinite;transform-origin:50% 100%;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%);
 -webkit-mask-composite:source-in;mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%);mask-composite:intersect}

.lbl{position:absolute;top:70px;left:50%;transform:translateX(-50%);background:rgba(124,240,194,.14);border:3px solid #7CF0C2;color:#7CF0C2;border-radius:50px;padding:6px 30px;font-size:38px;font-weight:900;z-index:4;white-space:nowrap}
.icon-blink{position:absolute;font-size:130px;animation:blinkI .6s steps(2,end) infinite;z-index:3}
@keyframes blinkI{0%{opacity:1}100%{opacity:.25}}
/* keyboard reel */
.field{position:absolute;top:560px;left:330px;right:70px;background:#F4F6FB;color:#0E1424;border-radius:28px;padding:26px 34px;font-size:64px;font-weight:900;direction:ltr;text-align:left;z-index:3;box-shadow:0 20px 50px rgba(0,0,0,.45);height:124px;overflow:hidden;white-space:nowrap}
.field .lab{position:absolute;top:-58px;left:0;font-size:36px;color:#8D97B0;direction:rtl}
.typed{display:inline-block;overflow:hidden;vertical-align:top;width:0;animation:typew .8s steps(5,end) both;animation-delay:var(--d)}
@keyframes typew{to{width:5.2ch}}
.caret{display:inline-block;width:6px;height:64px;background:#0D9C6B;vertical-align:middle;animation:blinkI .5s steps(2,end) infinite}
.langpill{position:absolute;top:780px;left:330px;display:flex;gap:16px;z-index:3;direction:ltr}
.lp{font-size:50px;font-weight:900;padding:12px 30px;border-radius:22px;background:#151D33;border:3px solid #33406A;color:#8D97B0}
.lp.on{animation:lpon .2s both;animation-delay:var(--d)}
.lp.offl{animation:lpoff .2s both;animation-delay:var(--d)}
@keyframes lpon{to{background:#7CF0C2;color:#0E1424;border-color:#7CF0C2}}
@keyframes lpoff{from{background:#7CF0C2;color:#0E1424;border-color:#7CF0C2}to{background:#151D33;color:#8D97B0;border-color:#33406A}}
.press2{animation:press .45s ease both, press .45s ease both;animation-delay:var(--d),var(--d2)}
/* taskbar mock */
.tbar{position:absolute;top:1010px;left:330px;right:70px;height:120px;background:#1B2238;border:3px solid #33406A;border-radius:28px;display:flex;align-items:center;justify-content:flex-end;gap:30px;padding:0 34px;direction:ltr;z-index:3;font-size:44px;font-weight:800;color:#C9D1E3}
.tbar .eng{position:relative;padding:8px 22px;border-radius:16px;border:3px solid transparent;animation:hov .2s both;animation-delay:var(--d)}
@keyframes hov{to{border-color:#7CF0C2;background:rgba(124,240,194,.15);color:#fff}}
.menu{position:absolute;top:560px;left:330px;right:70px;background:#18213A;border:3px solid #33406A;border-radius:32px;padding:26px;z-index:3;transform-origin:70% 100%;animation:fromHand .4s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
.menu .it{position:relative;z-index:1;height:100px;display:flex;align-items:center;gap:20px;padding:0 24px;font-size:48px;font-weight:800}
.menu .it small{font-size:34px;color:#8D97B0;margin-right:auto;direction:ltr}
.menu .hl2{position:absolute;right:26px;left:26px;top:26px;height:100px;border-radius:22px;background:rgba(124,240,194,.16);border:3px solid #7CF0C2;animation:mv2 .3s ease both;animation-delay:var(--d)}
@keyframes mv2{to{top:126px}}
.cur2{position:absolute;font-size:100px;z-index:6;animation:cur2 .7s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes cur2{0%{opacity:0;transform:translate(140px,200px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.addbtn{position:absolute;top:980px;right:80px;left:330px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:30px;padding:24px;font-size:52px;font-weight:900;z-index:3;animation:pop .4s both, tap .3s both;animation-delay:var(--d),var(--d2)}
/* charging reel */
.check{position:absolute;top:400px;right:80px;left:330px;display:flex;flex-direction:column;gap:22px;z-index:3}
.ck{background:#151D33;border:3px solid #33406A;border-radius:28px;padding:24px 30px;font-size:48px;font-weight:800;display:flex;align-items:center;gap:22px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
.box{width:62px;height:62px;border-radius:16px;border:5px solid #8D97B0;flex:none;position:relative}
.box i{position:absolute;inset:-5px;border-radius:16px;background:#7CF0C2;display:flex;align-items:center;justify-content:center;color:#0E1424;font-style:normal;font-size:46px;font-weight:900;opacity:0;transform:scale(.3);animation:tick .25s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d2)}
@keyframes tick{to{opacity:1;transform:none}}
.phone{position:absolute;top:420px;left:420px;width:520px;height:560px;z-index:3}
.phbody{position:absolute;inset:0;border-radius:0 0 90px 90px;background:linear-gradient(180deg,#3A4670,#2A3456);border:6px solid #6A78A8;border-top:none}.phbody:before{content:"";position:absolute;left:26px;right:26px;top:0;bottom:150px;border-radius:0 0 50px 50px;background:linear-gradient(180deg,#0B1020,#16203A);box-shadow:inset 0 0 40px rgba(124,240,194,.25)}.spk{position:absolute;bottom:84px;width:12px;height:12px;border-radius:50%;background:#0B0F1C}.plabel{position:absolute;bottom:-70px;left:0;right:0;text-align:center;font-size:40px;font-weight:900;color:#7CF0C2}
.port{position:absolute;bottom:70px;left:50%;width:170px;height:46px;margin-left:-85px;border-radius:24px;background:#0B0F1C;border:4px solid #56628C}
.dust{position:absolute;width:20px;height:20px;border-radius:50%;background:#B9A98A;animation:dustfly .7s ease-in both;animation-delay:var(--d)}
@keyframes dustfly{to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
.brush{position:absolute;font-size:110px;bottom:60px;left:150px;animation:brush .35s ease-in-out 3 alternate both;animation-delay:.5s}
@keyframes brush{from{transform:translateX(-40px) rotate(-15deg)}to{transform:translateX(150px) rotate(15deg)}}
.shine{position:absolute;bottom:54px;left:50%;margin-left:-30px;font-size:70px;opacity:0;animation:pop .35s both;animation-delay:1.7s}
.ring{position:absolute;top:430px;left:450px;width:460px;height:460px;z-index:3}
.ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring .fg{stroke-dasharray:1257;stroke-dashoffset:1257;animation:dash 1.6s ease-in-out both;animation-delay:var(--d)}
@keyframes dash{to{stroke-dashoffset:0}}
.ring .mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900}
.ring .mid b{font-size:110px;line-height:1}
.ring .mid span{font-size:44px;color:#C9D1E3}
.bat{position:absolute;top:960px;left:520px;width:300px;height:120px;border:7px solid #C9D1E3;border-radius:22px;z-index:3;padding:10px;display:flex;gap:10px;direction:ltr}
.bat:after{content:"";position:absolute;right:-26px;top:32px;width:16px;height:42px;background:#C9D1E3;border-radius:0 8px 8px 0}
.bat i{flex:1;border-radius:8px;background:#7CF0C2;opacity:0;animation:on .15s both;animation-delay:var(--d)}
.bolt{position:absolute;top:975px;left:630px;font-size:80px;z-index:4;animation:gl .8s ease-in-out infinite}
</style>`;
const C = css + extra;

const cta = (pose, send) => ({ dur: 3.2, raw: true, noHandle: true, html: `${C}
<img class="pimg ctaimg" src="${P(pose)}">
<div class="spark" style="left:170px;top:1150px">⭐</div><div class="spark" style="left:860px;top:1080px;animation-delay:-.5s">✨</div><div class="spark" style="left:840px;top:1420px;animation-delay:-.2s">⭐</div>
<div class="ctawrap">
 <div class="h2 center a-pop">${send}</div>
 <div class="bighandle a-up" ${d(0.25)}>@eng.tasneem.sadi</div>
 <div class="sub center a-up" ${d(0.4)}>حيلة ذكاء اصطناعي وتقنية كل يوم ✨</div>
 <div class="fbtn"><span class="f0">تابِع الآن</span><span class="f1">✓ تتابع</span></div>
</div>
<div class="cursor">👆</div>` });

// ---------- Reel A: keyboard types Arabic instead of English ----------
const kb = { scenes: [
  { dur: 2.8, raw: true, html: `${C}
<div class="burst"></div>
<img class="pimg hero" src="${P(5)}">
<div class="icon-blink" style="left:820px;top:760px">⌨️</div>
<div class="sbubble"><div class="t">الكيبورد يكتب <span class="g">عربي</span> بدل إنجليزي؟</div>
<div class="s">كتبت <span dir="ltr">hello</span> فظهرت «اثممخ» 😅</div></div>` },

  { dur: 3.4, raw: true, html: `${C}
${prog(1)}
<div class="title a-side">بدّل اللغة فورًا:</div>
<img class="pimg side" src="${P(10)}">
<div class="kb"><span class="kc" style="--d:.3s">Win</span><span class="pl">+</span><span class="kc press2" style="--d:.5s;--d2:1.1s">Space</span></div>
<div class="field" style="--d:1.6s"><span class="lab">اكتب الآن:</span><span class="typed" style="--d:1.75s">hello</span><span class="caret"></span></div>
<div class="langpill"><span class="lp offl" style="--d:.6s">ع</span><span class="lp on" style="--d:1.2s">ENG</span></div>
<div class="note a-up" style="--d:.9s;top:900px">ثبّت Win واضغط Space أكثر من مرة للتنقّل بين اللغات</div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(2)}
<div class="title a-side">أو من <span class="m">شريط المهام</span></div>
<img class="pimg side" src="${P(7)}">
<div class="menu" style="--d:1.0s"><div class="hl2" style="--d:1.7s"></div>
 <div class="it">العربية <small>ARA</small></div>
 <div class="it">English <small>ENG</small></div>
</div>
<div class="tbar" style="--d:.7s"><span>🔊 📶</span><span class="eng" style="--d:.7s">ENG</span><span>10:30</span></div>
<div class="cur2" style="--d:.15s;left:690px;top:1050px">👆</div>
<div class="note a-up" style="--d:.3s;top:400px">اضغط اختصار اللغة بجانب الساعة واختر اللغة</div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(3)}
<div class="title a-side">اللغة <span class="m">غير موجودة؟</span></div>
<img class="pimg side" src="${P(2)}">
<div class="glow"></div>
<div class="spark" style="left:60px;top:900px">✨</div><div class="spark" style="left:170px;top:850px;animation-delay:-.4s">✨</div>
<div class="chips">
 <div class="chip a-pop" ${d(0.15)}><span class="ar">⚙️</span>الإعدادات</div>
 <div class="chip a-pop" ${d(0.3)}><span class="ar">←</span>الوقت واللغة</div>
 <div class="chip a-pop" ${d(0.45)}><span class="ar">←</span>اللغة والمنطقة</div>
</div>
<div class="addbtn" style="--d:.8s;--d2:1.6s">＋ إضافة لغة</div>` },

  cta(1, 'أرسله لصديق يكتب «اثممخ» 😅'),
]};

// ---------- Reel B: iPhone won't charge ----------
const chg = { scenes: [
  { dur: 2.8, raw: true, html: `${C}
<div class="burst"></div>
<img class="hero4" src="${P(4)}">
<div class="icon-blink" style="left:850px;top:820px">🪫</div>
<div class="mute2" style="left:110px;top:840px">؟</div>
<div class="sbubble"><div class="t">آيفونك <span class="g">لا يشحن؟</span></div>
<div class="s">لا تشترِ شاحنًا قبل هذه الخطوات 👇</div></div>` },

  { dur: 3.2, raw: true, html: `${C}
${prog(1)}
<div class="title a-side">افحص الشاحن أولًا</div>
<img class="pimg side" src="${P(8)}">
<div class="check">
 <div class="ck" style="--d:.2s;--d2:.9s"><span class="box"><i>✓</i></span>الكابل سليم وغير مقطوع</div>
 <div class="ck" style="--d:.35s;--d2:1.3s"><span class="box"><i>✓</i></span>رأس الشاحن سليم</div>
 <div class="ck" style="--d:.5s;--d2:1.7s"><span class="box"><i>✓</i></span>جرّب مقبس حائط آخر</div>
</div>
<div class="note a-up" style="--d:1.9s;top:1000px;left:480px">⚠️ لا تستخدم كابلًا أو شاحنًا تالفًا</div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(2)}
<div class="title a-side">نظّف <span class="m">منفذ الشحن</span></div>
<img class="pimg side" src="${P(3)}">
<div class="phone"><div class="phbody"></div><div class="port"></div><span class="spk" style="left:90px"></span><span class="spk" style="left:115px"></span><span class="spk" style="left:140px"></span><span class="spk" style="right:90px"></span><span class="spk" style="right:115px"></span><span class="spk" style="right:140px"></span><div class="plabel">⬆ منفذ الشحن</div>
 <span class="dust" style="bottom:90px;left:200px;--x:-200px;--y:-160px;--d:.7s"></span>
 <span class="dust" style="bottom:84px;left:240px;--x:-60px;--y:-260px;--d:.85s"></span>
 <span class="dust" style="bottom:92px;left:280px;--x:120px;--y:-220px;--d:1.0s"></span>
 <span class="dust" style="bottom:86px;left:320px;--x:240px;--y:-140px;--d:1.15s"></span>
 <span class="dust" style="bottom:96px;left:260px;--x:40px;--y:-320px;--d:1.3s"></span>
 <div class="brush">🖌️</div><div class="shine">✨</div>
</div>
<div class="note a-up" style="--d:.3s;top:1090px;left:480px;font-size:44px;color:#C9D1E3">أزِل الغبار والأوساخ بلطف، ثم أدخل الكابل جيدًا</div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(3)}
<div class="title a-side">أعد التشغيل… واصبر <span class="m">نصف ساعة</span></div>
<img class="pimg side" src="${P(2)}">
<div class="glow"></div>
<div class="ring"><svg viewBox="0 0 440 440"><circle cx="220" cy="220" r="200" fill="none" stroke="#26314F" stroke-width="28"/><circle class="fg" style="--d:.4s" cx="220" cy="220" r="200" fill="none" stroke="#7CF0C2" stroke-width="28" stroke-linecap="round"/></svg>
 <div class="mid"><b>30</b><span>دقيقة شحن</span></div></div>
<div class="bat"><i style="--d:.7s"></i><i style="--d:1.1s"></i><i style="--d:1.5s"></i><i style="--d:1.9s"></i></div>
<div class="bolt">⚡</div>
<div class="note a-up" style="--d:2.1s;top:1120px;left:480px">لم يعمل؟ أعد التشغيل الإجباري واشحنه نصف ساعة أخرى</div>` },

  cta(6, 'أرسله لصديق جواله لا يشحن 🔋'),
]};

fs.writeFileSync('/home/claude/build/reelKB.json', JSON.stringify(kb));
fs.writeFileSync('/home/claude/build/reelCHG.json', JSON.stringify(chg));
