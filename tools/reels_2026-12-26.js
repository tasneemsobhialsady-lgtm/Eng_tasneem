const fs = require('fs');
const { css, prog, P, d } = require('./persona2.js');

const extra = `<style>
.hero4{position:absolute;object-fit:cover;object-position:50% 0;width:640px;height:1100px;left:220px;bottom:-30px;animation:breath 1.6s ease-in-out infinite;transform-origin:50% 100%;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(to bottom,transparent 0,#000 5%,#000 78%,transparent 100%),linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%);mask-composite:intersect}
.sideF{position:absolute;object-fit:cover;object-position:50% 0;width:560px;height:950px;left:-60px;bottom:-30px;z-index:1;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 6%,#000 75%,transparent 100%),linear-gradient(to right,transparent 0,#000 12%,#000 84%,transparent 100%);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(to bottom,transparent 0,#000 6%,#000 75%,transparent 100%),linear-gradient(to right,transparent 0,#000 12%,#000 84%,transparent 100%);mask-composite:intersect;
 animation:enterL .45s cubic-bezier(.2,.9,.3,1.15) both, bob 2s ease-in-out .45s infinite}
.lbl{position:absolute;top:60px;left:50%;transform:translateX(-50%);background:#0E1424;border:3px solid #7CF0C2;color:#7CF0C2;border-radius:50px;padding:4px 30px;font-size:36px;font-weight:900;z-index:5;white-space:nowrap}
.sbubble{top:150px}
.icon-blink{position:absolute;font-size:120px;animation:blinkI .6s steps(2,end) infinite;z-index:3}
@keyframes blinkI{0%{opacity:1}100%{opacity:.3}}
.check{position:absolute;top:400px;right:80px;left:80px;display:flex;flex-direction:column;gap:22px;z-index:3}
.ck{background:#151D33;border:3px solid #33406A;border-radius:28px;padding:22px 30px;font-size:50px;font-weight:800;display:flex;align-items:center;gap:22px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
.ck.bad{border-color:#7A3A4A;color:#FFB3B3}
.box{width:62px;height:62px;border-radius:16px;border:5px solid #8D97B0;flex:none;position:relative}
.box i{position:absolute;inset:-5px;border-radius:16px;background:#7CF0C2;display:flex;align-items:center;justify-content:center;color:#0E1424;font-style:normal;font-size:46px;font-weight:900;opacity:0;transform:scale(.3);animation:tick .25s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d2)}
.box.x i{background:#FF6B6B;color:#fff}
@keyframes tick{to{opacity:1;transform:none}}
.chips{top:330px}
.menu{position:absolute;top:760px;left:330px;right:70px;background:#18213A;border:3px solid #33406A;border-radius:32px;padding:26px;z-index:3;animation:pop .4s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
.menu h4{font-size:42px;color:#C9D1E3;margin:0 10px 12px}
.menu .rows{position:relative}
.menu .it{position:relative;z-index:1;height:96px;display:flex;align-items:center;gap:20px;padding:0 24px;font-size:46px;font-weight:800}
.menu .hl2{position:absolute;right:0;left:0;top:192px;height:96px;border-radius:22px;background:rgba(255,107,107,.16);border:3px solid #FF6B6B;animation:mv2 .35s ease both;animation-delay:var(--d)}
@keyframes mv2{to{top:96px;background:rgba(124,240,194,.16);border-color:#7CF0C2}}
.cur2{position:absolute;font-size:96px;z-index:6;animation:cur2 .7s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes cur2{0%{opacity:0;transform:translate(140px,200px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.tm{position:absolute;top:430px;left:330px;right:70px;background:#18213A;border:3px solid #33406A;border-radius:32px;padding:26px 30px;z-index:3;animation:pop .4s both;animation-delay:var(--d);direction:rtl}
.tm h4{font-size:40px;color:#C9D1E3;margin-bottom:14px}
.tm .r{display:flex;justify-content:space-between;align-items:center;height:92px;padding:0 22px;border-radius:20px;font-size:46px;font-weight:800;position:relative}
.tm .r b{direction:ltr;font-weight:900}
.tm .r.hot{background:rgba(255,107,107,.16);border:3px solid #FF6B6B;animation:gone .3s both;animation-delay:var(--d3)}
.tm .r.hot b{color:#FF8A8A}
@keyframes gone{to{opacity:.15;transform:translateX(-60px)}}
.endbtn{margin-top:20px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:24px;padding:16px;font-size:48px;font-weight:900;opacity:0;animation:pop .35s both, tap .3s both;animation-delay:var(--d2),calc(var(--d2) + .45s)}
.temp{position:absolute;top:1120px;left:480px;right:70px;text-align:center;font-size:58px;font-weight:900;z-index:3;height:80px}
.temp span{position:absolute;left:0;right:0}
.t0{color:#FF8A8A;animation:offx .2s both;animation-delay:var(--d)}
.t1{opacity:0;color:#7CF0C2;animation:on .2s both;animation-delay:var(--d)}
.fire{position:absolute;font-size:80px;z-index:3;animation:flick .5s ease-in-out infinite alternate}
@keyframes flick{from{transform:translateY(0) scale(1)}to{transform:translateY(-14px) scale(1.12)}}
/* prompt */
.ptitle{position:absolute;top:160px;right:60px;left:60px;font-size:60px;font-weight:900;z-index:3}
.prompt{position:absolute;top:290px;right:60px;left:60px;z-index:3;font-size:50px;line-height:1.6;animation:pop .4s both;animation-delay:var(--d,0s)}
.stop{position:absolute;top:1130px;left:0;right:0;margin:auto;width:max-content;z-index:3;animation:pop .4s both, pulse 1.2s ease-in-out .6s infinite;animation-delay:.5s,.9s}
.list2{position:absolute;top:330px;right:80px;left:80px;display:flex;flex-direction:column;gap:24px;z-index:3}
.list2 .item{animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d);font-size:56px;border:3px solid #26314F}
.kw{position:absolute;top:330px;left:80px;right:80px;text-align:center;z-index:3}
.kw .q{font-size:72px;font-weight:900;line-height:1.3}
.kw .big{display:inline-block;margin-top:40px;background:#7CF0C2;color:#0E1424;border-radius:40px;padding:18px 60px;font-size:110px;font-weight:900;animation:pop .4s cubic-bezier(.2,.9,.3,1.4) both, pulse 1.2s ease-in-out 1s infinite;animation-delay:.3s,1s}
.kw .s2{margin-top:36px;font-size:54px;color:#C9D1E3;font-weight:800}
/* whatsapp mock */
.wa{position:absolute;top:520px;left:300px;width:700px;height:900px;border-radius:60px;background:#0B141A;border:8px solid #2A3456;overflow:hidden;z-index:2;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.wa .top{height:120px;background:#1F2C34;display:flex;align-items:center;gap:22px;padding:0 34px;font-size:44px;font-weight:800}
.wa .av{width:76px;height:76px;border-radius:50%;background:#7CF0C2;color:#0E1424;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900}
.wa .msgs{position:absolute;top:150px;left:30px;right:30px;display:flex;flex-direction:column;gap:20px}
.wa .m1{align-self:flex-end;background:#202C33;border-radius:26px;padding:16px 26px;font-size:42px;max-width:80%}
.wa .m2{align-self:flex-start;background:#005C4B;border-radius:26px;padding:10px 26px;font-size:96px;animation:pop .35s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d,0s)}
.wa .bar2{position:absolute;bottom:0;left:0;right:0;height:120px;background:#1F2C34;display:flex;align-items:center;padding:0 26px;gap:20px}
.wa .inp{flex:1;height:80px;border-radius:40px;background:#2A3942;color:#8D97B0;font-size:38px;display:flex;align-items:center;padding:0 30px}
.wa .snd{width:84px;height:84px;border-radius:50%;background:#00A884;display:flex;align-items:center;justify-content:center;font-size:44px}
.snow{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden;opacity:0;animation:on .3s both;animation-delay:var(--s,0s)}
.snow i{position:absolute;top:-60px;color:#fff;font-style:normal;animation:fall linear infinite;text-shadow:0 0 12px rgba(255,255,255,.6)}
@keyframes fall{from{transform:translateY(0) rotate(0)}to{transform:translateY(1000px) rotate(360deg)}}
.tray{position:absolute;top:330px;left:40px;right:40px;background:#233138;border-radius:60px;padding:14px 20px;display:flex;justify-content:space-around;font-size:74px;z-index:5;animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.tray span{border-radius:50%;padding:4px 10px}
.tray .sel{animation:sel .3s both;animation-delay:var(--d2)}
@keyframes sel{to{background:rgba(124,240,194,.35);transform:scale(1.3)}}
.conf{position:absolute;left:760px;top:900px;z-index:6}
.conf b{position:absolute;width:22px;height:36px;border-radius:6px;opacity:0;animation:cf 1.2s ease-out both;animation-delay:var(--d)}
@keyframes cf{0%{opacity:0;transform:translate(0,0)}5%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(540deg)}}
.react{position:absolute;font-size:60px;z-index:6;opacity:0;animation:pop .3s both;animation-delay:var(--d)}
</style>`;
const C = css + extra;

