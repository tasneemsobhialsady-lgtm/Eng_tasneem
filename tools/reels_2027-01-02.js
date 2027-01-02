// 2027-01-02 — three reels, three formats, three palettes (none used on 2027-01-01):
//  r1 (14:00) BEFORE / AFTER, night purple + pink: "شريط المهام علّق أو اختفى؟" (restart Windows Explorer, auto-hide off)
//  r2 (18:00) FULL-SCREEN CHAT POV, charcoal + yellow sticker: complaint letter prompt
//  r3 (21:00) NUMBERED STEPS (new side-ribbon layout), ice white + red: SIM PIN lock after phone theft
// usage: node reels_2027-01-02.js  -> writes /home/claude/build/e_r1.json e_r2.json e_r3.json
const fs = require('fs'); const TR = 0.3;
const common = `
.sndst{position:absolute;left:90px;right:90px;z-index:25;text-align:center;border-radius:60px;padding:18px 30px;font-size:52px;font-weight:900;box-shadow:0 18px 40px rgba(0,0,0,.25);animation:zpulse 1.2s ease-in-out infinite}
.gbar{position:absolute;top:0;left:0;right:0;height:12px;z-index:30}
.gbar i{position:absolute;right:0;top:0;bottom:0;width:var(--a);animation:gb var(--dur) linear both}
@keyframes gb{to{width:var(--b)}}
@keyframes zin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes zup{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes zpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.zi{animation:zin .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d,0s)}
.zu{animation:zup .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.tapx{position:absolute;font-size:120px;z-index:28;animation:tapx .6s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes tapx{0%{opacity:0;transform:translate(160px,220px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.ripx{position:absolute;width:70px;height:70px;border-radius:50%;border:7px solid var(--rc,#fff);z-index:28;opacity:0;animation:ripx .6s ease-out both;animation-delay:var(--d)}
@keyframes ripx{0%{opacity:0;transform:scale(.3)}1%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3.2)}}
.hndx{position:absolute;bottom:70px;left:0;right:0;text-align:center;direction:ltr;font-size:36px;font-weight:800;z-index:29}
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
`;
function build(css, bg, barColor, sc) {
  const total = sc.reduce((a, s) => a + s.dur, 0) - TR * (sc.length - 1); let t = 0;
  return { total, scenes: sc.map(s => { const a = (t / total * 100).toFixed(2), b = (Math.min(total, t + s.dur) / total * 100).toFixed(2); t += s.dur - TR;
    return { dur: s.dur, raw: true, noHandle: true, html: `<style>${common}${css}.gbar{background:${barColor[0]}}.gbar i{background:${barColor[1]}}</style>${bg}<div class="gbar"><i style="--a:${a}%;--b:${b}%;--dur:${s.dur}s"></i></div>${s.html}` }; }) };
}

