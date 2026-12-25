#!/usr/bin/env python3
"""
Standalone Chinese narration, subtle ambient pad/chimes, and synchronized beat timing builder
for the Clayden-style High School IUPAC Nomenclature sample reel.

Designed to run inside GitHub Actions (`remote-video-render` with `--build-audio`):
  - Synthesizes natural Chinese voiceover via `edge-tts` (cached in `build/tts_cache/`).
  - Measures exact spoken durations via `ffprobe` and writes synchronized `beats.json` + `beats_data.js`.
  - Mixes voiceover + gentle warm ambient pad + soft style-transition chimes directly into `audio.wav`.
"""
import asyncio
import hashlib
import json
import math
import os
import subprocess
import wave
from pathlib import Path

import numpy as np
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / "build" / "tts_cache"
BUILD_DIR = ROOT / "build"

VOICE = "zh-CN-YunxiNeural"
RATE = "+3%"
SR = 48000

LEAD_PAD = 0.45
BEAT_GAP = 0.38
STYLE_GAP = 0.65
TAIL_PAD = 0.95

SAMPLE_BEATS = [
    {
        "id": "A1",
        "style": 0,
        "subtitle": "方案 A · 经典牛津教科书风：朱红键线勾勒主链，黑字突出主官能团",
        "spoken": "方案A，经典牛津教科书风。纯白纸面搭配克莱登标志性的朱红碳骨架，黑字突出羟基官能团，先锁定五碳主链。",
    },
    {
        "id": "A2",
        "style": 0,
        "subtitle": "正误编号对照：主官能团羟基位号最小 → 4-甲基-2-戊醇",
        "spoken": "右侧用教材同款橄榄金展示错误编号。羟基位号必须最小，从左端起编，得到四甲基二戊醇。",
    },
    {
        "id": "B1",
        "style": 1,
        "subtitle": "方案 B · 暖纸手绘墨韵风：等长六碳主链，选支链最多的路径",
        "spoken": "方案B，暖纸手绘墨韵风。柔和米白纸感搭配动态路径追踪：两条六碳主链等长时，必须选择支链更多的那一条。",
    },
    {
        "id": "B2",
        "style": 1,
        "subtitle": "取代基“先简后繁”动态排序 → 2-甲基-3-乙基己烷",
        "spoken": "标出二号甲基与三号乙基后，按中文命名先简后繁原则动态排序，拼出二甲基三乙基己烷。",
    },
    {
        "id": "C1",
        "style": 2,
        "subtitle": "方案 C · 现代动态图谱工作台：右侧官能团优先级阶梯实时联动",
        "spoken": "方案C，现代动态图谱工作台。左侧展示分子，右侧联动官能团优先级阶梯：羧基压过羟基成为主官能团。",
    },
    {
        "id": "C2",
        "style": 2,
        "subtitle": "羧基碳固定为 1 号碳，三要素模块拼接 → 3-羟基丁酸",
        "spoken": "羧基碳固定为一号碳，羟基降为前缀取代基，底部模块一步拼接出三羟基丁酸。你更喜欢哪一种风格？",
    },
]


def run_cmd(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


async def synth_clip(spoken: str, out_wav: Path):
    key = hashlib.sha1(f"{VOICE}|{RATE}|{spoken}".encode("utf-8")).hexdigest()[:16]
    mp3_path = CACHE_DIR / f"{key}.mp3"
    if not mp3_path.exists() or mp3_path.stat().st_size == 0:
        comm = edge_tts.Communicate(spoken, voice=VOICE, rate=RATE)
        await comm.save(str(mp3_path))
    # Convert to clean 48kHz mono PCM wav with gentle speech EQ (trim ONLY leading/trailing silence, never internal pauses!)
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(mp3_path),
        "-af", "highpass=f=85,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",
        "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le",
        str(out_wav),
    ])


def read_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        raw = wf.readframes(wf.getnframes())
        data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    return data


def write_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray):
    interleaved = np.empty(left.size * 2, dtype=np.float32)
    interleaved[0::2] = np.clip(left, -0.98, 0.98)
    interleaved[1::2] = np.clip(right, -0.98, 0.98)
    pcm = (interleaved * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def synth_warm_pad(duration: float) -> np.ndarray:
    """Gentle warm acoustic chord bed (Fmaj7 -> Cmaj7 -> Am7 -> G6) softly low-passed."""
    n = int(math.ceil(duration * SR))
    t = np.arange(n, dtype=np.float32) / SR
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [110.00, 164.81, 196.00, 261.63],  # Am7
        [146.83, 196.00, 246.94, 293.66],  # G6
    ]
    bar = max(4.0, duration / len(chords))
    bed = np.zeros(n, dtype=np.float32)
    for ci, freqs in enumerate(chords):
        t0 = ci * bar
        t1 = min(duration, (ci + 1) * bar)
        s0 = int(t0 * SR)
        s1 = min(n, int((t1 + 0.6) * SR))
        if s1 <= s0:
            continue
        seg_t = t[s0:s1] - t0
        env = np.clip(seg_t / 0.85, 0.0, 1.0) * np.clip(((t1 - t0) + 0.45 - seg_t) / 0.95, 0.0, 1.0)
        chord_sig = np.zeros(s1 - s0, dtype=np.float32)
        for f in freqs:
            chord_sig += 0.22 * np.sin(2.0 * np.pi * f * seg_t)
            chord_sig += 0.06 * np.sin(2.0 * np.pi * (2.0 * f) * seg_t)
        bed[s0:s1] += chord_sig * env
    # Fade in / out
    fade_in = min(n, int(0.8 * SR))
    fade_out = min(n, int(1.2 * SR))
    bed[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)
    bed[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)
    return bed * 0.09


