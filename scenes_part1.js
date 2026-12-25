/**
 * scenes_part1.js — Scenes S01–S07 (Chapters 0, 1, 2) in Style B (Warm Clayden Ink Editorial)
 *   S01: Why IUPAC? + 3-Part Name Anatomy
 *   S02: Clayden Skeletal Formula Rules + C1–C10 Parent Chain Table
 *   S03: Alkane Parent Chain Selection (Longest + Most Branches: 2-甲基-3-乙基己烷)
 *   S04: Alkane Numbering Rules (Lowest Sum 2,2,4-三甲基戊烷 + Simplest Tie-break 3-甲基-4-乙基己烷)
 *   S05: Writing the Name (Kinetic 先简后繁 Sort + Punctuation Formatting)
 *   S06: Alkenes & Alkynes (2-乙基-1-丁烯 trap, linear 4-甲基-2-戊炔, 1,3-丁二烯)
 *   S07: Haloalkanes (2-溴丁烷, 1,2-二氯乙烷, and 3-氯-1-丙烯 priority)
 */
(function (global) {
  "use strict";
  const C = global.ClaydenChem;
  const P = C.PALETTE;
  const F = C.FONTS;

  const SCENES = (global.IUPAC_SCENES = global.IUPAC_SCENES || {});

  // ---------------------------------------------------------------------------
  // S01: 为什么需要 IUPAC 系统命名？（序章）
  // ---------------------------------------------------------------------------
  SCENES.S01 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 0 · 序章", "从俗称到唯一暗号：为什么需要 IUPAC 命名？", 0, C.invLerp(0, 0.16, p1));

    // Top Hero Card
    C.drawWarmCard(ctx, 72, 156, 1776, 410, { progress: C.invLerp(0.02, 0.20, p1) });

    // Left editorial hero block
    const leftE = C.easeOutCubic(C.invLerp(0.06, 0.28, p1));
    ctx.save();
    ctx.globalAlpha = leftE;
    ctx.fillStyle = P.crimson;
    ctx.fillRect(112, 198, 6, 128);
    ctx.fillStyle = P.inkTitle;
    ctx.font = `700 44px ${F.serif}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("高中有机化学", 136, 228);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 46px ${F.serif}`;
    ctx.fillText("IUPAC 系统命名法", 136, 290);

    ctx.fillStyle = P.inkSub;
    ctx.font = `500 20px ${F.sans}`;
    ctx.fillText("以 Clayden 键线视觉拆解中国高中核心有机命名", 112, 366);

    C.fillRoundRect(ctx, 112, 404, 488, 122, 12, P.oxfordBlueTint, P.oxfordBlueBorder, 1.4);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 32px ${F.atom}`;
    ctx.fillText("16,000,000+", 138, 444);
    ctx.font = `600 20px ${F.sans}`;
    ctx.fillText("种已知有机化合物", 346, 445);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 18px ${F.sans}`;
    ctx.fillText("俗称无法穷举，必须有一套“见名知结构”的国际规则", 138, 492);
    ctx.restore();

    // Right 3 Clayden molecule cards: 醋酸 / 丙酮 / 阿司匹林
    const cards = [
      { x: 644, title: "俗称：醋酸", sub: "系统名：乙酸", tag: "简单常见" },
      { x: 1038, title: "俗称：丙酮", sub: "系统名：2-丙酮", tag: "日常溶剂" },
      { x: 1432, title: "俗称：阿司匹林", sub: "系统名：2-乙酰氧基苯甲酸", tag: "复杂药物" },
    ];
    cards.forEach((cd, idx) => {
      const cp = C.easeOutCubic(C.invLerp(0.16 + idx * 0.14, 0.42 + idx * 0.14, p1));
      if (cp <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = cp;
      ctx.translate(0, (1 - cp) * 14);
      C.fillRoundRect(ctx, cd.x, 194, 372, 336, 12, "#FAF6ED", "#E0D4BC", 1.4);

      // Top mini tag
      C.fillRoundRect(ctx, cd.x + 20, 212, 112, 30, 15, "#F2E6D0", "#D9C39C", 1);
      ctx.fillStyle = "#7D4D12";
      ctx.font = `700 15px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cd.tag, cd.x + 76, 228);

      const drawP = C.invLerp(0.24 + idx * 0.14, 0.62 + idx * 0.14, p1);
      if (idx === 0) {
        // 醋酸: Me-C(=O)-OH
        const c = { x: cd.x + 186, y: 346 };
        const L = 74;
        const dx = L * 0.866, dy = L * 0.5;
        const me = { x: c.x - dx, y: c.y + dy };
        const oTop = { x: c.x, y: c.y - L };
        const oh = { x: c.x + dx, y: c.y + dy };
        C.drawBond(ctx, me, c, { color: P.crimson, width: 3.8, progress: drawP });
        C.drawBond(ctx, c, oTop, { order: 2, color: P.ink, width: 3.6, doubleGap: 9, trimEnd: 20, progress: drawP });
        C.drawBond(ctx, c, oh, { color: P.ink, width: 3.8, trimEnd: 20, progress: drawP });
        C.drawAtomLabel(ctx, "O", oTop.x, oTop.y - 2, { size: 28, color: P.ink, alpha: drawP });
        C.drawAtomLabel(ctx, "OH", oh.x, oh.y + 2, { size: 28, color: P.ink, anchor: "first-char", alpha: drawP });
      } else if (idx === 1) {
        // 丙酮: Me-C(=O)-Me
        const c = { x: cd.x + 186, y: 346 };
        const L = 74;
        const dx = L * 0.866, dy = L * 0.5;
        const m1 = { x: c.x - dx, y: c.y + dy };
        const m2 = { x: c.x + dx, y: c.y + dy };
        const oTop = { x: c.x, y: c.y - L };
        C.drawBond(ctx, m1, c, { color: P.crimson, width: 3.8, progress: drawP });
        C.drawBond(ctx, c, m2, { color: P.crimson, width: 3.8, progress: drawP });
        C.drawBond(ctx, c, oTop, { order: 2, color: P.ink, width: 3.6, doubleGap: 9, trimEnd: 20, progress: drawP });
        C.drawAtomLabel(ctx, "O", oTop.x, oTop.y - 2, { size: 28, color: P.ink, alpha: drawP });
      } else {
        // 阿司匹林: benzene + C1(-CO2H) + C2(-O-C(=O)Me)
        const cx = cd.x + 146, cy = 340, R = 50;
        const v = C.drawBenzeneRing(ctx, cx, cy, R, { color: P.crimson, width: 3.2, progress: drawP });
        // v[1] = top-right -> CO2H
        const cAcid = { x: v[1].x + 42, y: v[1].y - 24 };
        C.drawBond(ctx, v[1], cAcid, { color: P.crimson, width: 3.2, trimEnd: 20, progress: drawP });
        C.drawAtomLabel(ctx, "CO2H", cAcid.x + 2, cAcid.y - 2, { size: 22, color: P.ink, anchor: "first-char", alpha: drawP });
        // v[2] = bot-right -> O - C(=O) - Me
        const oEst = { x: v[2].x + 42, y: v[2].y + 24 };
        const cAc = { x: oEst.x + 44, y: oEst.y - 22 };
        const oAc = { x: cAc.x, y: cAc.y - 42 };
        const mAc = { x: cAc.x + 42, y: cAc.y + 22 };
        C.drawBond(ctx, v[2], oEst, { color: P.ink, width: 3.2, trimEnd: 16, progress: drawP });
        C.drawBond(ctx, oEst, cAc, { color: P.ink, width: 3.2, trimStart: 16, progress: drawP });
        C.drawBond(ctx, cAc, oAc, { order: 2, color: P.ink, width: 3.0, doubleGap: 7, trimEnd: 15, progress: drawP });
        C.drawBond(ctx, cAc, mAc, { color: P.crimson, width: 3.2, progress: drawP });
        C.drawAtomLabel(ctx, "O", oEst.x, oEst.y + 1, { size: 22, color: P.ink, alpha: drawP });
        C.drawAtomLabel(ctx, "O", oAc.x, oAc.y - 2, { size: 22, color: P.ink, alpha: drawP });
      }

      ctx.fillStyle = P.crimson;
      ctx.font = `700 24px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText(cd.title, cd.x + 186, 456);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText(cd.sub, cd.x + 186, 492);
      ctx.restore();
    });

    // Bottom: Clayden 3-Part Anatomy of Every IUPAC Name (Beat S01_2)
    const botE = C.easeOutCubic(C.invLerp(0.02, 0.25, p2));
    if (botE > 0.01) {
      C.drawWarmCard(ctx, 72, 594, 1776, 330, { progress: botE });
      ctx.save();
      ctx.globalAlpha = botE;
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 26px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("所有 IUPAC 系统名称都由同样的三块拼图组成（Clayden Ch.2）", 112, 636);

      const blocks = [
        { x: 112, w: 416, title: "① 前缀 · 取代基与位号", desc: "标明支链 / 次要官能团的名称、个数与位置", ex: "例：4-甲基- / 3-羟基-", col: P.sage, bg: P.sageLight, bd: P.sageBorder },
        { x: 576, w: 416, title: "② 母体 · 主链碳骨架", desc: "最长碳链（含主官能团/重键）的碳原子总数", ex: "例：甲、乙、丙、丁、戊、己……", col: P.oxfordBlue, bg: P.oxfordBlueTint, bd: P.oxfordBlueBorder },
        { x: 1040, w: 416, title: "③ 后缀 · 主官能团类别", desc: "优先级最高的官能团，决定化合物所属家族", ex: "例：烷 / 烯 / 炔 / 醇 / 醛 / 酮 / 酸", col: P.crimson, bg: "#FDECEC", bd: "#EBB4B4" },
      ];
      blocks.forEach((b, idx) => {
        const bp = C.easeOutBack(C.invLerp(0.10 + idx * 0.15, 0.34 + idx * 0.15, p2));
        ctx.save();
        ctx.globalAlpha = C.clamp01(bp);
        C.fillRoundRect(ctx, b.x, 672, b.w, 152, 12, b.bg, b.bd, 1.8);
        ctx.fillStyle = b.col;
        ctx.font = `700 24px ${F.sans}`;
        ctx.textAlign = "left";
        ctx.fillText(b.title, b.x + 24, 706);
        ctx.fillStyle = P.ink;
        ctx.font = `500 18px ${F.sans}`;
        ctx.fillText(b.desc, b.x + 24, 748);
        ctx.fillStyle = b.col;
        ctx.font = `700 19px ${F.sans}`;
        ctx.fillText(b.ex, b.x + 24, 792);
        ctx.restore();

        if (idx < 2) {
          ctx.fillStyle = P.inkMuted;
          ctx.font = `700 32px ${F.sans}`;
          ctx.textAlign = "center";
          ctx.fillText("+", b.x + b.w + 24, 748);
        }
      });

      // Right result pill
      const rp = C.easeOutCubic(C.invLerp(0.58, 0.84, p2));
      ctx.save();
      ctx.globalAlpha = rp;
      ctx.fillStyle = P.crimson;
      ctx.font = `700 34px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("=", 1484, 748);
      C.fillRoundRect(ctx, 1514, 672, 294, 152, 14, "#FDF2F2", P.crimson, 2.2);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 28px ${F.sans}`;
      ctx.fillText("唯一系统名称", 1661, 718);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText("结构 ⇄ 名称", 1661, 760);
      ctx.fillText("双向一一对应", 1661, 792);
      ctx.restore();

      // Bottom preview formula line
      const exP = C.easeOutCubic(C.invLerp(0.68, 0.92, p2));
      ctx.save();
      ctx.globalAlpha = exP;
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 21px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.fillText("示范拼装：", 112, 874);
      ctx.fillStyle = P.sage;
      ctx.font = `700 26px ${F.sans}`;
      ctx.fillText("4-甲基", 224, 874);
      ctx.fillStyle = P.inkMuted;
      ctx.fillText("  +  ", 316, 874);
      ctx.fillStyle = P.oxfordBlue;
      ctx.fillText("2-戊 (5碳主链)", 368, 874);
      ctx.fillStyle = P.inkMuted;
      ctx.fillText("  +  ", 554, 874);
      ctx.fillStyle = P.crimson;
      ctx.fillText("醇 (-OH)", 606, 874);
      ctx.fillStyle = P.inkMuted;
      ctx.fillText("  →  ", 726, 874);
      ctx.fillStyle = P.crimsonDark;
      ctx.font = `700 30px ${F.sans}`;
      ctx.fillText("4-甲基-2-戊醇", 792, 874);
      ctx.restore();
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S02: 读懂 Clayden 键线式与十碳天干母体表
  // ---------------------------------------------------------------------------
  SCENES.S02 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 0 · 视觉语言与母体", "读懂 Clayden 键线式，熟记十碳天干母体", 0, C.invLerp(0, 0.16, p1));

    // Left Card: Skeletal Morph + 3 Rules
    C.drawWarmCard(ctx, 72, 156, 1054, 768, { progress: C.invLerp(0.02, 0.20, p1) });

    ctx.save();
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 24px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("结构简式  →  Clayden 键线式（以 2-丁醇为例）", 108, 198);

    // Top explicit condensed formula box
    const expP = C.easeOutCubic(C.invLerp(0.08, 0.28, p1));
    ctx.globalAlpha = expP;
    C.fillRoundRect(ctx, 108, 228, 982, 86, 12, "#FAF6EC", "#DFD3BC", 1.3);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("传统结构简式：", 136, 271);
    ctx.fillStyle = P.ink;
    ctx.font = `700 32px ${F.atom}`;
    ctx.fillText("CH₃ — CH(OH) — CH₂ — CH₃", 312, 271);

    // Downward morph arrow
    const arrP = C.easeOutCubic(C.invLerp(0.24, 0.42, p1));
    ctx.globalAlpha = arrP;
    ctx.fillStyle = P.crimson;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("↓   省略碳字母 C 与碳上 H，突出官能团 -OH   ↓", 599, 340);
    ctx.restore();

    // Skeletal 2-butanol (4 carbons: C1 down, C2 up + OH up, C3 down, C4 up)
    const L = 104;
    const { pts } = C.buildZigzag(4, 452, 514, L, true);
    const ohPt = { x: pts[1].x, y: pts[1].y - L };

    for (let i = 0; i < 3; i++) {
      const bp = C.easeOutCubic(C.invLerp(0.32 + i * 0.08, 0.50 + i * 0.08, p1));
      C.drawBond(ctx, pts[i], pts[i + 1], { color: P.crimson, width: 4.6, progress: bp });
    }
    C.drawBond(ctx, pts[1], ohPt, { color: P.ink, width: 4.6, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.42, 0.60, p1)) });
    C.drawAtomLabel(ctx, "OH", ohPt.x, ohPt.y - 2, { size: 36, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.48, 0.66, p1)) });

    // Authentic Clayden p. 19 Leader Annotations
    C.drawLeaderCallout(
      ctx,
      { x: pts[0].x - 10, y: pts[0].y + 8 },
      { x: pts[0].x - 72, y: pts[0].y + 42 },
      { x: pts[0].x - 90, y: pts[0].y + 42 },
      ["端点代表一个碳", "连 1 键 → 隐含 3 个 H (-CH₃)"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 18, progress: C.invLerp(0.55, 0.80, p1) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: ohPt.x + 56, y: ohPt.y + 2 },
      { x: ohPt.x + 124, y: ohPt.y + 18 },
      { x: ohPt.x + 144, y: ohPt.y + 18 },
      ["杂原子 (O/N) 上的 H", "必须明确写出！"],
      { align: "left", color: P.oxfordBlue, lineColor: P.oxfordBlue, fontSize: 18, progress: C.invLerp(0.62, 0.86, p1) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: pts[2].x + 10, y: pts[2].y + 10 },
      { x: pts[2].x + 70, y: pts[2].y + 42 },
      { x: pts[2].x + 88, y: pts[2].y + 42 },
      ["每个折点代表一个碳", "按碳四价补足隐含 H"],
      { align: "left", color: P.sage, lineColor: P.sage, fontSize: 18, progress: C.invLerp(0.70, 0.94, p1) }
    );

    // Bottom inside Left Card: Clayden Yellow Rule Box
    C.drawClaydenRuleBox(
      ctx,
      108,
      674,
      982,
      216,
      "Clayden 绘制与阅读键线式三条准则",
      [
        { text: "准则 1：将碳链画成 120° 锯齿状（贴近真实 sp³ / sp² 键角）", weight: 600 },
        { text: "准则 2：省略碳上的氢原子与 C–H 键（碳恒成四键，缺几根补几个 H）", weight: 600 },
        { text: "准则 3：省略字母 C，但杂原子（O、N、Cl、Br 等）及其连带的 H 必须保留", weight: 700, color: P.crimsonDark },
      ],
      { progress: C.invLerp(0.68, 0.96, p1), lineGap: 38, fontSize: 20 }
    );

    // Right Card: C1–C10 Tian-Gan Parent Chain Table (Beat S02_2 highlights!)
    C.drawWarmCard(ctx, 1154, 156, 694, 768, { progress: C.invLerp(0.04, 0.24, p1) });

    ctx.save();
    ctx.fillStyle = P.crimson;
    ctx.font = `700 25px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("高中必背：十碳天干母体表（C₁ – C₁₀）", 1188, 198);
    ctx.fillStyle = P.inkMuted;
    ctx.font = `500 17px ${F.sans}`;
    ctx.fillText("按主链碳原子数对应天干，11 碳起直接用中文数字", 1188, 228);

    const stems = [
      { n: 1, zh: "甲", alk: "甲烷", en: "meth-" },
      { n: 2, zh: "乙", alk: "乙烷", en: "eth-" },
      { n: 3, zh: "丙", alk: "丙烷", en: "prop-" },
      { n: 4, zh: "丁", alk: "丁烷", en: "but-" },
      { n: 5, zh: "戊", alk: "戊烷", en: "pent-" },
      { n: 6, zh: "己", alk: "己烷", en: "hex-" },
      { n: 7, zh: "庚", alk: "庚烷", en: "hept-" },
      { n: 8, zh: "辛", alk: "辛烷", en: "oct-" },
      { n: 9, zh: "壬", alk: "壬烷", en: "non-" },
      { n: 10, zh: "癸", alk: "癸烷", en: "dec-" },
    ];

    stems.forEach((st, idx) => {
      const col = idx < 5 ? 0 : 1;
      const row = idx % 5;
      const rx = 1188 + col * 320;
      const ry = 256 + row * 94;
      const rw = 304;
      const rh = 80;

      // Progressive wave highlight during Beat S02_2
      const revealP = C.easeOutCubic(C.invLerp(idx * 0.06, idx * 0.06 + 0.18, p2));
      const activeWave = p2 > 0.02 && Math.abs(p2 * 10 - idx - 0.5) < 0.9;
      const bg = activeWave ? "#FDF2F2" : "#FAF7F0";
      const bd = activeWave ? P.crimson : "#E0D6C3";

      ctx.save();
      ctx.globalAlpha = C.lerp(0.45, 1.0, revealP);
      C.fillRoundRect(ctx, rx, ry, rw, rh, 10, bg, bd, activeWave ? 2.0 : 1.3);

      // Carbon count circle
      ctx.beginPath();
      ctx.arc(rx + 32, ry + 40, 18, 0, Math.PI * 2);
      ctx.fillStyle = activeWave ? P.crimson : P.oxfordBlue;
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 18px ${F.atom}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(st.n), rx + 32, ry + 41);

      // Tian-Gan character
      ctx.fillStyle = P.crimsonDark;
      ctx.font = `700 32px ${F.serif}`;
      ctx.textAlign = "left";
      ctx.fillText(st.zh, rx + 64, ry + 40);

      // Alkane name + English root
      ctx.fillStyle = P.ink;
      ctx.font = `700 20px ${F.sans}`;
      ctx.fillText(st.alk, rx + 114, ry + 30);
      ctx.fillStyle = P.inkMuted;
      ctx.font = `500 15px ${F.atom}`;
      ctx.fillText(st.en, rx + 114, ry + 56);

      // Mini crimson skeletal preview on right of cell
      const mx = rx + 194, my = ry + 44;
      if (st.n === 1) {
        C.drawAtomLabel(ctx, "CH4", mx + 36, my, { size: 17, color: P.crimson });
      } else if (st.n === 2) {
        C.drawBond(ctx, { x: mx + 12, y: my }, { x: mx + 54, y: my }, { color: P.crimson, width: 2.6 });
      } else {
        const segL = Math.min(18, 86 / (st.n - 1));
        const mz = C.buildZigzag(st.n, mx + 6, my - segL * 0.25, segL, true);
        for (let k = 0; k < st.n - 1; k++) {
          C.drawBond(ctx, mz.pts[k], mz.pts[k + 1], { color: P.crimson, width: 2.3 });
        }
      }
      ctx.restore();
    });

    // Bottom Mint-Sage Margin Box inside Right Card
    C.drawClaydenMarginBox(
      ctx,
      1188,
      746,
      626,
      144,
      [
        "11 个碳及以上直接用中文数字命名：",
        "例如 C₁₁ 叫十一烷，C₁₂ 叫十二烷。",
        "若碳链闭合形成碳环，则在烷名前加“环”字",
        "（如环丙烷、环己烷）。",
      ],
      { progress: C.invLerp(0.55, 0.88, p2), fontSize: 18, lineGap: 28 }
    );
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // S03: 烷烃选主链 — 最长 & 最多支链原则 (2-甲基-3-乙基己烷)
  // ---------------------------------------------------------------------------
  SCENES.S03 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 1 · 烷烃选主链", "选主链双原则：最长碳链 · 等长比支链最多", 1, C.invLerp(0, 0.16, p1));

    // Main Warm Sheet
    C.drawWarmCard(ctx, 72, 156, 1184, 548, { progress: C.invLerp(0.02, 0.18, p1) });

    // Status Banner
    const switchP = C.invLerp(0.02, 0.24, p2);
    if (switchP < 0.5) {
      const a = C.easeOutCubic(C.invLerp(0.28, 0.45, p1)) * (1 - switchP * 2);
      if (a > 0.01) {
        ctx.save();
        ctx.globalAlpha = a;
        C.fillRoundRect(ctx, 106, 186, 560, 46, 23, P.ochreBg, P.ochreBorder, 1.5);
        ctx.fillStyle = P.ochre;
        ctx.font = `700 21px ${F.sans}`;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("测试路径 A：6 个碳 · 仅 1 个异丙基支链   ×", 132, 210);
        ctx.restore();
      }
    } else {
      const a = C.easeOutCubic((switchP - 0.5) * 2);
      ctx.save();
      ctx.globalAlpha = a;
      C.fillRoundRect(ctx, 106, 186, 616, 46, 23, "#E6EFF8", "#97B7DC", 1.5);
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 21px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("✓  锁定主链 B：6 个碳 · 共 2 个支链（最多支链胜出！）", 132, 210);
      ctx.restore();
    }

    // Exact 120° geometry for 2-甲基-3-乙基己烷
    const L = 104;
    const { pts, dx, dy } = C.buildZigzag(6, 425, 434, L, false);
    const mePt = { x: pts[1].x, y: pts[1].y + L };
    const e1Pt = { x: pts[2].x, y: pts[2].y - L };
    const e2Pt = { x: pts[2].x + dx, y: pts[2].y - L - dy };

    // Path A (ochre rejected)
    const pADraw = C.invLerp(0.32, 0.85, p1);
    const pAFade = 1 - C.invLerp(0.04, 0.22, p2);
    if (pADraw > 0.01 && pAFade > 0.01) {
      C.drawChainRibbon(ctx, [e2Pt, e1Pt, pts[2], pts[3], pts[4], pts[5]], {
        progress: C.easeInOutCubic(pADraw),
        color: P.ochreSoft,
        width: 32,
        alpha: pAFade,
      });
    }

    // Path B (Oxford Navy locked)
    const pBDraw = C.invLerp(0.14, 0.54, p2);
    if (pBDraw > 0.01) {
      C.drawChainRibbon(ctx, pts, {
        progress: C.easeInOutCubic(pBDraw),
        color: "rgba(13, 78, 139, 0.17)",
        width: 34,
      });
    }

    // Skeletal bonds
    for (let i = 0; i < 5; i++) {
      const bp = C.easeOutCubic(C.invLerp(0.04 + i * 0.05, 0.18 + i * 0.05, p1));
      C.drawBond(ctx, pts[i], pts[i + 1], { color: P.crimson, width: 4.5, progress: bp });
    }
    const subCol = p2 > 0.35 ? P.sage : P.crimson;
    C.drawBond(ctx, pts[1], mePt, { color: subCol, width: 4.5, progress: C.easeOutCubic(C.invLerp(0.14, 0.28, p1)) });
    C.drawBond(ctx, pts[2], e1Pt, { color: subCol, width: 4.5, progress: C.easeOutCubic(C.invLerp(0.18, 0.32, p1)) });
    C.drawBond(ctx, e1Pt, e2Pt, { color: subCol, width: 4.5, progress: C.easeOutCubic(C.invLerp(0.24, 0.38, p1)) });

    // Locant Pills 1..6
    const bLocOff = [
      { dx: -24, dy: -22 },
      { dx: 32,  dy: 26 },
      { dx: -32, dy: -26 },
      { dx: 0,   dy: 34 },
      { dx: 0,   dy: -34 },
      { dx: 24,  dy: 22 },
    ];
    for (let i = 0; i < 6; i++) {
      const lp = C.invLerp(0.38 + i * 0.06, 0.52 + i * 0.06, p2);
      const isB = i === 1 || i === 2;
      C.drawLocant(ctx, i + 1, pts[i].x + bLocOff[i].dx, pts[i].y + bLocOff[i].dy, {
        mode: "pill",
        color: isB ? "#FFFFFF" : P.oxfordBlue,
        bg: isB ? P.oxfordBlue : P.paperCard,
        border: P.oxfordBlue,
        size: 21,
        emphasize: isB,
        progress: lp,
      });
    }

    // Callouts
    C.drawLeaderCallout(
      ctx,
      { x: mePt.x - 10, y: mePt.y - 12 },
      { x: mePt.x - 80, y: mePt.y - 12 },
      { x: mePt.x - 100, y: mePt.y - 12 },
      ["支链 ①：甲基 (-CH₃)", "位于主链 2 号碳"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 20, progress: C.invLerp(0.55, 0.80, p2) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: e2Pt.x + 12, y: e2Pt.y + 4 },
      { x: e2Pt.x + 68, y: e2Pt.y + 4 },
      { x: e2Pt.x + 88, y: e2Pt.y + 4 },
      ["支链 ②：乙基 (-C₂H₅)", "位于主链 3 号碳"],
      { align: "left", color: P.teal, lineColor: P.teal, fontSize: 20, progress: C.invLerp(0.62, 0.88, p2) }
    );

    // Right Top: Powder-Blue Comparison Box
    C.drawClaydenBlueBox(
      ctx,
      1292,
      156,
      556,
      264,
      "主链等长怎么选？（最多支链原则）",
      (c, bx, by, bw) => {
        C.fillRoundRect(c, bx + 22, by + 6, bw - 44, 74, 10, "rgba(255,255,255,0.75)", P.ochreBorder, 1.3);
        c.fillStyle = P.ochre;
        c.font = `700 20px ${F.sans}`;
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText("×  路径 A：6 个碳，仅 1 个支链", bx + 40, by + 30);
        c.fillStyle = P.inkSub;
        c.font = `500 17px ${F.sans}`;
        c.fillText("（支链为较复杂的异丙基，舍去）", bx + 40, by + 58);

        const winA = C.easeOutCubic(C.invLerp(0.18, 0.48, p2));
        c.save();
        c.globalAlpha = C.lerp(0.35, 1.0, winA);
        C.fillRoundRect(c, bx + 22, by + 94, bw - 44, 78, 10, "#FFFFFF", P.oxfordBlue, 1.8);
        c.fillStyle = P.oxfordBlue;
        c.font = `700 20px ${F.sans}`;
        c.fillText("✓  路径 B：6 个碳，含 2 个支链", bx + 40, by + 120);
        c.fillStyle = P.sage;
        c.font = `600 17px ${F.sans}`;
        c.fillText("（甲基 + 乙基，支链更多 → 锁定己烷！）", bx + 40, by + 150);
        c.restore();
      },
      { progress: C.invLerp(0.16, 0.45, p1) }
    );

    // Right Bottom: Rule Box
    C.drawClaydenRuleBox(
      ctx,
      1292,
      444,
      556,
      260,
      "烷烃选主链两条铁律",
      [
        { text: "1. 最长原则：找连续碳原子数最多的碳链", weight: 600 },
        { text: "   （注意主链经常会“拐弯”，别只看水平线！）", weight: 500, size: 18, color: P.inkSub },
        { text: "2. 最多支链：多条链一样长时，选支链最多者", weight: 700, color: P.crimsonDark },
        { text: "   → 支链越多，每个支链越简单，越好命名！", weight: 500, size: 18, color: P.sage },
      ],
      { progress: C.invLerp(0.20, 0.50, p2), lineGap: 38 }
    );

    // Bottom Summary Strip
    const sumP = C.easeOutCubic(C.invLerp(0.65, 0.90, p2));
    if (sumP > 0.01) {
      C.drawWarmCard(ctx, 72, 738, 1776, 184, { progress: sumP });
      ctx.save();
      ctx.globalAlpha = sumP;
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 24px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("本步成果：主链与支链全部就位", 112, 782);

      C.fillRoundRect(ctx, 112, 814, 340, 76, 12, "#E8F0FA", "#8FB0D9", 1.6);
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 26px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("母体主链：己烷 (6C)", 282, 852);

      C.fillRoundRect(ctx, 492, 814, 340, 76, 12, P.sageLight, P.sageBorder, 1.6);
      ctx.fillStyle = P.sage;
      ctx.fillText("支链 ①：2-甲基", 662, 852);

      C.fillRoundRect(ctx, 872, 814, 340, 76, 12, P.tealLight, P.tealBorder, 1.6);
      ctx.fillStyle = P.teal;
      ctx.fillText("支链 ②：3-乙基", 1042, 852);

      ctx.fillStyle = P.inkSub;
      ctx.font = `600 22px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.fillText("→ 下一步：如何严格编号与排序？", 1254, 852);
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S04: 烷烃编碳号 — 最近 · 最小位次和 · 等距看最简
  // ---------------------------------------------------------------------------
  SCENES.S04 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 1 · 烷烃编碳号", "编碳号三把尺子：最近 · 最小位次和 · 等距看最简", 1, C.invLerp(0, 0.16, p1));

    // === LEFT CARD: 2,2,4-三甲基戊烷 (异辛烷 — 最小位次和) ===
    C.drawWarmCard(ctx, 72, 156, 870, 768, { progress: C.invLerp(0.02, 0.18, p1) });

    ctx.save();
    C.fillRoundRect(ctx, 106, 188, 396, 40, 20, "#E8F0FA", "#96B6DA", 1.3);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("尺子 ①：支链最近 & 位次和最小", 128, 209);

    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.textAlign = "right";
    ctx.fillText("汽油标号主角：异辛烷", 906, 209);
    ctx.restore();

    // 2,2,4-三甲基戊烷 (5-carbon zigzag, C2 has two methyls angled ±28° up, C4 has 1 methyl straight up)
    const L1 = 96;
    const z1 = C.buildZigzag(5, 336, 372, L1, true);
    const c2mL = { x: z1.pts[1].x - 42, y: z1.pts[1].y - 82 };
    const c2mR = { x: z1.pts[1].x + 42, y: z1.pts[1].y - 82 };
    const c4m  = { x: z1.pts[3].x,      y: z1.pts[3].y - 90 };

    C.drawChainRibbon(ctx, z1.pts, { progress: C.easeInOutCubic(C.invLerp(0.18, 0.48, p1)), color: P.oxfordBlueSoft, width: 30 });
    for (let i = 0; i < 4; i++) {
      C.drawBond(ctx, z1.pts[i], z1.pts[i + 1], { color: P.crimson, width: 4.3, progress: C.easeOutCubic(C.invLerp(0.05 + i * 0.05, 0.20 + i * 0.05, p1)) });
    }
    const brP = C.easeOutCubic(C.invLerp(0.20, 0.42, p1));
    C.drawBond(ctx, z1.pts[1], c2mL, { color: P.sage, width: 4.3, progress: brP });
    C.drawBond(ctx, z1.pts[1], c2mR, { color: P.sage, width: 4.3, progress: brP });
    C.drawBond(ctx, z1.pts[3], c4m,  { color: P.sage, width: 4.3, progress: brP });

    // Correct locants 1..5
    const o1 = [
      { dx: -22, dy: 24 },
      { dx: 0,   dy: 38 },
      { dx: 0,   dy: 32 },
      { dx: 30,  dy: -24 },
      { dx: 22,  dy: 24 },
    ];
    for (let i = 0; i < 5; i++) {
      const emph = i === 1 || i === 3;
      C.drawLocant(ctx, i + 1, z1.pts[i].x + o1[i].dx, z1.pts[i].y + o1[i].dy, {
        mode: "pill",
        color: emph ? "#FFFFFF" : P.oxfordBlue,
        bg: emph ? P.oxfordBlue : P.paperCard,
        border: P.oxfordBlue,
        size: 19,
        emphasize: emph,
        progress: C.invLerp(0.36 + i * 0.06, 0.50 + i * 0.06, p1),
      });
    }

    // Olive-Gold Wrong Comparison Inset inside Left Card
    const w1P = C.easeOutCubic(C.invLerp(0.56, 0.78, p1));
    if (w1P > 0.01) {
      ctx.save();
      ctx.globalAlpha = w1P;
      C.fillRoundRect(ctx, 108, 496, 798, 178, 12, P.oliveWrongBg, P.oliveWrongBorder, 1.5);
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `700 20px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("×  错误方向（从右端编）：支链位号 2, 4, 4", 134, 532);
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText("位次和 = 2 + 4 + 4 = 10   （更大 → 淘汰！）", 134, 568);

      // Divider
      ctx.strokeStyle = P.oliveWrongBorder;
      ctx.beginPath();
      ctx.moveTo(134, 594);
      ctx.lineTo(880, 594);
      ctx.stroke();

      ctx.fillStyle = P.sage;
      ctx.font = `700 21px ${F.sans}`;
      ctx.fillText("✓  正确方向（从左端编）：支链位号 2, 2, 4", 134, 624);
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText("位次和 = 2 + 2 + 4 = 8 < 10   （且逐位比较第二位 2 < 4！）", 134, 654);
      ctx.restore();
    }

    // Result Box inside Left Card
    const r1P = C.easeOutBack(C.invLerp(0.76, 0.94, p1));
    if (r1P > 0.01) {
      ctx.save();
      ctx.globalAlpha = C.clamp01(r1P);
      C.fillRoundRect(ctx, 108, 704, 798, 186, 14, "#FDF2F2", P.crimson, 2.0);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 38px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("2,2,4-三甲基戊烷", 507, 760);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 19px ${F.sans}`;
      ctx.fillText("3 个相同甲基合并写作“三甲基”，三个位号全部写出", 507, 814);
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 18px ${F.sans}`;
      ctx.fillText("数字间用逗号 “,”   ·   数字与汉字间用短横 “-”", 507, 852);
      ctx.restore();
    }

    // === RIGHT CARD: 3-甲基-4-乙基己烷 (等距看最简) ===
    const rightA = C.lerp(0.32, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.22, p2)));
    ctx.save();
    ctx.globalAlpha = rightA;
    C.drawWarmCard(ctx, 978, 156, 870, 768, { progress: 1 });

    C.fillRoundRect(ctx, 1012, 188, 434, 40, 20, P.sageLight, P.sageBorder, 1.3);
    ctx.fillStyle = P.sage;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("尺子 ②：位次完全打平时 → 简单基团占小号", 1034, 209);

    // Exact 120° geometry for 3-甲基-4-乙基己烷
    // C1(up), C2(down), C3(up + Me straight UP), C4(down + Et down->down-right), C5(up), C6(down)
    const L2 = 88;
    const z2 = C.buildZigzag(6, 1218, 344, L2, false);
    const c3Me = { x: z2.pts[2].x, y: z2.pts[2].y - L2 };
    const c4E1 = { x: z2.pts[3].x, y: z2.pts[3].y + L2 };
    const c4E2 = { x: z2.pts[3].x + z2.dx, y: z2.pts[3].y + L2 + z2.dy };

    C.drawChainRibbon(ctx, z2.pts, { progress: C.easeInOutCubic(C.invLerp(0.08, 0.38, p2)), color: P.oxfordBlueSoft, width: 28 });
    for (let i = 0; i < 5; i++) {
      C.drawBond(ctx, z2.pts[i], z2.pts[i + 1], { color: P.crimson, width: 4.2, progress: C.easeOutCubic(C.invLerp(0.02 + i * 0.04, 0.16 + i * 0.04, p2)) });
    }
    const b2P = C.easeOutCubic(C.invLerp(0.14, 0.34, p2));
    C.drawBond(ctx, z2.pts[2], c3Me, { color: P.sage, width: 4.2, progress: b2P });
    C.drawBond(ctx, z2.pts[3], c4E1, { color: P.teal, width: 4.2, progress: b2P });
    C.drawBond(ctx, c4E1, c4E2,      { color: P.teal, width: 4.2, progress: b2P });

    const o2 = [
      { dx: -22, dy: -20 },
      { dx: 0,   dy: 32 },
      { dx: -30, dy: -24 },
      { dx: -30, dy: 24 },
      { dx: 0,   dy: -32 },
      { dx: 22,  dy: 20 },
    ];
    for (let i = 0; i < 6; i++) {
      const emph = i === 2 || i === 3;
      C.drawLocant(ctx, i + 1, z2.pts[i].x + o2[i].dx, z2.pts[i].y + o2[i].dy, {
        mode: "pill",
        color: emph ? "#FFFFFF" : P.oxfordBlue,
        bg: i === 2 ? P.sage : i === 3 ? P.teal : P.paperCard,
        border: i === 2 ? P.sage : i === 3 ? P.teal : P.oxfordBlue,
        size: 18,
        emphasize: emph,
        progress: C.invLerp(0.32 + i * 0.05, 0.46 + i * 0.05, p2),
      });
    }

    // Callouts on methyl & ethyl
    C.drawLeaderCallout(
      ctx,
      { x: c3Me.x - 10, y: c3Me.y + 8 },
      { x: c3Me.x - 66, y: c3Me.y + 8 },
      { x: c3Me.x - 84, y: c3Me.y + 8 },
      ["甲基 (较简 → 占 3 号)"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 18, progress: C.invLerp(0.45, 0.72, p2) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: c4E2.x + 10, y: c4E2.y - 4 },
      { x: c4E2.x + 52, y: c4E2.y - 4 },
      { x: c4E2.x + 68, y: c4E2.y - 4 },
      ["乙基 (较繁 → 占 4 号)"],
      { align: "left", color: P.teal, lineColor: P.teal, fontSize: 18, progress: C.invLerp(0.50, 0.78, p2) }
    );

    // Tie-breaker comparison box
    C.drawClaydenRuleBox(
      ctx,
      1014,
      548,
      798,
      146,
      "左右都是 3 号和 4 号，怎么破平局？",
      [
        { text: "从左编：3-甲基、4-乙基   vs   从右编：3-乙基、4-甲基", weight: 600, size: 19 },
        { text: "→ 依据“最简原则”，把较小编号 3 让给更简单的甲基！", weight: 700, size: 20, color: P.crimsonDark },
      ],
      { progress: C.invLerp(0.55, 0.80, p2), lineGap: 36 }
    );

    // Result card
    const r2P = C.easeOutBack(C.invLerp(0.74, 0.94, p2));
    if (r2P > 0.01) {
      ctx.save();
      ctx.globalAlpha = C.clamp01(r2P);
      C.fillRoundRect(ctx, 1014, 718, 798, 172, 14, "#FDF2F2", P.crimson, 2.0);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 38px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("3-甲基-4-乙基己烷", 1413, 774);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 19px ${F.sans}`;
      ctx.fillText("最近 → 最小位次和 → 最简基团占小号（逐级裁判！）", 1413, 836);
      ctx.restore();
    }
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // S05: 写名称 — 中文“先简后繁”动态排序 & 格式排雷
  // ---------------------------------------------------------------------------
  SCENES.S05 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);

    C.drawStyleBHeader(ctx, "CHAPTER 1 · 烷烃规范书写", "写名称：中文“先简后繁”动态排序与标点排雷", 1, C.invLerp(0, 0.14, p1));

    // Top Left: Kinetic Arc-Swap Showcase
    C.drawWarmCard(ctx, 72, 156, 1140, 396, { progress: C.invLerp(0.02, 0.16, p1) });
    ctx.save();
    ctx.fillStyle = "#6B4E24";
    ctx.font = `700 24px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("动态演示 · 为什么必须写成“2-甲基-3-乙基己烷”？", 110, 198);

    const swapT = C.easeInOutCubic(C.invLerp(0.28, 0.56, p1));
    const slot1X = 114, slot2X = 468, slotW = 304, baseY = 258;
    const lift = Math.sin(swapT * Math.PI) * 32;

    const mX = C.lerp(slot2X, slot1X, swapT);
    const mY = baseY - lift;
    const eX = C.lerp(slot1X, slot2X, swapT);
    const eY = baseY + lift * 0.7;

    // 3-乙基 card
    C.fillRoundRect(ctx, eX, eY, slotW, 112, 14, P.tealLight, P.tealBorder, 2.0);
    ctx.fillStyle = P.teal;
    ctx.font = `700 36px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("3-乙基", eX + slotW / 2, eY + 42);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("2 个碳 · 较复杂（排在后）", eX + slotW / 2, eY + 84);

    // 2-甲基 card
    C.fillRoundRect(ctx, mX, mY, slotW, 112, 14, P.sageLight, P.sageBorder, 2.2);
    ctx.fillStyle = P.sage;
    ctx.font = `700 36px ${F.sans}`;
    ctx.fillText("2-甲基", mX + slotW / 2, mY + 42);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("1 个碳 · 较简单（排在前）", mX + slotW / 2, mY + 84);

    // Swap arrow / hyphen
    ctx.fillStyle = P.inkMuted;
    ctx.font = `700 34px ${F.sans}`;
    ctx.fillText(swapT < 0.94 ? "⇄" : "—", 443, baseY + 56);

    // Parent card
    ctx.fillText("+", 798, baseY + 56);
    C.fillRoundRect(ctx, 828, baseY, 344, 112, 14, "#E8F0FA", "#8FB0D9", 2.0);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 38px ${F.sans}`;
    ctx.fillText("己烷", 1000, baseY + 42);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("6 碳主链母体（直接连在末尾）", 1000, baseY + 84);

    // Assembled banner inside Top Left Card
    const finP = C.easeOutCubic(C.invLerp(0.54, 0.72, p1));
    ctx.globalAlpha = finP;
    C.fillRoundRect(ctx, 114, 424, 1058, 92, 14, "#FDF2F2", P.crimson, 2.2);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 42px ${F.sans}`;
    ctx.fillText("2-甲基-3-乙基己烷", 643, 470);
    ctx.restore();

    // Top Right: Mint-Sage Bilingual Warning + Rule Box
    C.drawClaydenRuleBox(
      ctx,
      1244,
      156,
      604,
      230,
      "中文 IUPAC 标点与合并规范",
      [
        { text: "• 阿拉伯数字之间：用英文逗号 “,”（如 2,2,4）", weight: 600 },
        { text: "• 数字与汉字之间：用短横 “-”（如 2-甲基）", weight: 600 },
        { text: "• 汉字与汉字之间：直接相连（如 乙基己烷）", weight: 600 },
        { text: "• 相同支链必须合并：二、三、四不可拆开写", weight: 700, color: P.crimsonDark },
      ],
      { progress: C.invLerp(0.14, 0.38, p1), lineGap: 35, fontSize: 19 }
    );

    C.drawClaydenMarginBox(
      ctx,
      1244,
      408,
      604,
      144,
      [
        "中英文命名顺序核心差异（切勿混用！）：",
        "中文按“先简后繁”：甲基在前、乙基在后。",
        "英文按字母顺序：ethyl (e) 在 methyl (m) 前，",
        "即 3-ethyl-2-methylhexane。",
      ],
      { progress: C.invLerp(0.32, 0.56, p1), fontSize: 18, lineGap: 28 }
    );

    // Bottom Full-Width: 3 Common Exam Formatting Pitfalls (Olive-Gold × vs Sage ✓)
    C.drawWarmCard(ctx, 72, 582, 1776, 342, { progress: C.invLerp(0.52, 0.72, p1) });
    ctx.save();
    ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.56, 0.76, p1));
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 24px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("高考书写高频扣分点 · 正误对照清单", 110, 624);

    const traps = [
      { x: 110, bad: "×  3-乙基-2-甲基己烷", good: "✓  2-甲基-3-乙基己烷", why: "违背中文“先简后繁”顺序" },
      { x: 682, bad: "×  2,2-二甲基-4-甲基戊烷", good: "✓  2,2,4-三甲基戊烷", why: "相同取代基未合并为“三甲基”" },
      { x: 1254, bad: "×  2-3-二甲基丁烷", good: "✓  2,3-二甲基丁烷", why: "相邻数字间应用逗号而非短横" },
    ];
    traps.forEach((tr, idx) => {
      const tp = C.easeOutBack(C.invLerp(0.62 + idx * 0.08, 0.80 + idx * 0.08, p1));
      ctx.save();
      ctx.globalAlpha = C.clamp01(tp);
      C.fillRoundRect(ctx, tr.x, 658, 540, 232, 12, "#FAF7F0", "#E0D6C3", 1.4);

      C.fillRoundRect(ctx, tr.x + 22, 682, 496, 60, 10, P.oliveWrongBg, P.oliveWrongBorder, 1.3);
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `700 24px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText(tr.bad, tr.x + 270, 713);

      ctx.fillStyle = P.inkMuted;
      ctx.font = `600 17px ${F.sans}`;
      ctx.fillText(`原因：${tr.why}`, tr.x + 270, 768);

      C.fillRoundRect(ctx, tr.x + 22, 796, 496, 68, 10, P.sageLight, P.sageBorder, 1.8);
      ctx.fillStyle = P.sage;
      ctx.font = `700 27px ${F.sans}`;
      ctx.fillText(tr.good, tr.x + 270, 831);
      ctx.restore();
    });
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // S06: 烯烃与炔烃 — 重键必入主链 & 直线几何 (2-乙基-1-丁烯 / 4-甲基-2-戊炔 / 1,3-丁二烯)
  // ---------------------------------------------------------------------------
  SCENES.S06 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 2 · 烯烃与炔烃", "重键必入主链：烯烃陷阱、炔烃直线几何与二烯烃", 2, C.invLerp(0, 0.16, p1));

    // === LEFT CARD: 2-乙基-1-丁烯 ===
    C.drawWarmCard(ctx, 72, 156, 872, 548, { progress: C.invLerp(0.02, 0.18, p1) });

    // Dynamic banner: Rejected 5C -> Locked 4C with C=C
    const sw1 = C.invLerp(0.46, 0.62, p1);
    if (sw1 < 0.5) {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.18, 0.34, p1)) * (1 - sw1 * 2);
      C.fillRoundRect(ctx, 106, 186, 600, 42, 21, P.ochreBg, P.ochreBorder, 1.4);
      ctx.fillStyle = P.ochre;
      ctx.font = `700 19px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("× 陷阱路径：虽然有 5 个碳，却漏掉了 C=C 双键！", 128, 208);
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic((sw1 - 0.5) * 2);
      C.fillRoundRect(ctx, 106, 186, 616, 42, 21, "#E6EFF8", "#97B7DC", 1.4);
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 19px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("✓ 正确主链：含 C=C 双键的 4 碳链 → 1-丁烯", 128, 208);
      ctx.restore();
    }

    // Geometry: C1(up-left) == C2(down) -- C3(up) -- C4(down); C2 carries Et straight DOWN -> down-left
    const L1 = 104;
    const z1 = C.buildZigzag(4, 344, 322, L1, false);
    const e1 = { x: z1.pts[1].x, y: z1.pts[1].y + L1 };
    const e2 = { x: z1.pts[1].x - z1.dx, y: z1.pts[1].y + L1 + z1.dy };

    // Ochre rejected 5C path: e2 -> e1 -> C2 -> C3 -> C4
    const rejD = C.invLerp(0.18, 0.44, p1);
    const rejF = 1 - C.invLerp(0.46, 0.62, p1);
    if (rejD > 0.01 && rejF > 0.01) {
      C.drawChainRibbon(ctx, [e2, e1, z1.pts[1], z1.pts[2], z1.pts[3]], {
        progress: C.easeInOutCubic(rejD),
        color: P.ochreSoft,
        width: 30,
        alpha: rejF,
      });
    }
    // Navy winning 4C alkene chain: C1 == C2 -> C3 -> C4
    const winD = C.invLerp(0.52, 0.78, p1);
    if (winD > 0.01) {
      C.drawChainRibbon(ctx, z1.pts, { progress: C.easeInOutCubic(winD), color: P.oxfordBlueSoft, width: 32 });
    }

    // Draw bonds
    C.drawBond(ctx, z1.pts[0], z1.pts[1], { order: 2, color: P.crimson, width: 4.4, doubleGap: 10, progress: C.easeOutCubic(C.invLerp(0.04, 0.22, p1)) });
    C.drawBond(ctx, z1.pts[1], z1.pts[2], { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.10, 0.26, p1)) });
    C.drawBond(ctx, z1.pts[2], z1.pts[3], { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.16, 0.32, p1)) });
    const etCol = p1 > 0.60 ? P.sage : P.crimson;
    C.drawBond(ctx, z1.pts[1], e1, { color: etCol, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.14, 0.30, p1)) });
    C.drawBond(ctx, e1, e2,        { color: etCol, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.20, 0.36, p1)) });

    // Locants 1..4
    const aOff = [
      { dx: -24, dy: -22 },
      { dx: 30,  dy: 26 },
      { dx: 0,   dy: -34 },
      { dx: 24,  dy: 22 },
    ];
    for (let i = 0; i < 4; i++) {
      const emph = i === 0 || i === 1;
      C.drawLocant(ctx, i + 1, z1.pts[i].x + aOff[i].dx, z1.pts[i].y + aOff[i].dy, {
        mode: "pill",
        color: emph ? "#FFFFFF" : P.oxfordBlue,
        bg: emph ? P.crimson : P.paperCard,
        border: emph ? P.crimson : P.oxfordBlue,
        size: 19,
        emphasize: emph,
        progress: C.invLerp(0.60 + i * 0.06, 0.74 + i * 0.06, p1),
      });
    }

    C.drawLeaderCallout(
      ctx,
      { x: e2.x + 18, y: e2.y - 6 },
      { x: e2.x + 108, y: e2.y - 6 },
      { x: e2.x + 128, y: e2.y - 6 },
      ["2号位支链：乙基 (-C₂H₅)"],
      { align: "left", color: P.sage, lineColor: P.sage, fontSize: 19, progress: C.invLerp(0.72, 0.92, p1) }
    );

    // Result pill inside Left Card
    const res1P = C.easeOutCubic(C.invLerp(0.76, 0.96, p1));
    if (res1P > 0.01) {
      ctx.save();
      ctx.globalAlpha = res1P;
      C.fillRoundRect(ctx, 108, 616, 798, 66, 12, "#FDF2F2", P.crimson, 2.0);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 30px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✓  2-乙基-1-丁烯   （宁可链短，绝不丢双键！）", 507, 650);
      ctx.restore();
    }

    // === RIGHT CARD: 4-甲基-2-戊炔 (Linear 180° Clayden Alkyne!) ===
    const rA = C.lerp(0.32, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.20, p2)));
    ctx.save();
    ctx.globalAlpha = rA;
    C.drawWarmCard(ctx, 976, 156, 872, 548, { progress: 1 });

    C.fillRoundRect(ctx, 1010, 186, 540, 42, 21, "#E6EFF8", "#97B7DC", 1.4);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 19px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("炔烃直线几何（180°）：三键位号优先于甲基", 1032, 208);

    // 4 collinear carbons C1-C2≡C3-C4 on y = 394, then C4 branches 120° to C5 (up-right) and Me (down-right)
    const yL = 394;
    const c1 = { x: 1126, y: yL };
    const c2 = { x: 1234, y: yL };
    const c3 = { x: 1352, y: yL };
    const c4 = { x: 1460, y: yL };
    const c5 = { x: c4.x + 54, y: yL - 93.5 };
    const c4m = { x: c4.x + 54, y: yL + 93.5 };

    C.drawChainRibbon(ctx, [c1, c2, c3, c4, c5], { progress: C.easeInOutCubic(C.invLerp(0.14, 0.44, p2)), color: P.oxfordBlueSoft, width: 30 });
    C.drawBond(ctx, c1, c2, { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.04, 0.20, p2)) });
    C.drawBond(ctx, c2, c3, { order: 3, color: P.crimson, width: 4.2, doubleGap: 10, progress: C.easeOutCubic(C.invLerp(0.10, 0.28, p2)) });
    C.drawBond(ctx, c3, c4, { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.16, 0.34, p2)) });
    C.drawBond(ctx, c4, c5, { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.22, 0.40, p2)) });
    C.drawBond(ctx, c4, c4m, { color: P.sage, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.26, 0.44, p2)) });

    // Collinear annotation callout cleanly bent left (clear of C5 branch)
    C.drawLeaderCallout(
      ctx,
      { x: 1293, y: yL - 22 },
      { x: 1293, y: yL - 90 },
      { x: 1278, y: yL - 90 },
      ["C–C≡C–C 四碳共线（sp 180°）"],
      { align: "right", color: P.crimsonDark, lineColor: P.crimson, fontSize: 18, progress: C.invLerp(0.22, 0.50, p2) }
    );

    // Locants 1..5
    const qPts = [
      { p: c1, dx: -24, dy: 0,   emph: false },
      { p: c2, dx: 0,   dy: 36,  emph: true },
      { p: c3, dx: 0,   dy: 36,  emph: true },
      { p: c4, dx: 34,  dy: 0,   emph: false },
      { p: c5, dx: 24,  dy: -16, emph: false },
    ];
    qPts.forEach((qp, idx) => {
      C.drawLocant(ctx, idx + 1, qp.p.x + qp.dx, qp.p.y + qp.dy, {
        mode: "pill",
        color: qp.emph ? "#FFFFFF" : P.oxfordBlue,
        bg: qp.emph ? P.crimson : P.paperCard,
        border: qp.emph ? P.crimson : P.oxfordBlue,
        size: 19,
        emphasize: qp.emph,
        progress: C.invLerp(0.36 + idx * 0.06, 0.50 + idx * 0.06, p2),
      });
    });

    C.drawLeaderCallout(
      ctx,
      { x: c4m.x + 12, y: c4m.y },
      { x: c4m.x + 62, y: c4m.y },
      { x: c4m.x + 78, y: c4m.y },
      ["4-甲基", "(位号服从三键)"],
      { align: "left", color: P.sage, lineColor: P.sage, fontSize: 18, progress: C.invLerp(0.54, 0.78, p2) }
    );

    // Olive-gold wrong note + Result pill
    const r2P = C.easeOutCubic(C.invLerp(0.62, 0.88, p2));
    if (r2P > 0.01) {
      ctx.save();
      ctx.globalAlpha = r2P;
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `600 18px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("× 切勿从右端编作 2-甲基-3-戊炔（三键 2 < 3 优先！）", 1412, 588);

      C.fillRoundRect(ctx, 1012, 616, 798, 66, 12, "#FDF2F2", P.crimson, 2.0);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 30px ${F.sans}`;
      ctx.fillText("✓  4-甲基-2-戊炔   （取三键两端较小的碳号 2）", 1411, 650);
      ctx.restore();
    }
    ctx.restore();

    // === BOTTOM STRIP: 1,3-丁二烯 + Alkene/Alkyne Golden Rule ===
    const botP = C.easeOutCubic(C.invLerp(0.55, 0.82, p2));
    if (botP > 0.01) {
      C.drawWarmCard(ctx, 72, 734, 1776, 190, { progress: botP });
      ctx.save();
      ctx.globalAlpha = botP;

      // Mini 1,3-丁二烯 skeletal
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 22px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("多双键示例：", 112, 782);

      const dZ = C.buildZigzag(4, 276, 816, 76, true);
      C.drawBond(ctx, dZ.pts[0], dZ.pts[1], { order: 2, color: P.crimson, width: 3.8, doubleGap: 8.5 });
      C.drawBond(ctx, dZ.pts[1], dZ.pts[2], { color: P.crimson, width: 3.8 });
      C.drawBond(ctx, dZ.pts[2], dZ.pts[3], { order: 2, color: P.crimson, width: 3.8, doubleGap: 8.5 });
      for (let i = 0; i < 4; i++) {
        C.drawLocant(ctx, i + 1, dZ.pts[i].x, dZ.pts[i].y + (i % 2 === 0 ? 24 : -24), {
          mode: "text",
          color: i === 0 || i === 2 ? P.crimson : P.ink,
          size: 19,
        });
      }
      ctx.fillStyle = P.crimson;
      ctx.font = `700 28px ${F.sans}`;
      ctx.fillText("1,3-丁二烯", 548, 828);
      ctx.fillStyle = P.inkSub;
      ctx.font = `500 18px ${F.sans}`;
      ctx.fillText("（标出两个双键起始位号，写“二烯”）", 548, 868);

      // Right Yellow Rule Strip
      C.drawClaydenRuleBox(
        ctx,
        920,
        754,
        896,
        150,
        "烯烃 / 炔烃统一口诀",
        [
          { text: "1. 选链：主链必须包含最多碳碳重键；    2. 编号：靠近重键一端起编（重键 > 烷基）", weight: 600, size: 19 },
          { text: "3. 命名：只写重键较小碳号，多双/三键标全位号并写“二烯 / 二炔”", weight: 700, size: 19, color: P.crimsonDark },
        ],
        { progress: 1, lineGap: 36 }
      );
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S07: 卤代烃 — 前缀卤原子 & 不饱和卤代烃优先级
  // ---------------------------------------------------------------------------
  SCENES.S07 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);

    C.drawStyleBHeader(ctx, "CHAPTER 2 · 卤代烃", "卤代烃命名：卤原子作前缀，重键优先级高于卤素", 2, C.invLerp(0, 0.14, p1));

    // Left Card: 2-溴丁烷 & 1,2-二氯乙烷
    C.drawWarmCard(ctx, 72, 156, 870, 548, { progress: C.invLerp(0.02, 0.16, p1) });
    ctx.save();
    C.fillRoundRect(ctx, 106, 186, 360, 42, 21, "#E8F0FA", "#96B6DA", 1.3);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("饱和卤代烃：卤素作为前缀取代基", 128, 208);

    // 2-溴丁烷
    const L1 = 98;
    const z1 = C.buildZigzag(4, 344, 364, L1, true);
    const brPt = { x: z1.pts[1].x, y: z1.pts[1].y - L1 };
    C.drawChainRibbon(ctx, z1.pts, { progress: C.easeInOutCubic(C.invLerp(0.14, 0.38, p1)), color: P.oxfordBlueSoft, width: 28 });
    for (let i = 0; i < 3; i++) {
      C.drawBond(ctx, z1.pts[i], z1.pts[i + 1], { color: P.crimson, width: 4.3, progress: C.easeOutCubic(C.invLerp(0.05 + i * 0.05, 0.18 + i * 0.05, p1)) });
    }
    C.drawBond(ctx, z1.pts[1], brPt, { color: P.ink, width: 4.3, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.16, 0.30, p1)) });
    C.drawAtomLabel(ctx, "Br", brPt.x, brPt.y - 2, { size: 35, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.22, 0.36, p1)) });

    const o1 = [
      { dx: -22, dy: 22 },
      { dx: 30,  dy: -24 },
      { dx: 0,   dy: 32 },
      { dx: 22,  dy: -22 },
    ];
    for (let i = 0; i < 4; i++) {
      C.drawLocant(ctx, i + 1, z1.pts[i].x + o1[i].dx, z1.pts[i].y + o1[i].dy, {
        mode: "pill",
        color: i === 1 ? "#FFFFFF" : P.oxfordBlue,
        bg: i === 1 ? P.crimson : P.paperCard,
        border: i === 1 ? P.crimson : P.oxfordBlue,
        size: 19,
        emphasize: i === 1,
        progress: C.invLerp(0.28 + i * 0.05, 0.42 + i * 0.05, p1),
      });
    }

    ctx.fillStyle = P.crimson;
    ctx.font = `700 30px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("✓  2-溴丁烷", 506, 484);
    ctx.fillStyle = P.oliveWrong;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("（× 3-溴丁烷：未从靠近溴原子一端起编）", 506, 518);

    // Bottom sub-box: 1,2-二氯乙烷
    const subP = C.easeOutCubic(C.invLerp(0.40, 0.62, p1));
    ctx.globalAlpha = subP;
    C.fillRoundRect(ctx, 108, 554, 798, 122, 12, "#FAF6EC", "#DFD3BC", 1.4);
    const cl1 = { x: 204, y: 636 }, c1 = { x: 274, y: 596 }, c2 = { x: 344, y: 636 }, cl2 = { x: 414, y: 596 };
    C.drawBond(ctx, cl1, c1, { color: P.ink, width: 3.6, trimStart: 20 });
    C.drawBond(ctx, c1, c2, { color: P.crimson, width: 3.8 });
    C.drawBond(ctx, c2, cl2, { color: P.ink, width: 3.6, trimEnd: 20 });
    C.drawAtomLabel(ctx, "Cl", cl1.x, cl1.y + 2, { size: 26, color: P.ink });
    C.drawAtomLabel(ctx, "Cl", cl2.x, cl2.y - 2, { size: 26, color: P.ink });
    C.drawLocant(ctx, 1, c1.x, c1.y - 20, { mode: "text", color: P.oxfordBlue, size: 17 });
    C.drawLocant(ctx, 2, c2.x, c2.y + 22, { mode: "text", color: P.oxfordBlue, size: 17 });

    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 28px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.fillText("1,2-二氯乙烷", 488, 602);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 18px ${F.sans}`;
    ctx.fillText("多个相同卤原子同样合并：二氯 / 三氯 / 四溴", 488, 642);
    ctx.restore();

    // Right Card: 3-氯-1-丙烯 (C=C beats -Cl!)
    const rP = C.easeOutCubic(C.invLerp(0.38, 0.60, p1));
    ctx.save();
    ctx.globalAlpha = C.lerp(0.25, 1.0, rP);
    C.drawWarmCard(ctx, 976, 156, 872, 548, { progress: 1 });

    C.fillRoundRect(ctx, 1010, 186, 480, 42, 21, "#FDF2F2", "#E8B0B0", 1.4);
    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("高频易错：双键 + 卤素 → 谁先编小号？", 1032, 208);

    // 3-氯-1-丙烯: C1(down) == C2(up) -- C3(down) -- Cl(up-right)
    const L2 = 112;
    const z2 = C.buildZigzag(3, 1228, 342, L2, true);
    const clPt = { x: z2.pts[2].x + z2.dx, y: z2.pts[2].y - z2.dy };
    C.drawChainRibbon(ctx, z2.pts, { progress: C.easeInOutCubic(C.invLerp(0.46, 0.68, p1)), color: P.oxfordBlueSoft, width: 30 });
    C.drawBond(ctx, z2.pts[0], z2.pts[1], { order: 2, color: P.crimson, width: 4.5, doubleGap: 10.5 });
    C.drawBond(ctx, z2.pts[1], z2.pts[2], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z2.pts[2], clPt, { color: P.ink, width: 4.5, trimEnd: 24 });
    C.drawAtomLabel(ctx, "Cl", clPt.x, clPt.y - 2, { size: 36, color: P.ink, anchor: "first-char" });

    // Locants 1, 2, 3 from C=C end!
    const o2 = [
      { dx: -22, dy: 24 },
      { dx: 0,   dy: -34 },
      { dx: 0,   dy: 34 },
    ];
    for (let i = 0; i < 3; i++) {
      C.drawLocant(ctx, i + 1, z2.pts[i].x + o2[i].dx, z2.pts[i].y + o2[i].dy, {
        mode: "pill",
        color: i === 0 ? "#FFFFFF" : P.oxfordBlue,
        bg: i === 0 ? P.crimson : P.paperCard,
        border: i === 0 ? P.crimson : P.oxfordBlue,
        size: 20,
        emphasize: i === 0,
        progress: C.invLerp(0.56 + i * 0.06, 0.70 + i * 0.06, p1),
      });
    }

    C.drawLeaderCallout(
      ctx,
      { x: (z2.pts[0].x + z2.pts[1].x) / 2 - 14, y: (z2.pts[0].y + z2.pts[1].y) / 2 - 14 },
      { x: 1170, y: 274 },
      { x: 1148, y: 274 },
      ["双键优先级更高", "优先占 1 号碳！"],
      { align: "right", color: P.crimsonDark, lineColor: P.crimson, fontSize: 18, progress: C.invLerp(0.60, 0.80, p1) }
    );

    // Wrong vs Right Box
    const wrP = C.easeOutCubic(C.invLerp(0.68, 0.90, p1));
    ctx.globalAlpha = wrP;
    C.fillRoundRect(ctx, 1012, 496, 798, 72, 10, P.oliveWrongBg, P.oliveWrongBorder, 1.3);
    ctx.fillStyle = P.oliveWrong;
    ctx.font = `700 22px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("×  1-氯-2-丙烯 （错把卤素当成优先编号的起点！）", 1411, 533);

    C.fillRoundRect(ctx, 1012, 592, 798, 84, 12, "#FDF2F2", P.crimson, 2.0);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 34px ${F.sans}`;
    ctx.fillText("✓  3-氯-1-丙烯", 1411, 634);
    ctx.restore();

    // Bottom Summary Rule Box
    C.drawClaydenRuleBox(
      ctx,
      72,
      732,
      1776,
      192,
      "卤代烃核心规律（Clayden：卤素 R–X 一律作前缀取代基）",
      [
        { text: "• 四种卤原子前缀：-F（氟）、-Cl（氯）、-Br（溴）、-I（碘），永远不改变母体后缀（仍称某烷 / 某烯 / 某炔）", weight: 600, size: 20 },
        { text: "• 编号优先级：碳碳双键 / 三键（烯、炔） > 卤原子与烷基支链；所以不饱和卤代烃始终以重键定主链和最小位号！", weight: 700, size: 20, color: P.crimsonDark },
      ],
      { progress: C.invLerp(0.65, 0.88, p1), lineGap: 42 }
    );
  };
})(window);