const cta = (pose, send, extraLine = '') => ({ dur: 3.0, raw: true, noHandle: true, html: `${C}
<img class="pimg ctaimg" src="${P(pose)}">
<div class="spark" style="left:170px;top:1150px">⭐</div><div class="spark" style="left:860px;top:1080px;animation-delay:-.5s">✨</div><div class="spark" style="left:840px;top:1420px;animation-delay:-.2s">⭐</div>
<div class="ctawrap">
 <div class="h2 center a-pop">${send}</div>
 <div class="bighandle a-up" ${d(0.2)}>@eng.tasneem.sadi</div>
 <div class="sub center a-up" ${d(0.35)}>حيلة ذكاء اصطناعي وتقنية كل يوم ✨</div>
 ${extraLine ? `<div class="muted center a-up" ${d(0.45)}>${extraLine}</div>` : ''}
 <div class="fbtn"><span class="f0">تابِع الآن</span><span class="f1">✓ تتابع</span></div>
</div>
<div class="cursor" style="top:${extraLine ? 735 : 655}px">👆</div>` });

// ---------- REEL 1: laptop overheating ----------
const r1 = { scenes: [
  { dur: 2.8, raw: true, html: `${C}
<div class="lbl">سلسلة «كمبيوترك…» 💻</div>
<div class="burst"></div>
<img class="hero4" src="${P(9)}">
<div class="fire" style="left:820px;top:900px">🔥</div><div class="fire" style="left:120px;top:960px;animation-delay:-.25s">🔥</div>
<div class="icon-blink" style="left:800px;top:1200px;font-size:100px">🌡️</div>
<div class="sbubble"><div class="t">اللابتوب <span class="g">يسخن؟</span></div>
<div class="s">لا تتركه يحترق 👇 3 حلول سريعة في ويندوز</div></div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(1)}
<div class="title a-side">ضعه على <span class="m">سطح صلب</span></div>
<div class="check" style="top:350px">
 <div class="ck bad" style="--d:.15s;--d2:.6s"><span class="box x"><i>✕</i></span>السرير أو الوسادة أو الحِضن</div>
 <div class="ck" style="--d:.3s;--d2:1.0s"><span class="box"><i>✓</i></span>طاولة أو حامل لابتوب</div>
 <div class="ck" style="--d:.45s;--d2:1.4s"><span class="box"><i>✓</i></span>فتحات التهوية غير مغطّاة</div>
 <div class="ck" style="--d:.6s;--d2:1.8s"><span class="box"><i>✓</i></span>أزِل الغبار من الفتحات بلطف</div>
</div>
<img class="sideF" src="${P(3)}" style="left:auto;right:-40px;width:520px;height:860px">` },

  { dur: 3.0, raw: true, html: `${C}
${prog(2)}
<div class="title a-side">غيّر <span class="m">«وضع الطاقة»</span></div>
<img class="pimg side" src="${P(7)}">
<div class="chips">
 <div class="chip a-pop" ${d(0.1)}><span class="ar">⚙️</span>الإعدادات</div>
 <div class="chip a-pop" ${d(0.25)}><span class="ar">←</span>النظام</div>
 <div class="chip a-pop" ${d(0.4)}><span class="ar">←</span>الطاقة والبطارية</div>
</div>
<div class="menu" style="--d:.6s"><h4>وضع الطاقة</h4><div class="rows"><div class="hl2" style="--d:1.4s"></div>
 <div class="it">🍃 أفضل كفاءة للطاقة</div>
 <div class="it">⚖️ متوازن</div>
 <div class="it">🔥 أفضل أداء</div></div>
</div>
<div class="cur2" style="--d:.9s;left:430px;top:960px">👆</div>` },

  { dur: 3.0, raw: true, html: `${C}
${prog(3)}
<div class="title a-side">أغلق <span class="m">البرنامج الثقيل</span></div>
<img class="pimg side" src="${P(2)}">
<div class="tm" style="--d:.15s;--d2:.9s;--d3:1.55s">
 <h4>مدير المهام ← العمليات ← CPU ⬇</h4>
 <div class="r hot"><span>🌐 متصفح بـ 30 تبويبًا</span><b>78%</b></div>
 <div class="r"><span>📝 Word</span><b>3%</b></div>
 <div class="endbtn">إنهاء المهمة</div>
</div>
<div class="temp" style="--d:1.9s"><span class="t0">🌡️ ساخن جدًا</span><span class="t1">❄️ برد اللابتوب ✅</span></div>
<div class="note a-up" style="--d:.5s;top:1230px;left:480px">افتح مدير المهام: زر الفأرة الأيمن على «ابدأ»</div>` },

  cta(6, 'أرسله لصديق لابتوبه يسخن 🔥', 'تابع حتى لا يفوتك الجزء القادم من «كمبيوترك…»'),
]};