/* ---------------- REEL 1: before / after, night purple ---------------- */
const c1 = `
body{background:#150C2E;color:#fff}
.p1bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 85% 10%,rgba(255,92,168,.28),transparent 42%),radial-gradient(circle at 10% 90%,rgba(140,100,255,.32),transparent 45%),#150C2E}
.p1hk{position:absolute;top:120px;left:40px;right:40px;text-align:center;z-index:5;font-size:94px;font-weight:900;line-height:1.2}
.p1hk span{color:#FF5CA8;font-size:110px}
.p1hk small{font-size:78px}
.p1scr{position:absolute;left:90px;right:90px;height:430px;border-radius:30px;overflow:hidden;z-index:4;border:6px solid #2E2152;box-shadow:0 30px 70px rgba(0,0,0,.45);
 background:radial-gradient(ellipse at 60% 110%,#4F7BFF,transparent 60%),radial-gradient(ellipse at 20% 120%,#9A5BFF,transparent 55%),linear-gradient(#1B2E6B,#263F8F)}
.p1tag{position:absolute;top:22px;right:22px;border-radius:22px;padding:6px 26px;font-size:44px;font-weight:900;z-index:3}
.p1tag.bad{background:#FF3B5C}.p1tag.ok{background:#22C55E}
.p1tb{position:absolute;left:0;right:0;bottom:0;height:96px;background:rgba(20,24,45,.82);display:flex;align-items:center;justify-content:center;gap:26px;font-size:52px;direction:ltr}
.p1tb.dead{filter:grayscale(1) brightness(.6)}
.p1tb.dead:after{content:"⏳ لا يستجيب";position:absolute;top:-86px;left:50%;transform:translateX(-50%);background:#fff;color:#333;border-radius:18px;padding:4px 24px;font-size:38px;font-weight:900;direction:rtl;filter:none;white-space:nowrap}
.p1tb.live{animation:p1tbup .5s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d,0s)}
@keyframes p1tbup{from{transform:translateY(100%)}to{transform:none}}
.p1tb b{width:64px;height:64px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:44px}
.p1tb b.act{background:rgba(255,255,255,.14)}
.p1cap{position:absolute;left:40px;right:40px;text-align:center;z-index:5;font-size:60px;font-weight:900;animation:zup .4s both;animation-delay:var(--d,0s)}
.p1cap span{color:#FF5CA8}
.p1st{position:absolute;top:120px;left:60px;right:60px;z-index:5;display:flex;align-items:center;gap:28px}
.p1st b{flex:none;width:130px;height:130px;border-radius:38px;background:linear-gradient(135deg,#FF5CA8,#9A5BFF);display:flex;align-items:center;justify-content:center;font-size:76px;font-weight:900;transform:rotate(-6deg)}
.p1st div{font-size:74px;font-weight:900;line-height:1.15}
.p1st div span{color:#FF9ACB}
.p1keys{position:absolute;top:360px;left:0;right:0;display:flex;justify-content:center;gap:20px;direction:ltr;z-index:5;align-items:center}
.p1keys i{font-style:normal;background:#2A1C52;border:4px solid #B18CFF;border-bottom-width:12px;border-radius:24px;padding:10px 36px;font-size:62px;font-weight:900;animation:p1k .5s both;animation-delay:var(--d)}
.p1keys u{text-decoration:none;color:#8F7BC0;font-size:56px}
@keyframes p1k{0%{opacity:0;transform:translateY(-30px)}60%{opacity:1;transform:translateY(8px)}100%{opacity:1;transform:none}}
.p1win{position:absolute;left:60px;right:60px;z-index:4;background:#F6F4FB;color:#1E1633;border-radius:30px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5);animation:zup .45s both;animation-delay:var(--d,0s)}
.p1win .hd{height:96px;background:#E8E3F5;display:flex;align-items:center;padding:0 34px;font-size:44px;font-weight:900;gap:14px}
.p1win .rw{display:flex;align-items:center;justify-content:space-between;min-height:116px;padding:0 34px;font-size:46px;font-weight:900;border-top:2px solid #E8E3F5}
.p1win .rw small{font-size:38px;color:#6B5F85;font-weight:800}
.p1win .rw.hl{animation:p1hl .25s both;animation-delay:var(--d)}
@keyframes p1hl{to{background:#E3D6FF}}
.p1menu{position:absolute;z-index:6;background:#fff;color:#1E1633;border-radius:24px;box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden;width:470px;animation:zin .3s both;animation-delay:var(--d);transform-origin:top left}
.p1menu div{padding:22px 34px;font-size:44px;font-weight:900;border-top:2px solid #F0ECF8}
.p1menu div.go{animation:p1go .25s both;animation-delay:var(--d2)}
@keyframes p1go{to{background:#9A5BFF;color:#fff}}
.p1path{position:absolute;top:330px;left:50px;right:50px;z-index:5;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}
.p1path i{font-style:normal;background:#2A1C52;border:3px solid #6D52B8;color:#fff;border-radius:22px;padding:8px 24px;font-size:42px;font-weight:900;animation:zin .3s both;animation-delay:var(--d)}
.p1path u{text-decoration:none;color:#FF5CA8;font-size:44px;font-weight:900}
.p1chk{display:inline-flex;width:62px;height:62px;border-radius:14px;margin-left:22px;align-items:center;justify-content:center;font-size:42px;color:#fff;vertical-align:middle;background:#9A5BFF;border:5px solid #9A5BFF;animation:p1un .2s both;animation-delay:var(--d)}
@keyframes p1un{to{background:#fff;color:#fff;border-color:#B7AECB}}
.p1end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:46px;text-align:center;padding:0 50px}
.p1end .q{font-size:92px;font-weight:900;line-height:1.2;animation:zin .4s both}
.p1end .q span{color:#FF5CA8}
.p1end .s{font-size:50px;font-weight:800;color:#CDBDF2;animation:zin .4s both .5s}
.p1bar{width:980px;height:150px;border-radius:40px;background:rgba(255,255,255,.1);border:3px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;gap:18px;animation:p1tbup2 .5s cubic-bezier(.2,.9,.3,1.2) both .2s;direction:rtl}
@keyframes p1tbup2{from{opacity:0;transform:translateY(120px)}to{opacity:1;transform:none}}
.p1bar div{height:104px;border-radius:26px;display:flex;align-items:center;justify-content:center;padding:0 20px;white-space:nowrap;font-size:40px;font-weight:900;background:rgba(255,255,255,.08)}
.p1bar .h{direction:ltr;font-size:36px}
.p1bar .f{background:#FF5CA8;animation:zpulse 1s ease-in-out infinite;animation-delay:1s}
`;
const bg1 = `<div class="p1bg"></div>`;
const h1 = `<div class="hndx" style="color:#9D8CC8">@eng.tasneem.sadi</div>`;
const tbIcons = `<b class="act">⊞</b><b>🔍</b><b>📁</b><b>🌐</b><b>✉️</b><b>🎵</b>`;
const r1 = build(c1, bg1, ['#2A1C52', '#FF5CA8'], [
  { dur: 2.7, html: `<div class="p1hk"><small>شريط المهام في ويندوز</small><br><span>علّق أو اختفى؟</span></div>
<div class="p1scr" style="top:470px"><span class="p1tag bad">قبل</span><div class="p1tb dead">${tbIcons}</div></div>
<div class="p1scr" style="top:980px"><span class="p1tag ok">بعد 10 ثوانٍ</span><div class="p1tb live" style="--d:.9s">${tbIcons}</div></div>
<div class="p1cap" style="--d:1.2s;top:1500px">بلا إعادة تشغيل الكمبيوتر <span>👇</span></div>${h1}` },
  { dur: 3.4, html: `<div class="p1st"><b>1</b><div>علّق؟ أعِد تشغيل<br><span>مستكشف Windows</span></div></div>
<div class="p1keys"><i style="--d:.1s">Ctrl</i><u>+</u><i style="--d:.2s">Shift</i><u>+</u><i style="--d:.3s">Esc</i></div>
<div class="p1win" style="--d:.5s;top:560px"><div class="hd">📊 إدارة المهام</div>
 <div class="rw"><span>Google Chrome</span><small>12%</small></div>
 <div class="rw"><span>Microsoft Word</span><small>4%</small></div>
 <div class="rw hl" style="--d:1.3s"><span>📁 مستكشف Windows</span><small>لا يستجيب</small></div>
 <div class="rw"><span>الإعدادات</span><small>0%</small></div></div>
<div class="ripx" style="--d:1.3s;--rc:#9A5BFF;left:700px;top:940px"></div><div class="tapx" style="--d:.8s;left:660px;top:930px">👆</div>
<div class="p1menu" style="--d:1.6s;--d2:2.3s;left:120px;top:990px"><div>إنهاء المهمة</div><div class="go">🔄 إعادة التشغيل</div></div>
<div class="ripx" style="--d:2.3s;--rc:#FF5CA8;left:330px;top:1115px"></div>
<div class="p1cap" style="--d:2.5s;top:1380px">زر أيمن ← <span>إعادة التشغيل</span> ✅</div>${h1}` },
  { dur: 3.3, html: `<div class="p1st"><b>2</b><div>اختفى؟ ألغِ<br><span>الإخفاء التلقائي</span></div></div>
<div class="p1path"><i class="ltr" style="--d:.1s">Win + I</i><u>←</u><i style="--d:.2s">التخصيص</i><u>←</u><i style="--d:.3s">شريط المهام</i><u>←</u><i style="--d:.4s">سلوكيات شريط المهام</i></div>
<div class="p1win" style="--d:.5s;top:610px"><div class="hd">⚙️ سلوكيات شريط المهام</div>
 <div class="rw"><span><span class="p1chk" style="--d:1.5s">✓</span>إخفاء شريط المهام تلقائيًا</span></div>
 <div class="rw"><span><span class="p1chk" style="animation:none;background:#fff;border-color:#B7AECB"></span>عرض الشارات على التطبيقات</span></div></div>
<div class="ripx" style="--d:1.5s;--rc:#9A5BFF;left:840px;top:745px"></div><div class="tapx" style="--d:1.0s;left:800px;top:735px">👆</div>
<div class="p1scr" style="top:1040px;height:340px"><div class="p1tb live" style="--d:1.9s">${tbIcons}</div></div>
<div class="p1cap" style="--d:2.1s;top:1440px">أزِل العلامة ✔️ <span>فيبقى ظاهرًا دائمًا</span></div>${h1}` },
  { dur: 2.5, html: `<div class="p1end"><div class="q">نفعتك؟<br><span>نعم أم لا</span> 👇</div>
<div class="p1bar"><div>📌 احفظه</div><div class="h">@eng.tasneem.sadi</div><div class="f">➕ تابِع</div><div>📤 أرسله</div></div>
<div class="s">حلّ لمشكلة في كمبيوترك كل يوم 💻</div></div>
<div class="ripx" style="--d:1.2s;--rc:#fff;left:300px;top:925px"></div>` },
]);

