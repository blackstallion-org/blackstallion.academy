#!/usr/bin/env python3
"""
The storm film's score (owner, 2 Dec 2026): an original 16.46 s cue for public/video/storm-herd*.mp4 (/journal), built
here so its licence is clean. Layers:
  - a tanpura-style drone on D (synthesised), swelling towards the big flash;
  - a nagara-style drum pulse (synthesised), sparse at first, rolling into the big flash at 11.7 s;
  - thunder on each lightning flash in the picture (synthesised: a crack, then a rolling rumble);
  - the distant herd (`public/audio/ambience/cavalry-gallop.mp3`, CC0) and one neigh (`interactions/neigh.mp3`, Mixkit
    free licence) and one snort (`interactions/snort.mp3`, Mixkit free licence).
The film loops, so the score is folded: whatever rings past the end is mixed back onto the start, and the drone is
continuous across the seam.

Flash times came from the picture (ffmpeg signalstats YAVG jumps): 4.79, 7.42, 11.67 (the big one), 14.88 s.

  python3 scripts/build-storm-score.py            writes output/storm-score.wav and remuxes both films (picture copied)
Needs numpy and ffmpeg. Run from the repo root.
"""
import os
import subprocess
import sys

import numpy as np

SR = 48000
L = 16.458333  # film length, s
N = int(round(L * SR))
TAIL = 5.0  # rendered past the end, then folded onto the start
NT = N + int(TAIL * SR)
rng = np.random.default_rng(1192)
t_all = np.arange(NT) / SR


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()


def place(buf, clip, at, gain=1.0):
    i = int(at * SR)
    j = min(NT, i + len(clip))
    if j > i:
        buf[i:j] += clip[: j - i] * gain


def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for k in range(len(x)):  # small buffers only (thunder events)
        acc = (1 - a) * x[k] + a * acc
        y[k] = acc
    return y


def lp(x, fc, passes=2):
    for _ in range(passes):
        x = onepole_lp(x, fc)
    return x


def hp(x, fc):
    return x - lp(x, fc, 1)


def brown(n):
    w = rng.standard_normal(n)
    b = np.cumsum(w)
    b -= np.convolve(b, np.ones(2401) / 2401, mode="same")  # remove drift
    return b / (np.abs(b).max() + 1e-9)


def thunder(size):
    """A crack and a rolling rumble. size 0..1."""
    dur = 3.2 + 2.2 * size
    n = int(dur * SR)
    t = np.arange(n) / SR
    crack_n = int(0.35 * SR)
    crack = hp(rng.standard_normal(crack_n), 900) * np.exp(-np.arange(crack_n) / SR / (0.05 + 0.05 * size))
    roll = lp(brown(n), 160 + 120 * size)
    # rumble: slow attack, long decay, uneven tremolo (rolling)
    env = (1 - np.exp(-t / 0.12)) * np.exp(-t / (0.9 + 0.9 * size))
    trem = 0.65 + 0.35 * np.sin(2 * np.pi * (3.1 + rng.random()) * t + rng.random() * 6) * np.sin(2 * np.pi * 0.7 * t + 1)
    mono = roll * env * trem * (0.7 + 0.5 * size)
    mono[:crack_n] += crack * (0.35 + 0.35 * size)
    pan = rng.uniform(-0.35, 0.35)
    st = np.stack([mono * (1 - pan) * 0.5 * 1.4, mono * (1 + pan) * 0.5 * 1.4], axis=1)
    # a late echo off the hills
    d = int(0.21 * SR)
    st[d:] += st[:-d] * 0.35
    return st


def drum(strength, low=True):
    """A nagara-style hit: a pitched membrane falling in pitch plus a slap."""
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    f0 = (58 if low else 92) * (1 + 0.9 * np.exp(-t / 0.03))
    phase = 2 * np.pi * np.cumsum(f0) / SR
    body = np.sin(phase) * np.exp(-t / (0.32 if low else 0.18))
    slap = hp(rng.standard_normal(n), 1200) * np.exp(-t / 0.012) * 0.25
    mono = (body + slap) * strength
    return np.stack([mono, mono], axis=1)