// ---------- REEL 2: 30-day skill prompt ----------
const r2 = { scenes: [
  { dur: 2.6, raw: true, html: `${C}
<div class="lbl">أمر ChatGPT جاهز 📌</div>
<div class="burst"></div>
<img class="hero4" src="${P(2)}">
<div class="spark" style="left:150px;top:900px">✨</div><div class="spark" style="left:860px;top:980px;animation-delay:-.4s">✨</div>
<div class="sbubble"><div class="t">تعلّم أي <span class="g">مهارة</span> في 30 يومًا</div>
<div class="s">بأمر واحد في ChatGPT 👇 احفظه</div></div>` },

  { dur: 4.8, raw: true, html: `${C}
<div class="ptitle a-side">انسخ الأمر 👇 وغيّر ما بين القوسين</div>
<div class="prompt" style="--d:.1s">أريد تعلّم <span class="ph">[المهارة]</span> من الصفر خلال 30 يومًا، ولديّ <span class="ph">[ساعة]</span> يوميًا.
اعمل لي خطة يومًا بيوم: ماذا أتعلّم كل يوم، ومصدرًا مجانيًا لكل أسبوع، وتمرينًا عمليًا يوميًا، واختبارًا قصيرًا في نهاية كل أسبوع.
ابدأ بسؤالي عن مستواي الحالي.</div>
<div class="stop">⏸️ أوقف الفيديو وانسخ الأمر</div>
<img class="sideF" src="${P(10)}" style="width:420px;height:720px;left:-40px">` },

  { dur: 3.0, raw: true, html: `${C}
<div class="title a-side">ستحصل على:</div>
<div class="list2">
 <div class="item" style="--d:.15s">📅 خطة لـ <span class="m">30 يومًا</span></div>
 <div class="item" style="--d:.35s">🆓 مصادر <span class="m">مجانية</span></div>
 <div class="item" style="--d:.55s">🛠️ تمرين عملي كل يوم</div>
 <div class="item" style="--d:.75s">✅ اختبار كل أسبوع</div>
</div>
<div class="note a-up" style="--d:1.1s;top:1000px;left:80px;text-align:center;font-size:42px;color:#C9D1E3">يعمل في ChatGPT و Gemini مجانًا</div>
<img class="sideF" src="${P(3)}" style="left:auto;right:-30px;width:440px;height:760px">` },

  { dur: 2.6, raw: true, html: `${C}
<div class="kw"><div class="q a-pop">تريد <span class="m">10 أوامر أخرى</span><br>للتعلّم والدراسة؟</div>
<div class="big">«مهارة»</div>
<div class="s2 a-up" ${d(0.6)}>اكتبها في التعليقات 👇 وتصلك في الرسائل</div></div>
<img class="sideF" src="${P(7)}" style="left:280px;width:520px;height:860px">` },

  cta(1, '📌 احفظه وأرسله لصديق يريد مهارة جديدة في 2027'),
]};