/* ---------------- REEL 2: full-screen chat POV, charcoal + yellow ---------------- */
const c2 = `
body{background:#171717;color:#ECECEC}
.q2top{position:absolute;top:12px;left:0;right:0;height:120px;display:flex;align-items:center;justify-content:space-between;padding:0 46px;font-size:44px;font-weight:900;color:#ECECEC;border-bottom:2px solid #2A2A2A;z-index:3;direction:rtl}
.q2top small{font-size:40px;color:#8E8E8E}
.q2stk{position:absolute;left:60px;right:60px;z-index:20;background:#FFD43B;color:#111;border-radius:28px;padding:24px 30px;text-align:center;font-size:76px;font-weight:900;line-height:1.2;box-shadow:0 20px 50px rgba(0,0,0,.5);transform:rotate(-2deg)}
.q2stk.w{background:#fff}
.q2stk small{display:block;font-size:50px;margin-top:6px}
.q2msg{position:absolute;right:50px;max-width:820px;z-index:4;background:#2A2A2A;border-radius:34px 34px 34px 10px;padding:26px 34px;font-size:44px;line-height:1.5;font-weight:700;color:#DADADA;animation:zup .35s both;animation-delay:var(--d,0s)}
.q2msg small{display:block;font-size:32px;color:#8E8E8E;margin-top:6px}
.q2msg.me{right:auto;left:50px;background:#3A3A3A;border-radius:34px 34px 10px 34px}
.q2seen{position:absolute;left:60px;z-index:4;font-size:36px;color:#FF6B6B;font-weight:900;animation:zup .35s both;animation-delay:var(--d)}
.q2user{position:absolute;left:40px;right:40px;top:440px;z-index:4;background:#2F2F2F;border-radius:40px;padding:40px 44px;font-size:52px;line-height:1.6;font-weight:700;color:#fff;animation:zup .4s both .15s}
.q2user .ph{color:#FFD43B;font-weight:900}
.q2inp{position:absolute;left:40px;right:40px;bottom:200px;height:120px;border-radius:60px;background:#2A2A2A;display:flex;align-items:center;padding:0 40px;font-size:42px;color:#8E8E8E;font-weight:700;z-index:4;justify-content:space-between}
.q2inp b{width:84px;height:84px;border-radius:50%;background:#ECECEC;color:#171717;display:flex;align-items:center;justify-content:center;font-size:48px}
.q2ai{position:absolute;left:50px;right:50px;z-index:4;font-size:44px;line-height:1.55;font-weight:700;color:#ECECEC;animation:zup .4s both;animation-delay:var(--d,0s)}
.q2ai b{color:#FFD43B}
.q2ln{height:30px;border-radius:15px;background:#2E2E2E;margin:22px 0;width:var(--w);animation:q2sh 1.2s linear infinite}
@keyframes q2sh{50%{background:#3A3A3A}}
.q2chips{position:absolute;left:50px;right:50px;z-index:4;display:flex;flex-direction:column;gap:22px}
.q2chips div{background:#232323;border:3px solid #FFD43B;border-radius:28px;padding:20px 32px;font-size:48px;font-weight:900;animation:zin .35s both;animation-delay:var(--d)}
.q2end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px;text-align:center;padding:0 60px}
.q2bm{width:260px;height:330px;position:relative;animation:zin .45s cubic-bezier(.2,.9,.3,1.4) both}
.q2bm svg{width:100%;height:100%}
.q2bm .fill{animation:q2f .5s both .7s}
@keyframes q2f{from{fill:transparent}to{fill:#FFD43B}}
.q2end .t{font-size:96px;font-weight:900;line-height:1.15;animation:zin .4s both .3s}
.q2end .t span{color:#FFD43B}
.q2end .h{direction:ltr;font-size:78px;font-weight:900;animation:zin .4s both .5s}
.q2end .s{font-size:50px;font-weight:800;color:#BDBDBD;animation:zin .4s both .65s}
.q2end .c{background:#FFD43B;color:#111;border-radius:40px;padding:14px 46px;font-size:50px;font-weight:900;animation:zin .4s both .8s}
`;
const h2 = `<div class="hndx" style="color:#777">@eng.tasneem.sadi</div>`;
const top2a = `<div class="q2top"><span>🎧 خدمة العملاء</span><small>آخر ظهور قبل أسبوع</small></div>`;
const top2b = `<div class="q2top"><span>ChatGPT</span><small>+ محادثة جديدة</small></div>`;
const PROMPT = `اكتب رسالة شكوى رسمية إلى <span class="ph">[اسم الشركة]</span> بخصوص <span class="ph">[المشكلة]</span> التي بدأت في <span class="ph">[التاريخ]</span>، ورقم الطلب أو الحساب <span class="ph">[الرقم]</span>. رتّب ما حدث في 3 نقاط قصيرة، ثم اطلب بوضوح <span class="ph">[استرجاع المبلغ / الإصلاح / الاستبدال]</span> خلال <span class="ph">[7 أيام]</span>. الأسلوب مهذّب وحازم بلا تهديد، مع عنوان واضح للرسالة.`;
const r2 = build(c2, '', ['#2A2A2A', '#FFD43B'], [
  { dur: 2.5, html: `${top2a}
<div class="q2stk" style="top:190px">شكواك تُهمَل؟ 😤<small>أمر ChatGPT يكتبها لك باحتراف</small></div>
<div class="q2msg me" style="top:560px;animation:none">مرّ أسبوعان والإنترنت مقطوع! 😡<small>اليوم 14</small></div>
<div class="q2msg" style="top:790px;animation:none">شكرًا لتواصلك، سيتم الردّ خلال 48 ساعة<small>ردّ آلي</small></div>
<div class="q2msg" style="top:1030px;--d:.5s">شكرًا لتواصلك، سيتم الردّ خلال 48 ساعة<small>ردّ آلي</small></div>
<div class="q2msg" style="top:1270px;--d:1.0s">شكرًا لتواصلك، سيتم الردّ خلال 48 ساعة<small>ردّ آلي</small></div>
<div class="q2seen" style="--d:1.5s;top:1500px">✓✓ تمت القراءة… ولا حلّ</div><div class="sndst" style="top:1620px;background:#FFD43B;color:#111">📤 أرسله لمن ينتظر ردّ الشركة</div>${h2}` },
  { dur: 5.3, html: `${top2b}
<div class="q2stk" style="top:170px;font-size:64px">⏸️ أوقف الفيديو وانسخ الأمر</div>
<div class="q2user">${PROMPT}</div>
<div class="q2inp"><span>غيّر ما بين القوسين ✍️</span><b>↑</b></div>
<div class="ripx" style="--d:4.4s;--rc:#FFD43B;left:100px;top:1620px"></div>${h2}` },
  { dur: 2.8, html: `${top2b}
<div class="q2stk w" style="top:170px;font-size:66px">رسالة رسمية في ثوانٍ ✅</div>
<div class="q2ai" style="top:420px;--d:.1s"><b>الموضوع:</b> شكوى رسمية بخصوص [المشكلة] – رقم الطلب [الرقم]
<div class="q2ln" style="--w:100%"></div><div class="q2ln" style="--w:86%"></div><div class="q2ln" style="--w:93%"></div><div class="q2ln" style="--w:60%"></div></div>
<div class="q2chips" style="top:900px"><div style="--d:.6s">📎 أرفق الفاتورة والصور</div><div style="--d:.9s">📆 اذكر التواريخ بدقّة</div><div style="--d:1.2s">✉️ أرسلها مكتوبة واحتفظ بنسخة</div></div>${h2}` },
  { dur: 2.5, html: `<div class="q2end">
<div class="q2bm"><svg viewBox="0 0 100 130"><path class="fill" d="M12 6h76v116L50 96 12 122z" stroke="#FFD43B" stroke-width="7" stroke-linejoin="round" fill="transparent"/></svg></div>
<div class="t">احفظ الفيديو<br><span>قبل أن تحتاجه</span></div>
<div class="h">@eng.tasneem.sadi</div><div class="s">تابِع: أمر ذكاء اصطناعي مفيد كل يوم 🤖</div>
<div class="c">لمن تكتب شكواك؟ 👇</div></div>` },
]);