out = np.zeros((NT, 2))

# 1 · the drone: D2, A2, D3 and a buzzing upper series, swelling to the big flash and easing after
def swell(t):
    s = 0.45 + 0.55 * np.clip((t - 2.0) / 9.7, 0, 1) ** 1.5
    s = np.where(t > 11.7, 1.0 - 0.35 * np.clip((t - 11.7) / 4.0, 0, 1), s)
    return s

drone = np.zeros(NT)
for f, a in [(73.42, 1.0), (110.0, 0.55), (146.83, 0.5), (220.0, 0.18), (293.66, 0.14), (440.0, 0.06), (587.3, 0.04)]:
    jitter = 1 + 0.0015 * np.sin(2 * np.pi * 0.13 * t_all + f)
    buzz = 1 + 0.35 * np.sin(2 * np.pi * (0.5 + f / 400) * t_all) ** 2
    drone += a * np.sin(2 * np.pi * f * jitter * t_all) * buzz
drone = drone / np.abs(drone).max() * 0.16 * swell(t_all % L)
# the drone is continuous, so its seam is a crossfade (sample N is the true continuation of sample N - 1), not a fold
F = int(2.0 * SR)
w = np.linspace(0, 1, F)
drone_loop = drone[:N].copy()
drone_loop[:F] = drone[:F] * w + drone[N : N + F] * (1 - w)

# 2 · the drum pulse: 26 beats in the loop (about 95 bpm), sparse, then every beat, a roll into 11.7 s, then easing
beat = L / 26
for k in range(26):
    at = k * beat
    if at < 4.6:
        if k % 4 == 0:
            place(out, drum(0.22), at)
    elif at < 9.2:
        place(out, drum(0.32 if k % 2 == 0 else 0.2, low=k % 2 == 0), at)
    elif at < 11.6:
        place(out, drum(0.38), at)
        place(out, drum(0.22, low=False), at + beat / 2)
    elif at < 14.6:
        place(out, drum(0.34 if k % 2 == 0 else 0.22, low=k % 2 == 0), at)
    else:
        if k % 2 == 0:
            place(out, drum(0.2), at)
# the roll into the big flash
for i in range(10):
    at = 10.6 + i * 0.1
    place(out, drum(0.12 + 0.03 * i, low=False), at)
place(out, drum(0.85), 11.66)  # the strike

# 3 · thunder on the flashes
for at, size in [(4.79, 0.45), (7.42, 0.55), (11.67, 1.0), (14.88, 0.6)]:
    place(out, thunder(size), at + 0.04, 0.55)

# 4 · the herd, distant, and one call
gallop = load("public/audio/ambience/cavalry-gallop.mp3")
g = gallop[: N]
fade = np.minimum(1, np.minimum(np.arange(len(g)) / (1.5 * SR), (len(g) - np.arange(len(g))) / (1.5 * SR)))[:, None]
place(out, g * fade, 0.6, 0.55)
place(out, load("public/audio/interactions/neigh.mp3"), 8.05, 0.22)
place(out, load("public/audio/interactions/snort.mp3"), 15.55, 0.25)

# fold the tail onto the start so the loop is seamless
loop = out[:N].copy()
loop[: NT - N] += out[N:]
loop[:, 0] += drone_loop * 0.95
loop[:, 1] += drone_loop * 1.0
# soft limiter
loop = np.tanh(loop * 1.6) / 1.6

os.makedirs("output", exist_ok=True)
wav = "output/storm-score.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", wav], input=loop.astype(np.float32).tobytes(), check=True)

if "--no-mux" in sys.argv:
    sys.exit(0)
for name in ["storm-herd", "storm-herd-mobile"]:
    src = f"public/video/{name}.mp4"
    tmp = f"output/{name}.mp4"
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-i", src, "-i", wav, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
        "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "128k" if name == "storm-herd" else "96k", "-ar", "48000",
        "-t", f"{L:.4f}", "-movflags", "+faststart", tmp,
    ], check=True)
    os.replace(tmp, src)
    print("muxed", src)
