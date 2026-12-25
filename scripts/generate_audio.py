#!/usr/bin/env python3
"""
Standalone Chinese narration, warm acoustic pad/chimes, and synchronized beat timing builder
for the full 6-chapter High School IUPAC Nomenclature lesson (Style B · Warm Clayden Ink Editorial).

Runs inside GitHub Actions (`remote-video-render` with `--build-audio`):
  - Synthesizes natural Chinese voiceover via `edge-tts` (SHA-1 cached in `build/tts_cache/`).
  - Trims ONLY leading/trailing silence (`areverse,silenceremove,...`) so internal pauses are 100% preserved.
  - Writes exact synchronized `beats.json` + `beats_data.js` (`window.__LESSON_TIMING__`).
  - Mixes voiceover + ducked warm Fmaj7/Cmaj7/Am7/G6 ambient pad + soft scene chimes -> `audio.wav` (-16 LUFS).
"""
import asyncio
import hashlib
import json
import math
import subprocess
import wave
from pathlib import Path

import numpy as np
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / "build" / "tts_cache"
BUILD_DIR = ROOT / "build"

VOICE = "zh-CN-YunxiNeural"
RATE = "+5%"
SR = 48000

LEAD_PAD = 0.55
BEAT_GAP = 0.42
SCENE_GAP = 0.72
TAIL_PAD = 1.25