// ---------- REEL 3: WhatsApp snow ----------
const flakes = (n, seed) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const dur = 2 + r() * 2; o += `<i style="left:${Math.round(r() * 680)}px;font-size:${Math.round(28 + r() * 40)}px;animation-duration:${dur.toFixed(2)}s;animation-delay:-${(r() * dur).toFixed(2)}s">❄</i>`; } return o; };
const confetti = (n) => { const cols = ['#7CF0C2', '#FFD27A', '#FF7A9C', '#7AB8FF', '#C79BFF']; let o = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const R = 260 + (i % 4) * 70; o += `<b style="background:${cols[i % 5]};--x:${Math.round(Math.cos(a) * R)}px;--y:${Math.round(Math.sin(a) * R + 120)}px;--d:1.25s"></b>`; } return o; };
const waMock = (snowDelay, msgDelay, st='') => `<div class="wa" style="${st}"><div class="top"><div class="av">م</div>صديقي</div>
 <div class="msgs"><div class="m1">كل عام وأنت بخير 🎉</div><div class="m2" style="--d:${msgDelay}s${snowDelay<0?';animation:none':''}">❄️</div></div>
 <div class="snow" style="--s:${snowDelay}s${snowDelay<0?';animation:none;opacity:1':''}">${flakes(34, 11)}</div>
 <div class="bar2"><div class="inp">❄️</div><div class="snd">➤</div></div></div>`;

