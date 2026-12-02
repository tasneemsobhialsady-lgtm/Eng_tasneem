"""Original royalty-free background tracks, synthesized from scratch (no samples)."""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 44100
rng = np.random.default_rng(7)

def note(m):  # midi -> Hz
    return 440.0 * 2 ** ((m - 69) / 12)

def env(n, a=0.01, r=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
    return e

def lp(x, fc):
    b, a = butter(2, fc / (SR / 2), "low"); return lfilter(b, a, x)

def hp(x, fc):
    b, a = butter(2, fc / (SR / 2), "high"); return lfilter(b, a, x)

def keys(freq, dur, bright=0.35, r=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    w = np.sin(2*np.pi*freq*t) + bright*np.sin(4*np.pi*freq*t) + 0.12*np.sin(6*np.pi*freq*t)
    w *= 1 + 0.003*np.sin(2*np.pi*5*t)  # slight wobble
    return w * env(n, 0.008, r)

def pluck(freq, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    saw = 2*((freq*t) % 1) - 1
    return lp(saw, 2500) * env(n, 0.003, 0.18)

def bass(freq, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2*np.pi*freq*t) + 0.3*np.sin(4*np.pi*freq*t)) * env(n, 0.01, dur*0.8)

def kick():
    n = int(0.35*SR); t = np.arange(n)/SR
    f = 50 + 90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*9)

def snare(soft=False):
    n = int(0.25*SR); t = np.arange(n)/SR
    x = hp(rng.standard_normal(n), 1200) * np.exp(-t*(25 if soft else 18))
    return x * (0.5 if soft else 0.8) + 0.3*np.sin(2*np.pi*190*t)*np.exp(-t*30)

def hat():
    n = int(0.06*SR); t = np.arange(n)/SR
    return hp(rng.standard_normal(n), 7000) * np.exp(-t*70) * 0.35

def add(buf, x, pos, g=1.0):
    i = int(pos*SR); j = min(len(buf), i+len(x))
    if i < len(buf): buf[i:j] += g * x[:j-i]

def reverb(x, mix=0.25):
    y = x.copy()
    for d, g in [(0.037, .5), (0.053, .4), (0.071, .33), (0.113, .25), (0.149, .18)]:
        k = int(d*SR); z = np.zeros_like(x); z[k:] = x[:-k]*g; y += z * mix
    return y

# progressions as midi chords (vi-IV-I-V and friends)
PROG_A = [[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]]   # Am7 Fmaj7 Cmaj7 G7
PROG_B = [[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,60,64,67]]   # Dm7 G7 Cmaj7 Am7
PROG_C = [[52,55,59,62],[48,52,55,59],[55,59,62,66],[50,54,57,60]]   # Em7 Cmaj7 G D

def track(name, bpm, prog, style, bars=16):
    beat = 60/bpm; bar = 4*beat; L = bars*bar + 2
    mus = np.zeros(int(L*SR)); drm = np.zeros_like(mus)
    for b in range(bars):
        t0 = b*bar; ch = prog[b % len(prog)]
        if style == "lofi":
            for k, m in enumerate(ch):
                add(mus, keys(note(m), bar, 0.25, 1.4), t0 + k*0.018, 0.16)
            add(mus, bass(note(ch[0]-12), bar*0.9), t0, 0.35)
            if b >= 2:
                for s in range(4):
                    add(drm, kick(), t0 + s*beat if s in (0, 2) else -9, 0.8) if s in (0,2) else None
                    if s in (1,3): add(drm, snare(True), t0 + s*beat, 0.45)
                for e in range(8):
                    sw = 0.06*beat if e % 2 else 0
                    add(drm, hat(), t0 + e*beat/2 + sw, 0.55)
        elif style == "tech":
            add(mus, keys(note(ch[0]), bar, 0.5, 2.0)*0.6 + 0, t0, 0.10)
            arp = ch + [ch[1]+12, ch[2]+12]
            for e in range(16):
                m = arp[[0,1,2,3,4,3,2,1][e % 8]] + 12
                add(mus, pluck(note(m), beat/4*1.6), t0 + e*beat/4, 0.11)
            add(mus, bass(note(ch[0]-12), bar*0.95), t0, 0.30)
            if b >= 1:
                for s in range(4): add(drm, kick(), t0 + s*beat, 0.75)
                for s in (1,3): add(drm, snare(), t0 + s*beat, 0.35)
                for e in range(8): add(drm, hat(), t0 + e*beat/2 + beat/4, 0.6)
        elif style == "corporate":
            for k, m in enumerate(ch):
                add(mus, keys(note(m+12), bar, 0.4, 1.0), t0, 0.12)
            for e in range(8):
                m = ch[[0,2,1,3,2,1,3,2][e]] + 12
                add(mus, pluck(note(m), beat/2*1.4), t0 + e*beat/2, 0.09)
            add(mus, bass(note(ch[0]-12), beat*1.8), t0, 0.32)
            add(mus, bass(note(ch[0]-12), beat*1.8), t0 + 2*beat, 0.28)
            if b >= 2:
                for s in (0,2): add(drm, kick(), t0 + s*beat, 0.7)
                for s in (1,3): add(drm, snare(True), t0 + s*beat, 0.4)
                for e in range(16): add(drm, hat(), t0 + e*beat/4, 0.35 if e % 2 else 0.5)
    if style == "lofi":
        mus = lp(mus, 3200)
        mus += lp(rng.standard_normal(len(mus)), 3000) * 0.006   # vinyl hiss
    x = reverb(mus, 0.3) + drm
    # fades + normalize to about -14 dBFS RMS-ish
    n = len(x); f = int(1.5*SR)
    x[:int(0.05*SR)] *= np.linspace(0, 1, int(0.05*SR)); x[-f:] *= np.linspace(1, 0, f)
    x = np.tanh(x / np.max(np.abs(x)) * 1.2) * 0.8
    st = np.stack([x, np.roll(x, int(0.008*SR))*0.97], 1)  # light stereo width
    wavfile.write(f"/home/claude/music/{name}.wav", SR, (st*32767).astype(np.int16))
    print(name, round(n/SR, 1), "s")

track("lofi_chill", 84, PROG_A, "lofi", bars=12)
track("tech_upbeat", 118, PROG_C, "tech", bars=16)
track("corporate_light", 104, PROG_B, "corporate", bars=14)