LESSON_BEATS = [
    # --- CHAPTER 0: 序章 ---
    {
        "id": "S01_1",
        "scene": "S01",
        "chapter": 0,
        "subtitle": "已知有机物超 1600 万种，无法全靠俗称，必须依靠 IUPAC 系统命名法",
        "spoken": "自然界与实验室里已知的有机化合物超过一千六百万种。像醋酸、丙酮、阿司匹林这样的俗称虽然亲切，却不可能给每一个分子都起绰号。国际纯粹与应用化学联合会，也就是 IUPAC，建立了系统命名法，让名字与结构一一对应。",
    },
    {
        "id": "S01_2",
        "scene": "S01",
        "chapter": 0,
        "subtitle": "所有系统名称 = ① 取代基与位号（前缀）+ ② 主链碳骨架（母体）+ ③ 主官能团（后缀）",
        "spoken": "正如克莱登有机化学第二章指出的那样，任何系统名称本质上只有三块拼图：前缀交代取代基和位号，母体说明主链碳骨架的长度，后缀点明优先级最高的官能团。掌握这三块，就能拆解绝大多数高中有机分子。",
    },
    {
        "id": "S02_1",
        "scene": "S02",
        "chapter": 0,
        "subtitle": "Clayden 键线式三准则：120° 锯齿骨架、省略碳氢、保留杂原子与相连氢",
        "spoken": "在动手命名之前，先看懂克莱登最经典的键线式。第一，把碳链画成一百二十度锯齿形；第二，省去碳原子字母和碳上的氢，每个端点和折点都代表一个碳，按四价补足氢；第三，像羟基这样连在氧、氮上的氢必须明确写出。",
    },
    {
        "id": "S02_2",
        "scene": "S02",
        "chapter": 0,
        "subtitle": "高中必背十碳天干母体：甲乙丙丁戊己庚辛壬癸（11 碳起用中文数字）",
        "spoken": "决定母体名字的核心是十碳天干：一甲二乙三丙四丁五戊，六己七庚八辛九壬十癸。十一个碳及以上直接用中文数字，比如十一烷；如果碳链首尾相连成环，就在前面加上环字，比如环己烷。",
    },

    # --- CHAPTER 1: 烷烃四大铁律 ---
    {
        "id": "S03_1",
        "scene": "S03",
        "chapter": 1,
        "subtitle": "烷烃选主链第一关：找最长碳链；若两条 6 碳链打平怎么办？",
        "spoken": "正式进入烷烃系统命名。第一步永远是选主链，找连续碳数最长的碳链。看屏幕上的分子，顺着橙色路径可以数出六个碳，只挂着一个大异丙基支链；但请别急着下结论，横着数同样也是六个碳！",
    },
    {
        "id": "S03_2",
        "scene": "S03",
        "chapter": 1,
        "subtitle": "等长比支链：选支链最多的路径（2 个支链 > 1 个支链）→ 锁定己烷主链",
        "spoken": "当多条最长碳链打平时，遵循最多支链原则。蓝色主链同样是六个碳，却拥有甲基和乙基两个更简单的支链，胜过只有一个支链的橙色路径！因此主链锁定为己烷，二号位连甲基，三号位连乙基。",
    },
    {
        "id": "S04_1",
        "scene": "S04",
        "chapter": 1,
        "subtitle": "编碳号尺子 ①：位次和最小（2+2+4 = 8 < 2+4+4 = 10）→ 2,2,4-三甲基戊烷",
        "spoken": "第二步是编碳号，记住三把尺子：最近、最小、最简。看左侧汽油标号主角异辛烷，五碳主链上有三个甲基。从左端起编位号是二、二、四，之和为八；若从右端编则是二、四、四，之和为十。取较小的八，合并同类项写作二二四三甲基戊烷。",
    },
    {
        "id": "S04_2",
        "scene": "S04",
        "chapter": 1,
        "subtitle": "编碳号尺子 ②：位次完全打平时，简单基团占小号 → 3-甲基-4-乙基己烷",
        "spoken": "再看右侧分子，无论从左还是从右编，两个支链都落在三号和四号位，距离和位次和完全打平。这时掏出第三把尺子最简原则：把较小的三号位让给更简单的甲基，乙基占四号位，命名三甲基四乙基己烷。",
    },
    {
        "id": "S05_1",
        "scene": "S05",
        "chapter": 1,
        "subtitle": "中文规范书写：先简后繁（甲基在乙基前）、相同合并、逗号隔数、短横连字",
        "spoken": "第三步写名称，一定要牢记中文与英文的排序差别！中文命名遵循先简后繁，一碳的甲基必须排在二碳的乙基前面，动态重排后得到二甲基三乙基己烷。同时牢记：相同基团要合并，数字之间用逗号，数字与汉字之间用短横。",
    },

    # --- CHAPTER 2: 烯烃、炔烃与卤代烃 ---
    {
        "id": "S06_1",
        "scene": "S06",
        "chapter": 2,
        "subtitle": "烯烃高频陷阱：主链必须包含 C=C 双键，宁可链短绝不丢双键 → 2-乙基-1-丁烯",
        "spoken": "来到烯烃与炔烃，规则立刻升级。看左侧高考经典陷阱：顺着橙色拐弯能数出五个碳，但它漏掉了碳碳双键，直接淘汰！含双键的最长碳链只有四个碳，双键占一号位，二号位挂乙基，正确名称是二乙基一丁烯。",
    },
    {
        "id": "S06_2",
        "scene": "S06",
        "chapter": 2,
        "subtitle": "炔烃四碳共线（180°），重键编号高于烷基 → 4-甲基-2-戊炔；双双键写 1,3-丁二烯",
        "spoken": "再看右侧炔烃，三键两端四个碳呈一百八十度直线排列。编号必须靠近三键一端，让三键占较小的二号位，甲基排在四号位，叫四甲基二戊炔，切勿从右端编错。如果含有两个双键，如底部的一三丁二烯，要标全起始位号并写作二烯。",
    },
    {
        "id": "S07_1",
        "scene": "S07",
        "chapter": 2,
        "subtitle": "卤原子一律作前缀（氟/氯/溴/碘）；含重键时双键优先级高于卤素 → 3-氯-1-丙烯",
        "spoken": "卤代烃中，氟、氯、溴、碘永远作为前缀取代基，不改变母体后缀，比如左侧的二溴丁烷和一二二氯乙烷。但请盯紧右侧的不饱和卤代烃：当双键与氯原子共存时，碳碳双键优先级更高，必须从双键端起编，得到三氯一丙烯。",
    },

    # --- CHAPTER 3: 含氧官能团与优先级阶梯 ---
    {
        "id": "S08_1",
        "scene": "S08",
        "chapter": 3,
        "subtitle": "醇 (-OH) 与 酮 (>C=O)：主官能团占最小位号，位号写在母体名前",
        "spoken": "接下来是高中核心的含氧官能团家族。先看醇和酮：羟基与酮羰基都可以出现在碳链中间，因此主链必须包含它们，并让主官能团占最小位号。中文命名时把位号写在母体名前，得到四甲基二戊醇与二戊酮。",
    },
    {
        "id": "S08_2",
        "scene": "S08",
        "chapter": 3,
        "subtitle": "醛基 (-CHO) 位于端头且恒为 1 号碳，计入主链总碳数 → 3-甲基丁醛",
        "spoken": "再看右侧的醛类。醛基只能长在碳链端头，所以醛基里的碳原子永远固定为一号碳，命名时省略一字，但千万别忘了把它算进主链总碳数！这个分子含醛基共四个碳，三号位有甲基，叫三甲基丁醛。",
    },
    {
        "id": "S09_1",
        "scene": "S09",
        "chapter": 3,
        "subtitle": "羧酸 (-COOH)：羧基碳永远固定为 1 号碳并计入主链 → 2-甲基丙酸",
        "spoken": "羧酸和醛一样霸气：羧基永远占据端头一号碳，且必须计入主链长度。左侧分子连同羧基碳共有三个碳，母体是丙酸，二号位带一个甲基，命名为二甲基丙酸。",
    },
    {
        "id": "S09_2",
        "scene": "S09",
        "chapter": 3,
        "subtitle": "酯类一刀切：沿 C(=O)—O 酯键切开，带羰基侧定“某酸”，单键氧侧定“某酯” → 丙酸乙酯",
        "spoken": "最容易看反的是酯类，记住一刀切神技！沿着羰基碳与单键氧之间的酯键切开：带有碳氧双键的蓝色一侧共三个碳，来自丙酸；只连单键氧的绿色一侧有两个碳，来自乙醇。合起来就是丙酸乙酯，千万别看反写成乙酸丙酯！",
    },
    {
        "id": "S10_1",
        "scene": "S10",
        "chapter": 3,
        "subtitle": "多官能团优先顺序口诀：羧 > 酯 > 醛 > 酮 > 醇 > 烯炔 > 卤代",
        "spoken": "如果一个分子同时拥有好几种官能团，谁说了算？记住高中核心优先级阶梯：羧基大于酯基、大于醛基、大于酮羰基、大于羟基、大于碳碳重键和卤素。当羧基和羟基相遇，羧基绝对胜出成为主官能团。",
    },
    {
        "id": "S10_2",
        "scene": "S10",
        "chapter": 3,
        "subtitle": "羧基定后缀“酸”与 1 号碳，羟基降级写前缀“3-羟基” → 3-羟基丁酸",
        "spoken": "羧基既决定了后缀酸，又锁定了一号碳；而羟基则降级为前缀取代基，叫羟基。从羧基碳往左数，主链共四个碳是丁酸，羟基落在三号位，三块拼图一步合成三羟基丁酸。",
    },

    # --- CHAPTER 4: 取代苯 ---
    {
        "id": "S11_1",
        "scene": "S11",
        "chapter": 4,
        "subtitle": "二取代苯：1,2 / 1,3 / 1,4 分别对应 邻 (o-) / 间 (m-) / 对 (p-) 二甲苯",
        "spoken": "再看芳香族的取代苯。对于二取代苯，既可以沿苯环编号写成一二、一三、一四二甲苯，化学家们也极爱用习惯词头，分别称为邻二甲苯、间二甲苯和对二甲苯，形象又好记。",
    },
    {
        "id": "S11_2",
        "scene": "S11",
        "chapter": 4,
        "subtitle": "取代苯母体优先级：苯甲酸 > 苯酚 > 甲苯（高优母体碳恒作 1 号）",
        "spoken": "多取代或异取代苯要找准母体：优先级为苯甲酸大于苯酚大于甲苯。左下角著名的 TNT 炸药以甲苯为母体，甲基占一号碳，三个硝基在二四六位，叫二四六三硝基甲苯；中间以苯酚为母体，羟基作一号碳，叫对甲基苯酚。",
    },

    # --- CHAPTER 5: 高考易错实战 & 终章 ---
    {
        "id": "S12_1",
        "scene": "S12",
        "chapter": 5,
        "subtitle": "实战 ①：警惕“2-乙基丁烷”假象！拐弯追踪最长 5 碳链 → 3-甲基戊烷",
        "spoken": "纸上得来终觉浅，来做三道高考易错实战！第一题，停下来想三秒：它叫二乙基丁烷吗？时间到！记住，二号位绝对不可能出现乙基，把下面的乙基拐弯并入主链，其实是最长五碳链，正确答案是三甲基戊烷！",
    },
    {
        "id": "S12_2",
        "scene": "S12",
        "chapter": 5,
        "subtitle": "实战 ②：双键优先于支链编小号，从右端起编 → 4-甲基-2-戊烯",
        "spoken": "第二题同样思考三秒：这个烯烃应该从左端编还是从右端编？揭晓答案！千万别被左端靠近链头的甲基带偏，从右端编能让双键占更小的二号位，双键优先级高于烷基，因此正确名称是四甲基二戊烯。",
    },
    {
        "id": "S13_1",
        "scene": "S13",
        "chapter": 5,
        "subtitle": "压轴实战 ③：同时含羧基、羟基与甲基，先自己思考 3 秒再核对答案！",
        "spoken": "最后一道压轴综合题，把本课五大规则揉进同一个分子里：它同时带着羧基、羟基和一个甲基。给你三秒钟，在脑海里走一遍定主团、选主链、编碳号、排顺序！",
    },
    {
        "id": "S13_2",
        "scene": "S13",
        "chapter": 5,
        "subtitle": "五规合一揭晓：羧基定 1 号碳得丁酸，先简后繁（甲基在羟基前）→ 2-甲基-3-羟基丁酸",
        "spoken": "逐步核对：第一，羧基压过羟基作主官能团；第二，含羧基碳共四个碳，母体是丁酸；第三，从羧基碳起编，甲基在二号，羟基在三号；第四，按先简后繁，连碳的甲基比连氧的羟基更简单，列在最前，最终锁定二甲基三羟基丁酸！",
    },
    {
        "id": "S14_1",
        "scene": "S14",
        "chapter": 5,
        "subtitle": "四步通关：一找主团 · 二选主链 · 三编位次 · 四按规范拼名（先画结构再命名！）",
        "spoken": "最后送你一张一页通关速查卡：一找主官能团，二选最长主链，三编最小位次，四按规范拼名。记住克莱登的忠告：先画出清晰的键线结构，再按规则推导名称，理解结构永远比死记硬背更轻松。点赞收藏，我们下期有机化学再见！",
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
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(spoken, voice=VOICE, rate=RATE)
                await comm.save(str(mp3_path))
                if mp3_path.exists() and mp3_path.stat().st_size > 0:
                    break
            except Exception:
                if attempt == 2:
                    raise
                await asyncio.sleep(1.5 * (attempt + 1))

    # Trim ONLY leading and trailing silence via areverse (never cuts internal speech pauses!)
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
        return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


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
    """Gentle warm acoustic chord bed (Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7) cycling cleanly."""
    n = int(math.ceil(duration * SR))
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [146.83, 174.61, 220.00, 261.63],  # Dm7
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
    ]
    bar = 9.0
    bed = np.zeros(n, dtype=np.float32)
    num_bars = int(math.ceil(duration / bar))
    for bi in range(num_bars):
        freqs = chords[bi % len(chords)]
        t0 = bi * bar
        t1 = min(duration, (bi + 1) * bar)
        s0 = int(t0 * SR)
        s1 = min(n, int((t1 + 0.65) * SR))
        if s1 <= s0:
            continue
        seg_t = (np.arange(s1 - s0, dtype=np.float32) / SR)
        seg_dur = t1 - t0
        env = np.clip(seg_t / 0.95, 0.0, 1.0) * np.clip((seg_dur + 0.5 - seg_t) / 1.1, 0.0, 1.0)
        chord_sig = np.zeros(s1 - s0, dtype=np.float32)
        for f in freqs:
            chord_sig += 0.22 * np.sin(2.0 * np.pi * f * seg_t)
            chord_sig += 0.05 * np.sin(2.0 * np.pi * (2.0 * f) * seg_t)
        bed[s0:s1] += chord_sig * env

    fade_in = min(n, int(1.0 * SR))
    fade_out = min(n, int(1.8 * SR))
    bed[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)
    bed[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)
    return bed * 0.085


def add_soft_chime(buf: np.ndarray, time_sec: float, freq: float = 523.25, gain: float = 0.068):
    s0 = int(time_sec * SR)
    dur = 0.55
    n = int(dur * SR)
    s1 = min(buf.size, s0 + n)
    if s1 <= s0:
        return
    tt = np.arange(s1 - s0, dtype=np.float32) / SR
    env = np.exp(-tt * 7.8) * np.clip(tt / 0.008, 0.0, 1.0)
    sig = (0.72 * np.sin(2.0 * np.pi * freq * tt) + 0.28 * np.sin(2.0 * np.pi * (freq * 2.0) * tt)) * env * gain
    buf[s0:s1] += sig


async def main():
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    BUILD_DIR.mkdir(parents=True, exist_ok=True)

    clips = []
    for item in LESSON_BEATS:
        wav_path = BUILD_DIR / f"clip_{item['id']}.wav"
        await synth_clip(item["spoken"], wav_path)
        dur = probe_duration(wav_path)
        clips.append((item, wav_path, dur))
        print(f"  [tts] {item['id']}: {dur:.2f}s")

    cursor = 0.0
    beats_out = []
    placements = []
    scene_starts = []
    prev_scene = None

    for idx, (item, wav_path, dur) in enumerate(clips):
        if prev_scene is None:
            beat_start = 0.0
            speech_start = LEAD_PAD
            scene_starts.append((0.0, item["chapter"]))
        elif item["scene"] != prev_scene:
            beat_start = cursor
            speech_start = beat_start + 0.34
            scene_starts.append((beat_start, item["chapter"]))
        else:
            beat_start = cursor
            speech_start = beat_start + 0.16

        next_diff_scene = (idx + 1 < len(clips)) and (clips[idx + 1][0]["scene"] != item["scene"])
        gap = TAIL_PAD if idx == len(clips) - 1 else (SCENE_GAP if next_diff_scene else BEAT_GAP)
        beat_end = round(speech_start + dur + gap, 3)

        beats_out.append({
            "id": item["id"],
            "scene": item["scene"],
            "chapter": item["chapter"],
            "start": round(beat_start, 3),
            "speech_start": round(speech_start, 3),
            "speech_end": round(speech_start + dur, 3),
            "end": beat_end,
            "subtitle": item["subtitle"],
            "spoken": item["spoken"],
        })
        placements.append((speech_start, wav_path))
        cursor = beat_end
        prev_scene = item["scene"]

    total_duration = round(cursor, 3)
    total_samples = int(math.ceil(total_duration * SR))
    voice = np.zeros(total_samples, dtype=np.float32)
    speech_mask = np.zeros(total_samples, dtype=np.float32)

    for s_time, wav_path in placements:
        seg = read_wav_mono(wav_path)
        peak = float(np.max(np.abs(seg)) + 1e-6)
        seg = seg * (0.72 / peak)
        s0 = int(s_time * SR)
        s1 = min(total_samples, s0 + seg.size)
        if s1 > s0:
            voice[s0:s1] += seg[: s1 - s0]
            speech_mask[s0:s1] = 1.0

    # Sidechain ducking
    win = int(0.18 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    smooth_mask = np.convolve(speech_mask, kernel, mode="same")
    duck = 1.0 - 0.65 * np.clip(smooth_mask, 0.0, 1.0)

    pad = synth_warm_pad(total_duration) * duck
    chimes = np.zeros(total_samples, dtype=np.float32)
    chime_scale = [523.25, 587.33, 659.25, 587.33, 659.25, 783.99]
    for idx, (st, ch) in enumerate(scene_starts):
        add_soft_chime(chimes, st + 0.05, freq=chime_scale[ch % len(chime_scale)], gain=0.062)

    mix_l = voice + pad * 0.96 + chimes * 0.92
    mix_r = voice + pad * 1.04 + chimes * 1.08

    raw_wav = BUILD_DIR / "audio_raw.wav"
    final_wav = ROOT / "audio.wav"
    write_wav_stereo(raw_wav, mix_l, mix_r)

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
        f"window.__LESSON_TIMING__ = {json.dumps(meta, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"[audio] generated {final_wav} ({total_duration:.2f}s, {len(beats_out)} beats)")


if __name__ == "__main__":
    asyncio.run(main())
