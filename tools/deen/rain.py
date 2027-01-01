# Original rain ambience (no music): filtered noise bed + random droplets + slow gusts. Stereo 44.1 kHz.
import numpy as np, wave, sys
SR = 44100; dur = float(sys.argv[1]); out = sys.argv[2]
n = int(SR * dur); rng = np.random.default_rng(3)
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y
def bed(seed):
    r = np.random.default_rng(seed); w = r.standard_normal(n)
    hiss = w - lp(w, 0.05)                 # remove rumble
    body = lp(w, 0.18)                     # soft "shhh"
    x = 0.12 * hiss + 0.9 * lp(body, 0.35)
    t = np.arange(n) / SR
    gust = 0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * t + seed) + 0.1 * np.sin(2 * np.pi * 0.37 * t + 2 * seed)
    return x * gust
L, R = bed(1), bed(2)
# droplets: tiny decaying resonant clicks
for ch in (L, R):
    for _ in range(int(dur * 14)):
        i = rng.integers(0, n - 3000); k = int(SR * rng.uniform(0.004, 0.02)); f = rng.uniform(1800, 5200)
        tt = np.arange(k) / SR
        ch[i:i + k] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * rng.uniform(180, 420)) * rng.uniform(0.05, 0.25)
# gentle fade in/out
fade = np.ones(n); fi = int(SR * 1.2); fo = int(SR * 2.0)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
st = np.stack([L * fade, R * fade], 1); st = st / np.abs(st).max() * 0.35
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
