# Reel tools — STYLE SINCE 2026-12-26: NO CHARACTER (Tasneem asked to stop using the persona images)

Use tools/pro.js (text + UI mockups, no character) as the template, NOT persona2.js / reels_new.js / viral.js.
Professional editing: animated background + grid, top progress bar, kinetic word-by-word titles, full-width UI mockups
(settings menus, task manager, phone/WhatsApp screens, prompt windows), tap cursor + ripple, SFX, and xfade transitions.
Pipeline: node pro.js → node render.js p_<reel>.json out_p_<reel> [--check] → python3 xfade.py p_<reel>.json out_p_<reel> p_<reel>.mp4
(0.3 s transitions; scene durations in pro.js already account for the overlap) → mix music + sfx.py.
Hook scene: no entry animation on the hook text, first frame fully visible. Never put her name or a character on designs.

(Old persona notes below are kept for history only; do not use the characters.)

# Reel tools (persona style, since 2026-12-25)

Setup in a fresh run:
1. mkdir -p /home/claude/build/char && cp tools/* /home/claude/build/ && cp characters/tasneem/pose*.png /home/claude/build/char/
2. cd /home/claude/build && npm pack @fontsource/cairo && tar xzf fontsource-cairo-*.tgz   (render.js reads fonts from /home/claude/build/package/files/)
3. Write a scene file like reels_new.js / viral.js (they require ./persona2.js for shared CSS), then:
   node render.js <reel>.json out_<reel> --check   (frames at start/middle/end of every scene: chk_<n>a/m/b.jpg)
   node render.js <reel>.json out_<reel>
   ffmpeg concat out_<reel>/list.txt, then mix music + SFX (sfx.py <dur> out.wav "[(t,'click'|'pop'|'whoosh'|'ding'|'ding2'|'wah'),...]").

Poses (characters/tasneem/poseN.png, cropped from sheet.png, upscaled 2.6x):
1 arms crossed (confident) · 2 idea, finger up + light bulb · 3 holding laptop, open palm · 4 thinking, hand on chin
5 surprised, hands on cheeks · 6 wink + thumbs up · 7 explaining, both hands · 8 holding tablet, open palm
9 stressed, hands on head · 10 typing on laptop

CHARACTER MUST BE FULLY VISIBLE: use object-fit:cover with object-position:50% 0 and a box whose aspect is close to
the pose image (≈0.5–0.58 width/height), and edge-only masks (linear-gradient top 5% / bottom 75–80% / sides 12–14%,
intersected) as in .hero4/.hero5/.sideF. Never use the radial mask on a big hero (it cut the head off pose 4).
Check every scene's frames: whole head, hijab, face and hands visible, nothing cropped or faded over the face.

# GROWTH RULES SINCE 2027-01-02 (Tasneem: "ابذل أقصى جهدك… فيديوهات تنتشر أسرع وتكون مفيدة فعلاً")
Data (31 IG reels, 2026-12-02 → 2027-01-01): 29 reels stuck at reach ~100–115 (avg 105); only 2 broke out, both 14:00
Windows panic fixes: "كمبيوترك علّق؟" (reach 1,129, 48 saves, 20 likes) and "الصوت اختفى" (1,098, 24 saves, 7 shares, 11 likes).
Instagram's stated signals: watch time/completion, sends per reach, likes per reach; originality. Trial Reels need 1,000+ followers.
- SEND-FIRST: every reel names who to send it to, as a sticker visible from frame 0 (.sndst in reels_2027-01-02.js).
- 14:00 = numbered series «كمبيوترك…» on the biggest-demand Windows problems, "الجزء N" badge from frame 0.
- Score ≥6 candidate topics (urgency, mass audience, sendability, instant visible result, verifiable) and make the top 3.
- Fix reels 8–11 s; result at frame 0; ending that loops back to the first frame.

# NEW STYLE SINCE 2026-12-31 (Tasneem said the reels became boring; she cannot film her screen)
Rotate formats so no two days look alike: (1) full-screen phone/app POV (see pov_2026-12-31.js: the UI fills the whole
frame, a white/yellow caption sticker on top, POV/situation hook), (2) before/after with the result in the first second,
(3) "ChatGPT vs Gemini" test with the winner at the end, (4) meme/situation then the fix. Change palette/background every
day (night purple, light, warm, etc.), one big caption per scene, 8–12 s, and a different ending each day (no fixed spinning-logo CTA).