/* ---------------- REEL 3: numbered steps, ice white + red, side ribbon ---------------- */
const c3 = `
body{background:#F3F7FC;color:#0F172A}
.s3bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 100% 0%,#FFE1E6,transparent 40%),radial-gradient(circle at 0% 100%,#DDE9FF,transparent 45%),#F3F7FC}
.s3rib{position:absolute;top:0;bottom:0;right:0;width:150px;background:#E11D48;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px}
.s3rib i{font-style:normal;width:96px;height:96px;border-radius:50%;border:5px solid rgba(255,255,255,.5);color:rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900}
.s3rib i.on{background:#fff;color:#E11D48;border-color:#fff;animation:zpulse 1s ease-in-out infinite}
.s3main{position:absolute;top:0;bottom:0;left:0;right:150px;z-index:3}
.s3hk{position:absolute;top:130px;left:40px;right:40px;text-align:center;font-size:96px;font-weight:900;line-height:1.18}
.s3hk span{color:#E11D48}
.s3ph{position:absolute;width:260px;height:480px;border-radius:44px;background:#0F172A;border:10px solid #334155;box-shadow:0 30px 60px rgba(15,23,42,.25);overflow:visible}
.s3ph .sc{position:absolute;inset:14px;border-radius:30px;background:linear-gradient(#1E3A8A,#3B82F6)}
.s3ph .lb{position:absolute;bottom:-80px;left:-40px;right:-40px;text-align:center;font-size:42px;font-weight:900;color:#334155}
.s3sim{position:absolute;width:120px;height:150px;border-radius:14px 44px 14px 14px;background:linear-gradient(135deg,#FACC15,#EAB308);z-index:6;box-shadow:0 10px 25px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}
.s3sim:after{content:"";width:62px;height:50px;border-radius:8px;background:repeating-linear-gradient(90deg,#A16207 0 3px,#FDE68A 3px 20px)}
.s3sim.mv{animation:s3mv 1.1s cubic-bezier(.5,0,.3,1) both;animation-delay:.3s}
@keyframes s3mv{0%{transform:none}30%{transform:translateY(-90px) rotate(-10deg)}100%{transform:translate(-400px,0) rotate(0)}}
.s3otp{position:absolute;z-index:7;background:#fff;border-radius:26px;padding:18px 26px;font-size:36px;font-weight:900;color:#0F172A;box-shadow:0 20px 40px rgba(15,23,42,.25);animation:zin .35s both;animation-delay:var(--d);white-space:nowrap}
.s3otp b{color:#16A34A}
.s3cap{position:absolute;left:30px;right:30px;text-align:center;font-size:58px;font-weight:900;line-height:1.3;animation:zup .4s both;animation-delay:var(--d,0s)}
.s3cap span{color:#E11D48}
.s3tt{position:absolute;top:120px;left:40px;right:40px;font-size:76px;font-weight:900;line-height:1.18}
.s3tt span{color:#E11D48}
.s3tt small{display:block;font-size:46px;color:#475569;margin-top:10px}
.s3path{position:absolute;top:420px;left:40px;right:40px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.s3path i{font-style:normal;background:#0F172A;color:#fff;border-radius:22px;padding:8px 24px;font-size:42px;font-weight:900;animation:zin .3s both;animation-delay:var(--d)}
.s3path u{text-decoration:none;color:#E11D48;font-size:44px;font-weight:900}
.s3set{position:absolute;left:40px;right:40px;background:#fff;border-radius:34px;box-shadow:0 24px 60px rgba(15,23,42,.14);overflow:hidden;animation:zup .45s both;animation-delay:var(--d,0s)}
.s3set .hd{height:96px;display:flex;align-items:center;padding:0 34px;font-size:42px;font-weight:900;color:#64748B;background:#F8FAFC}
.s3set .rw{display:flex;align-items:center;justify-content:space-between;min-height:130px;padding:0 34px;font-size:48px;font-weight:900;border-top:2px solid #EEF2F7}
.s3set .rw small{font-size:36px;color:#64748B}
.s3tg{width:170px;height:96px;border-radius:48px;background:#CBD5E1;position:relative;flex:none;animation:s3tb .25s both;animation-delay:var(--d)}
.s3tg:after{content:"";position:absolute;top:10px;right:10px;width:76px;height:76px;border-radius:50%;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.2);animation:s3tk .25s both;animation-delay:var(--d)}
@keyframes s3tb{to{background:#22C55E}} @keyframes s3tk{to{right:84px}}
.s3pin{position:absolute;left:40px;right:40px;display:flex;justify-content:center;gap:22px;direction:ltr}
.s3pin b{width:110px;height:130px;border-radius:24px;background:#fff;border:4px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:70px;color:#0F172A;animation:s3d .2s both;animation-delay:var(--d)}
@keyframes s3d{from{color:transparent}to{color:#0F172A;border-color:#E11D48}}
.s3note{position:absolute;left:40px;right:40px;text-align:center;font-size:44px;font-weight:800;color:#475569;animation:zup .4s both;animation-delay:var(--d)}
.s3w{position:absolute;left:40px;right:40px;display:flex;flex-direction:column;gap:34px}
.s3w div{background:#fff;border-right:12px solid var(--c,#E11D48);border-radius:26px;padding:32px 32px;font-size:54px;font-weight:900;line-height:1.35;box-shadow:0 14px 40px rgba(15,23,42,.1);animation:zup .4s both;animation-delay:var(--d)}
.s3w div small{display:block;font-size:42px;color:#64748B;font-weight:800}
.s3end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:42px;text-align:center;padding:0 60px}
.s3card{width:620px;height:760px;border-radius:40px 150px 40px 40px;background:linear-gradient(135deg,#E11D48,#9F1239);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;box-shadow:0 40px 80px rgba(159,18,57,.35);animation:zin .45s cubic-bezier(.2,.9,.3,1.3) both}
.s3card .chip{width:200px;height:160px;border-radius:22px;background:repeating-linear-gradient(90deg,#A16207 0 5px,#FDE68A 5px 40px);display:flex;align-items:center;justify-content:center;font-size:90px}
.s3card .h{direction:ltr;font-size:56px;font-weight:900}
.s3card .s{font-size:44px;font-weight:800;padding:0 40px;line-height:1.35}
.s3end .q{font-size:64px;font-weight:900;animation:zin .4s both .4s}
.s3end .q span{color:#E11D48}
.s3end .snd{background:#0F172A;color:#fff;border-radius:40px;padding:16px 50px;font-size:50px;font-weight:900;animation:zin .4s both .6s}
`;
const bg3 = `<div class="s3bg"></div>`;
const rib = n => `<div class="s3rib">${[1, 2, 3].map(i => `<i class="${i === n ? 'on' : ''}">${i}</i>`).join('')}</div>`;
const h3 = `<div class="hndx" style="color:#94A3B8;right:150px">@eng.tasneem.sadi</div>`;
const r3 = build(c3, bg3, ['#FECDD3', '#0F172A'], [
  { dur: 2.7, html: `<div class="s3main"><div class="s3hk">جوالك سُرق؟ 📱<br><span>شريحتك أخطر منه!</span></div>
<div class="s3ph" style="top:620px;right:60px"><div class="sc"></div><div class="lb">جوالك</div></div>
<div class="s3ph" style="top:620px;left:60px"><div class="sc" style="background:linear-gradient(#111,#333)"></div><div class="lb">جوال اللص</div></div>
<div class="s3sim mv" style="top:780px;right:130px"></div>
<div class="s3otp" style="--d:1.5s;top:520px;left:10px">💬 رمز التحقق: <b class="ltr">482-193</b></div>
<div class="sndst" style="top:1580px;background:#0F172A;color:#fff;right:240px;left:90px">📤 أرسله لأهلك الآن</div><div class="s3cap" style="--d:1.8s;top:1300px">يضعها في جوال آخر<br>و<span>تصله رموز حساباتك</span>!</div></div>${h3}` },
  { dur: 3.0, html: `${rib(1)}<div class="s3main"><div class="s3tt">آيفون: فعّل<br><span>رمز PIN للشريحة</span> 🔐</div>
<div class="s3path"><i style="--d:.1s">الإعدادات</i><u>←</u><i style="--d:.25s">الخلوي</i><u>←</u><i class="ltr" style="--d:.4s">SIM PIN</i></div>
<div class="s3set" style="--d:.4s;top:640px"><div class="hd">الخلوي</div><div class="rw"><span class="ltr">SIM PIN</span><span class="s3tg" style="--d:1.4s"></span></div></div>
<div class="ripx" style="--d:1.4s;--rc:#22C55E;left:150px;top:805px"></div><div class="tapx" style="--d:.9s;left:110px;top:795px">👆</div>
<div class="s3pin" style="top:1100px"><b style="--d:1.9s">•</b><b style="--d:2.05s">•</b><b style="--d:2.2s">•</b><b style="--d:2.35s">•</b></div>
<div class="s3note" style="--d:2.2s;top:1330px">تُقفل الشريحة عند إعادة التشغيل أو نزعها 🔒</div></div>${h3}` },
  { dur: 3.2, html: `${rib(2)}<div class="s3main"><div class="s3tt">أندرويد (سامسونج):<br><span>قفل بطاقة SIM</span> 🔐</div>
<div class="s3path"><i style="--d:.1s">الإعدادات</i><u>←</u><i style="--d:.25s">الأمان والخصوصية</i><u>←</u><i style="--d:.4s">إعدادات أمان أخرى</i><u>←</u><i style="--d:.55s">إعداد قفل بطاقة SIM</i></div>
<div class="s3set" style="--d:.5s;top:820px"><div class="hd">قفل بطاقة SIM</div><div class="rw"><span>قفل بطاقة SIM</span><span class="s3tg" style="--d:1.6s"></span></div><div class="rw"><span>تغيير رمز PIN</span><small>بعد التفعيل</small></div></div>
<div class="ripx" style="--d:1.6s;--rc:#22C55E;left:150px;top:985px"></div><div class="tapx" style="--d:1.1s;left:110px;top:975px">👆</div>
<div class="s3note" style="--d:2.0s;top:1380px">قد تختلف أسماء القوائم حسب نوع الجوال</div></div>${h3}` },
  { dur: 2.9, html: `${rib(3)}<div class="s3main"><div class="s3tt">⚠️ قبل أن تفعّله<small>انتبه لهذه النقاط</small></div>
<div class="s3w" style="top:440px">
<div style="--d:.3s">أول مرة؟ أدخل <span style="color:#E11D48">الرمز الافتراضي</span><small>تجده لدى شركة الاتصالات أو مع الشريحة</small></div>
<div style="--d:.8s;--c:#F59E0B">لا تخمّن الرمز ❌<small>المحاولات الخاطئة تقفل الشريحة وتحتاج رمز PUK</small></div>
<div style="--d:1.3s;--c:#22C55E">ثم غيّره لرمز تحفظه ✅<small>من «تغيير رمز PIN» في القائمة نفسها</small></div></div></div>${h3}` },
  { dur: 2.4, html: `<div class="s3end"><div class="s3card"><div class="chip">🔒</div><div class="h">@eng.tasneem.sadi</div><div class="s">تابِع: حيلة حماية مفيدة لجوالك كل يوم</div></div>
<div class="q">فعّلته؟ <span>نعم أم لا</span> 👇</div><div class="snd">📤 أرسله لأهلك قبل أن يحتاجوه</div></div>` },
]);

for (const [n, r] of [['e_r1', r1], ['e_r2', r2], ['e_r3', r3]]) { fs.writeFileSync(`/home/claude/build/${n}.json`, JSON.stringify(r)); console.log(n, r.total.toFixed(2)); }
