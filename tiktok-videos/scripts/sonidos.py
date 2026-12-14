"""Genera la música y los efectos de los videos, sintetizados desde cero (sin derechos de autor).

Uso: python3 scripts/sonidos.py   (necesita numpy y ffmpeg)
Crea public/audio/musica-*.mp3 y public/audio/sfx-*.mp3
"""
import os, subprocess, numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
rng = np.random.default_rng(7)

def t(sec): return np.arange(int(sec * SR)) / SR
def env(n, a=0.005, d=0.2, s=0.0, r=0.05, sus=None):
    """Envolvente ADSR simple en muestras."""
    sus = sus if sus is not None else max(0, n / SR - a - d - r)
    A, D, S, R = int(a*SR), int(d*SR), int(sus*SR), int(r*SR)
    e = np.concatenate([np.linspace(0,1,max(A,1)), np.linspace(1,s,max(D,1)), np.full(S, s), np.linspace(s,0,max(R,1))])
    return np.pad(e, (0, max(0, n-len(e))))[:n]
def midi(m): return 440 * 2 ** ((m - 69) / 12)

def kick(dur=0.35, punch=1.0):
    x = t(dur); f = 45 + 110*np.exp(-x*28)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x*9) * punch
def snare(dur=0.25):
    x = t(dur); return (rng.standard_normal(len(x))*0.6 + np.sin(2*np.pi*190*x)*0.5) * np.exp(-x*18)
def clap(dur=0.2):
    x = t(dur); n = rng.standard_normal(len(x))
    e = np.exp(-x*25) + 0.6*np.exp(-np.maximum(0,x-0.012)*30)*(x>0.012)
    return n*e*0.5
def hat(dur=0.06, open_=False):
    x = t(0.25 if open_ else dur); n = rng.standard_normal(len(x))
    n = np.diff(n, prepend=0)  # brillo
    return n * np.exp(-x*(12 if open_ else 60)) * 0.25
def tone(freq, dur, kind="sine", a=0.005, d=0.3, s=0.4, r=0.1, vib=0):
    x = t(dur); ph = 2*np.pi*freq*x + (vib*np.sin(2*np.pi*5*x))
    if kind == "sine": w = np.sin(ph)
    elif kind == "tri": w = 2/np.pi*np.arcsin(np.sin(ph))
    elif kind == "square": w = np.sign(np.sin(ph))*0.5
    elif kind == "saw": w = 2*((freq*x) % 1) - 1
    elif kind == "keys": w = np.sin(ph) + 0.3*np.sin(2*ph) + 0.12*np.sin(3*ph)
    elif kind == "pluck": w = np.sin(ph)*np.exp(-x*6) + 0.4*np.sin(2*ph)*np.exp(-x*10)
    elif kind == "bell": w = np.sin(ph) + 0.5*np.sin(2.76*ph)*np.exp(-x*3) + 0.25*np.sin(5.4*ph)*np.exp(-x*6)
    return w * env(len(x), a, d, s, r)
def lowpass(x, k=8):
    return np.convolve(x, np.ones(k)/k, mode="same")

def place(buf, sig, at, gain=1.0, pan=0.0):
    i = int(at*SR); j = min(len(buf), i+len(sig))
    if i >= len(buf): return
    L, R = np.sqrt(0.5*(1-pan)), np.sqrt(0.5*(1+pan))
    buf[i:j, 0] += sig[:j-i]*gain*L; buf[i:j, 1] += sig[:j-i]*gain*R

def chord_notes(root, quality):
    iv = {"M": [0,4,7], "m": [0,3,7], "M7": [0,4,7,11], "m7": [0,3,7,10], "sus": [0,5,7]}[quality]
    return [root + i for i in iv]

