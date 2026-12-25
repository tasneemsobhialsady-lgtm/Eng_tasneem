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