const r3 = { scenes: [
  { dur: 2.8, raw: true, html: `${C}
<div class="lbl">واتساب: ميزة جديدة ❄️</div>
${waMock(-1, 0, 'top:600px')}
<img class="sideF" src="${P(5)}" style="width:480px;height:820px;left:-70px;z-index:3;animation:bob 2s ease-in-out infinite">
<div class="sbubble" style="z-index:5"><div class="t" style="font-size:92px">أرسل ❄️ في واتساب… <span class="g">وشاهد ماذا يحدث!</span></div></div>` },

  { dur: 3.2, raw: true, html: `${C}
<div class="title a-side" style="top:130px">الثلج <span class="m">يتساقط على الشاشة</span><br>لك ولصديقك ❄️</div>
${waMock(0.9, 0.5)}
<div class="cur2" style="--d:.05s;left:900px;top:1330px">👆</div>
<img class="sideF" src="${P(6)}" style="width:440px;height:760px;left:-70px;z-index:3">` },

  { dur: 3.0, raw: true, html: `${C}
<div class="title a-side" style="top:130px">اضغط مطوّلًا على رسالة<br>واختر <span class="m">🎉 للاحتفال</span></div>
<div class="wa" style="top:520px"><div class="top"><div class="av">م</div>صديقي</div>
 <div class="msgs" style="top:470px"><div class="m1">نجحت في الامتحان! 🥳</div></div>
 <div class="tray" style="--d:.35s;--d2:1.0s;top:330px"><span>❤️</span><span>😂</span><span>😮</span><span class="sel">🎉</span><span>🙏</span></div>
 <div class="bar2"><div class="inp">رسالة</div><div class="snd">🎤</div></div></div>
<div class="conf">${confetti(26)}</div>
<div class="react" style="--d:1.3s;left:810px;top:1110px">🎉</div>
<img class="sideF" src="${P(2)}" style="width:440px;height:760px;left:-70px;z-index:3">` },

  { dur: 2.8, raw: true, html: `${C}
<div class="title a-side">لم يظهر لك؟ <span class="m">لا تقلق</span></div>
<img class="pimg side" src="${P(4)}">
<div class="chips" style="top:360px">
 <div class="chip a-pop" ${d(0.15)}><span class="ar">1</span>حدّث واتساب من المتجر</div>
 <div class="chip a-pop" ${d(0.35)}><span class="ar">2</span>الميزة تصل للحسابات تدريجيًا</div>
 <div class="chip a-pop" ${d(0.55)}><span class="ar">3</span>متاحة في موسم الأعياد فقط ⏳</div>
</div>
<div class="note a-up" style="--d:.9s;top:1010px;left:470px">ظهرت أولًا في النسخ التجريبية لأندرويد وآيفون</div>` },

  cta(6, 'أرسل ❄️ لصديقك الآن… ثم أرسل له الفيديو 😄'),
]};

fs.writeFileSync('/home/claude/build/r1.json', JSON.stringify(r1));
fs.writeFileSync('/home/claude/build/r2.json', JSON.stringify(r2));
fs.writeFileSync('/home/claude/build/r3.json', JSON.stringify(r3));