def add_soft_chime(buf: np.ndarray, time_sec: float, freq: float = 523.25, gain: float = 0.08):
    s0 = int(time_sec * SR)
    dur = 0.55
    n = int(dur * SR)
    s1 = min(buf.size, s0 + n)
    if s1 <= s0:
        return
    tt = np.arange(s1 - s0, dtype=np.float32) / SR
    env = np.exp(-tt * 7.5) * np.clip(tt / 0.008, 0.0, 1.0)
    sig = (0.72 * np.sin(2.0 * np.pi * freq * tt) + 0.28 * np.sin(2.0 * np.pi * (freq * 2.0) * tt)) * env * gain
    buf[s0:s1] += sig


async def main():
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    BUILD_DIR.mkdir(parents=True, exist_ok=True)

    clips = []
    for item in SAMPLE_BEATS:
        wav_path = BUILD_DIR / f"clip_{item['id']}.wav"
        await synth_clip(item["spoken"], wav_path)
        dur = probe_duration(wav_path)
        clips.append((item, wav_path, dur))

    # Build deterministic beat timeline
    cursor = 0.0
    beats_out = []
    placements = []
    style_starts = []
    prev_style = None

    for idx, (item, wav_path, dur) in enumerate(clips):
        if prev_style is None:
            beat_start = 0.0
            speech_start = LEAD_PAD
            style_starts.append(0.0)
        elif item["style"] != prev_style:
            beat_start = cursor
            speech_start = beat_start + 0.35
            style_starts.append(beat_start)
        else:
            beat_start = cursor
            speech_start = beat_start + 0.16

        next_diff_style = (idx + 1 < len(clips)) and (clips[idx + 1][0]["style"] != item["style"])
        gap = TAIL_PAD if idx == len(clips) - 1 else (STYLE_GAP if next_diff_style else BEAT_GAP)
        beat_end = round(speech_start + dur + gap, 3)

        beats_out.append({
            "id": item["id"],
            "style": item["style"],
            "start": round(beat_start, 3),
            "speech_start": round(speech_start, 3),
            "speech_end": round(speech_start + dur, 3),
            "end": beat_end,
            "subtitle": item["subtitle"],
            "spoken": item["spoken"],
        })
        placements.append((speech_start, wav_path))
        cursor = beat_end
        prev_style = item["style"]

    total_duration = round(cursor, 3)

    # Assemble voice + ducked warm pad + gentle transition chimes
    total_samples = int(math.ceil(total_duration * SR))
    voice = np.zeros(total_samples, dtype=np.float32)
    speech_mask = np.zeros(total_samples, dtype=np.float32)

    for s_time, wav_path in placements:
        seg = read_wav_mono(wav_path)
        # Normalize each spoken clip cleanly
        peak = float(np.max(np.abs(seg)) + 1e-6)
        seg = seg * (0.72 / peak)
        s0 = int(s_time * SR)
        s1 = min(total_samples, s0 + seg.size)
        if s1 > s0:
            voice[s0:s1] += seg[: s1 - s0]
            speech_mask[s0:s1] = 1.0

    # Smooth sidechain ducking envelope for BGM
    win = int(0.18 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    smooth_mask = np.convolve(speech_mask, kernel, mode="same")
    duck = 1.0 - 0.62 * np.clip(smooth_mask, 0.0, 1.0)

    pad = synth_warm_pad(total_duration) * duck
    chimes = np.zeros(total_samples, dtype=np.float32)
    chime_freqs = [523.25, 587.33, 659.25]  # C5, D5, E5
    for idx, st in enumerate(style_starts):
        add_soft_chime(chimes, st + 0.05, freq=chime_freqs[idx % len(chime_freqs)], gain=0.075)

    mix_l = voice + pad * 0.96 + chimes * 0.92
    mix_r = voice + pad * 1.04 + chimes * 1.08

    raw_wav = BUILD_DIR / "audio_raw.wav"
    final_wav = ROOT / "audio.wav"
    write_wav_stereo(raw_wav, mix_l, mix_r)

    # Broadcast loudness normalize (-16 LUFS, peak <= -1.5 dB)
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(raw_wav),
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=9",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
        str(final_wav),
    ])

    meta = {
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "duration": total_duration,
        "beats": beats_out,
    }
    (ROOT / "beats.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (ROOT / "beats_data.js").write_text(
        f"window.__SAMPLE_TIMING__ = {json.dumps(meta, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"[audio] generated {final_wav} ({total_duration:.2f}s, {len(beats_out)} beats)")


if __name__ == "__main__":
    asyncio.run(main())