def song(name, bpm, prog, style, secs=48):
    beat = 60/bpm; bar = beat*4
    buf = np.zeros((int(secs*SR), 2))
    nbars = int(secs/bar)
    for b in range(nbars):
        root, q = prog[b % len(prog)]
        t0 = b*bar
        notes = chord_notes(root, q)
        intro = b < 1
        # ---- batería
        for k in range(4):
            at = t0 + k*beat
            if style in ("pop", "electro") and not intro: place(buf, kick(), at, 0.9)
            if style == "lofi" and k in (0, 2) and not intro: place(buf, lowpass(kick(0.3, 0.8), 4), at + (0.02 if k == 2 else 0), 0.8)
            if style == "corporate" and k in (0, 2) and not intro: place(buf, kick(0.3, 0.7), at, 0.7)
            if style == "latin" and k in (0, 2): place(buf, kick(0.3, 0.8), at, 0.75)
            if style == "trap" and k == 0 and b % 2 == 0: place(buf, kick(0.5), at, 1.0)
            if style == "trap" and k == 2 and b % 2 == 1: place(buf, kick(0.5), at+beat*0.5, 0.9)
            if style == "chip" and not intro: place(buf, kick(0.2, 0.8), at, 0.7)
            # caja/palmas
            if k in (1, 3) and not intro:
                if style in ("pop", "electro", "chip"): place(buf, clap(), at, 0.55)
                if style == "lofi": place(buf, lowpass(snare(), 6), at, 0.35)
                if style == "corporate": place(buf, clap(), at, 0.3)
            if style == "trap" and k == 2 and not intro: place(buf, clap(), at, 0.6)
            # platillos
            if style in ("pop", "electro", "corporate") and not intro:
                place(buf, hat(open_=(style=="pop")), at+beat/2, 0.5, 0.3)
            if style == "lofi":
                for s8 in range(2): place(buf, hat(0.04), at+s8*beat/2 + (0.03 if s8 else 0), 0.25, -0.3)
            if style == "trap" and not intro:
                rolls = 4 if (b % 2 == 1 and k == 3) else 2
                for s8 in range(rolls): place(buf, hat(0.03), at+s8*beat/rolls, 0.35, 0.2)
            if style == "latin":  # güiro y congas
                for s8 in range(4):
                    g = rng.standard_normal(int(0.07*SR)) * np.abs(np.sin(np.linspace(0, 18*np.pi, int(0.07*SR)))) * 0.15
                    place(buf, g, at+s8*beat/4, 0.5 if s8 % 2 == 0 else 0.3, 0.4)
                if k in (1, 3): place(buf, tone(midi(64), 0.18, "sine", 0.002, 0.15, 0, 0.02), at+beat/2, 0.4, -0.4)
                if k == 3: place(buf, tone(midi(59), 0.18, "sine", 0.002, 0.15, 0, 0.02), at+beat*0.75, 0.35, -0.4)
            if style == "chip" and not intro: place(buf, hat(0.03), at+beat/2, 0.4)
        # ---- bajo
        bass_kind = {"trap": "sine", "chip": "square", "electro": "saw"}.get(style, "tri")
        if style == "ambient":
            pass
        elif style == "latin":
            for k, off in ((0, 0), (2, 7)):
                place(buf, lowpass(tone(midi(root-24+off), beat*0.9, "tri", 0.005, 0.2, 0.6, 0.05), 3), t0+k*beat, 0.5)
        elif style == "trap":
            place(buf, tone(midi(root-24), bar*0.9, "sine", 0.005, 0.6, 0.5, 0.2), t0, 0.55)
        else:
            for k in range(8 if style in ("pop", "electro", "chip") else 4):
                step = beat/2 if style in ("pop", "electro", "chip") else beat
                place(buf, lowpass(tone(midi(root-24 + (12 if (style=="electro" and k%2) else 0)), step*0.85, bass_kind, 0.005, 0.1, 0.6, 0.03), 5), t0+k*step, 0.35 if bass_kind != "tri" else 0.5)
        # ---- acordes / melodía
        if style == "ambient":
            for n in notes: place(buf, tone(midi(n), bar*1.1, "sine", 0.8, 0.5, 0.7, 0.8), t0, 0.12, rng.uniform(-0.5, 0.5))
            for k in range(4):
                if rng.random() < 0.6: place(buf, tone(midi(rng.choice(notes)+24), 1.5, "bell", 0.002, 1.2, 0, 0.3), t0+k*beat, 0.08, rng.uniform(-0.6, 0.6))
        elif style == "lofi":
            for n in notes + [notes[0]+14]: place(buf, lowpass(tone(midi(n), bar*0.95, "keys", 0.02, 0.6, 0.5, 0.3, vib=0.2), 6), t0+0.03*rng.random(), 0.1)
        elif style == "corporate":
            arp = notes + [notes[0]+12]
            for k in range(8): place(buf, tone(midi(arp[k % len(arp)]+12), beat*0.6, "pluck", 0.002, 0.4, 0, 0.1), t0+k*beat/2, 0.2, 0.3*np.sin(k))
            for n in notes: place(buf, tone(midi(n), bar, "sine", 0.3, 0.5, 0.5, 0.3), t0, 0.06)
        elif style == "latin":
            for k in (1, 2.5, 3):
                for n in notes: place(buf, tone(midi(n+12), beat*0.3, "pluck", 0.002, 0.2, 0, 0.05), t0+k*beat, 0.11, 0.3)
            if b % 2 == 1:
                for k, n in enumerate([notes[2]+12, notes[1]+12, notes[0]+12, notes[1]+12]):
                    place(buf, tone(midi(n+12), beat*0.45, "tri", 0.01, 0.2, 0.4, 0.1), t0+k*beat, 0.1, -0.3)
        elif style == "chip":
            mel = [notes[0], notes[1], notes[2], notes[1]+12, notes[2], notes[1], notes[0]+12, notes[2]]
            for k in range(8): place(buf, tone(midi(mel[k]+12), beat*0.4, "square", 0.002, 0.15, 0.3, 0.05), t0+k*beat/2, 0.07)
        elif style == "trap":
            for n in notes: place(buf, tone(midi(n+12), bar, "bell", 0.002, 1.5, 0.2, 0.5), t0, 0.06, rng.uniform(-0.5, 0.5))
            if b % 2 == 0:
                for k in range(4): place(buf, tone(midi(notes[(k*2) % 3]+24), beat*0.5, "bell", 0.002, 0.4, 0, 0.1), t0+k*beat*0.75, 0.05)
        elif style == "electro":
            for k in range(8):
                for n in notes: place(buf, lowpass(tone(midi(n+12), beat*0.35, "saw", 0.005, 0.15, 0.3, 0.05), 10), t0+k*beat/2, 0.035, 0.2*(-1)**k)
        else:  # pop
            for k in (0.5, 1.5, 2.5, 3.5):
                for n in notes: place(buf, tone(midi(n+12), beat*0.3, "pluck", 0.002, 0.25, 0, 0.05), t0+k*beat, 0.1, 0.25)
            if b % 4 >= 2:
                hook = [notes[2]+12, notes[1]+12, notes[0]+12, notes[2]+12]
                for k, n in enumerate(hook): place(buf, tone(midi(n+12), beat*0.5, "tri", 0.01, 0.2, 0.4, 0.1), t0+k*beat, 0.1, -0.2)
    if style == "lofi":  # ruido de vinil
        crackle = (rng.random(len(buf)) > 0.9993) * rng.standard_normal(len(buf)) * 0.3
        buf[:, 0] += crackle + rng.standard_normal(len(buf))*0.004; buf[:, 1] += crackle + rng.standard_normal(len(buf))*0.004
    # fundido de entrada/salida y normalizado
    fade = int(0.8*SR); buf[:fade] *= np.linspace(0, 1, fade)[:, None]; buf[-int(2*SR):] *= np.linspace(1, 0, int(2*SR))[:, None]
    buf = np.tanh(buf / (np.abs(buf).max() + 1e-9) * 1.4) * 0.85
    save(f"musica-{name}", buf)

