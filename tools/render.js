// usage: node render.js scenes.json outdir [--check]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const [, , cfgPath, outRel, flag] = process.argv; const outDir = path.resolve(outRel);
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const FPS = 30;
const FONT = '/home/claude/build/package/files/';

function css() {
  const faces = [600, 700, 800, 900].map(w => `
@font-face{font-family:Cairo;font-weight:${w};src:url(file://${FONT}cairo-arabic-${w}-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200E,U+2010-2011,U+204F,U+2E41;}
@font-face{font-family:Cairo;font-weight:${w};src:url(file://${FONT}cairo-latin-${w}-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}`).join('');
  return faces + `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{background:#0E1424;color:#fff;font-family:Cairo,'DejaVu Sans',sans-serif;font-weight:800;direction:rtl;position:relative}
.bg1{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(124,240,194,.16),rgba(124,240,194,0) 65%);top:-250px;left:-300px}
.bg2{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(110,140,255,.14),rgba(110,140,255,0) 65%);bottom:-300px;right:-350px}
.wrap{position:absolute;inset:0;padding:150px 80px 200px;display:flex;flex-direction:column;justify-content:center;gap:38px}
.label{align-self:flex-start;background:rgba(124,240,194,.14);color:#7CF0C2;border:3px solid #7CF0C2;border-radius:60px;padding:10px 34px;font-size:42px;font-weight:800}
.hook{font-size:112px;line-height:1.22;font-weight:900}
.hook .m,.m{color:#7CF0C2}
.h2{font-size:78px;line-height:1.25;font-weight:900}
.sub{font-size:52px;line-height:1.45;color:#C9D1E3;font-weight:700}
.muted{font-size:40px;line-height:1.5;color:#8D97B0;font-weight:700}
.keys{display:flex;gap:22px;direction:ltr;justify-content:center;align-items:center;font-size:64px}
.key{background:#1B2440;border:4px solid #7CF0C2;border-bottom-width:12px;border-radius:24px;padding:14px 40px;color:#fff;font-weight:900;font-family:Cairo,'DejaVu Sans',sans-serif}
.plus{color:#8D97B0}
.card{background:#151D33;border:3px solid #26314F;border-radius:36px;padding:40px 46px;font-size:50px;line-height:1.5;font-weight:700;color:#fff}
.path{background:#151D33;border-right:10px solid #7CF0C2;border-radius:24px;padding:30px 40px;font-size:48px;line-height:1.6;color:#C9D1E3;font-weight:700}
.path b{color:#fff;font-weight:900}
.num{display:inline-flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:50%;background:#7CF0C2;color:#0E1424;font-size:60px;font-weight:900;margin-left:24px;vertical-align:middle}
.row{display:flex;align-items:center;font-size:58px;font-weight:800;line-height:1.35}
.list{display:flex;flex-direction:column;gap:30px}
.item{background:#151D33;border-radius:28px;padding:26px 36px;font-size:52px;font-weight:800;line-height:1.4}
.item .m{font-weight:900}
.prompt{border:6px solid #7CF0C2;border-radius:36px;background:#0F2A2A;padding:44px 48px;font-size:45px;line-height:1.62;font-weight:700;color:#fff;box-shadow:0 0 60px rgba(124,240,194,.25)}
.prompt .ph{color:#7CF0C2;font-weight:900}
.stop{align-self:center;background:#7CF0C2;color:#0E1424;border-radius:60px;padding:14px 44px;font-size:46px;font-weight:900}
.handle{position:absolute;bottom:90px;left:0;right:0;text-align:center;direction:ltr;font-size:38px;color:#8D97B0;font-weight:700}
.bighandle{direction:ltr;text-align:center;font-size:84px;font-weight:900;color:#7CF0C2}
.follow{align-self:center;background:#7CF0C2;color:#0E1424;border-radius:80px;padding:22px 90px;font-size:70px;font-weight:900}
.center{text-align:center}
.warn{font-size:40px;line-height:1.5;color:#FFD27A;font-weight:700}
@keyframes pop{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}
@keyframes up{from{opacity:0;transform:translateY(70px)}to{opacity:1;transform:none}}
@keyframes side{from{opacity:0;transform:translateX(-90px)}to{opacity:1;transform:none}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.a-pop{animation:pop .4s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d,0s)}
.a-up{animation:up .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.a-side{animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.a-pulse{animation:pulse 1.2s ease-in-out infinite;animation-delay:var(--d,0s)}
`;
}

function page(scene) {
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css()}</style></head><body>
<div class="bg1"></div><div class="bg2"></div>
${scene.raw ? scene.html : `<div class="wrap">${scene.html}</div>`}
${scene.noHandle ? '' : '<div class="handle">@eng.tasneem.sadi</div>'}
</body></html>`;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const list = [];
  for (let i = 0; i < cfg.scenes.length; i++) {
    const sc = cfg.scenes[i];
    const html = path.join(outDir, `scene${i + 1}.html`);
    fs.writeFileSync(html, page(sc));
    await p.goto('file://' + html);
    await p.evaluate(() => document.fonts.ready);
    const seek = async t => p.evaluate(ms => { document.getAnimations().forEach(a => { a.pause(); a.currentTime = ms; }); }, t * 1000);
    if (flag === '--check') {
      for (const [tag, t] of [['a', 0], ['m', sc.dur * 0.45], ['b', sc.dur - 0.05]]) {
        await seek(t);
        await p.screenshot({ path: path.join(outDir, `chk_${i + 1}${tag}.jpg`), type: 'jpeg', quality: 80 });
      }
      continue;
    }
    const out = path.join(outDir, `scene${i + 1}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out]);
    const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
    const n = Math.round(sc.dur * FPS);
    for (let f = 0; f < n; f++) {
      await seek(f / FPS);
      const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await done;
    list.push(`file '${out}'`);
  }
  await browser.close();
  if (flag !== '--check') fs.writeFileSync(path.join(outDir, 'list.txt'), list.join('\n') + '\n');
})();