def save(name, buf):
    if buf.ndim == 1: buf = np.stack([buf, buf], 1)
    pcm = (np.clip(buf, -1, 1) * 32767).astype("<i2").tobytes()
    path = os.path.join(OUT, name + ".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-b:a", "160k", path], input=pcm, check=True)
    print("ok", path)

# ---------- música (C=60)
song("pop", 118, [(60, "M"), (67, "M"), (69, "m"), (65, "M")], "pop")
song("lofi", 82, [(62, "m7"), (67, "M7"), (60, "M7"), (69, "m7")], "lofi")
song("corporativo", 100, [(65, "M"), (60, "M"), (62, "m"), (70, "M")], "corporate")
song("cumbia", 98, [(57, "m"), (64, "M"), (57, "m"), (62, "m")], "latin")
song("calma", 70, [(65, "M7"), (69, "m7"), (62, "m7"), (67, "sus")], "ambient")
song("trap", 140, [(57, "m"), (53, "M"), (60, "M"), (55, "M")], "trap")
song("jugueton", 128, [(60, "M"), (65, "M"), (67, "M"), (60, "M")], "chip")
song("energia", 112, [(57, "m"), (53, "M"), (60, "M"), (55, "M")], "electro")

# ---------- efectos
def sfx(name, sig): save(f"sfx-{name}", sig * 0.8 / (np.abs(sig).max() + 1e-9))
x = t(0.45); n = rng.standard_normal(len(x))
sw = np.convolve(n, np.ones(30)/30, "same") * np.sin(np.pi*x/0.45)**2
sfx("whoosh", sw)
x = t(0.12); sfx("pop", np.sin(2*np.pi*(300+900*np.exp(-x*40))*x) * np.exp(-x*30))
sfx("ding", tone(midi(88), 1.0, "bell", 0.002, 0.9, 0, 0.1) + tone(midi(95), 1.0, "bell", 0.002, 0.7, 0, 0.1)*0.5)
x = t(0.03); sfx("click", rng.standard_normal(len(x)) * np.exp(-x*200))
chime = np.zeros(int(0.9*SR))
for i, m in enumerate([72, 76, 79, 84]):
    s = tone(midi(m), 0.6, "bell", 0.002, 0.5, 0, 0.1); j = int(i*0.08*SR); chime[j:j+len(s)] += s[:len(chime)-j]
sfx("exito", chime)
cash = np.zeros(int(0.8*SR)); b1 = tone(midi(96), 0.6, "bell", 0.001, 0.5, 0, 0.1)
cash[:len(b1)] += b1; x = t(0.15); cash[int(0.05*SR):int(0.05*SR)+len(x)] += rng.standard_normal(len(x))*np.exp(-x*30)*0.4
sfx("caja", cash)
x = t(0.25); sfx("burbuja", np.sin(2*np.pi*(400+800*x/0.25)*x) * np.exp(-x*14))
x = t(0.5); sfx("error", (np.sign(np.sin(2*np.pi*140*x))*0.5) * env(len(x), 0.005, 0.1, 0.6, 0.1))
x = t(0.6); sfx("subida", np.sin(2*np.pi*np.cumsum(200+1400*(x/0.6)**2)/SR) * np.sin(np.pi*x/0.6))
x = t(0.35); sfx("golpe", kick(0.35, 1) + rng.standard_normal(len(x))*np.exp(-x*25)*0.3)
