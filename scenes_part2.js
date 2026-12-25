/**
 * scenes_part2.js — Scenes S08–S14 (Chapters 3, 4, 5) in Style B (Warm Clayden Ink Editorial)
 *   S08: Alcohols, Ketones, Aldehydes (4-甲基-2-戊醇, 2-戊酮, 3-甲基丁醛)
 *   S09: Carboxylic Acids & Esters (2-甲基丙酸 + Animated Ester Bond Cleavage: 丙酸乙酯)
 *   S10: Polyfunctional Priority Ladder (3-羟基丁酸)
 *   S11: Benzene Homologues & Substituted Benzenes (邻/间/对二甲苯, TNT, 对甲基苯酚)
 *   S12: High-School Trap Quiz ① & ② (3-甲基戊烷 bent chain + 4-甲基-2-戊烯)
 *   S13: High-School Capstone Quiz ③ (2-甲基-3-羟基丁酸)
 *   S14: Master 4-Step Clayden Cheat-Sheet & Closing Quote
 */
(function (global) {
  "use strict";
  const C = global.ClaydenChem;
  const P = C.PALETTE;
  const F = C.FONTS;

  const SCENES = (global.IUPAC_SCENES = global.IUPAC_SCENES || {});

  // ---------------------------------------------------------------------------
  // S08: 醇、酮、醛 — 含氧官能团三剑客
  // ---------------------------------------------------------------------------
  SCENES.S08 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 3 · 醇、酮、醛", "含氧官能团三剑客：羟基占小号 · 酮标位 · 醛碳恒为 1", 3, C.invLerp(0, 0.16, p1));

    const cw = 570, gap = 33, yTop = 156, ch = 588;

    // === CARD 1: 醇 (-OH) -> 4-甲基-2-戊醇 ===
    C.drawWarmCard(ctx, 72, yTop, cw, ch, { progress: C.invLerp(0.02, 0.20, p1) });
    ctx.save();
    C.fillRoundRect(ctx, 102, 184, 210, 38, 19, P.sageLight, P.sageBorder, 1.3);
    ctx.fillStyle = P.sage;
    ctx.font = `700 19px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("① 醇类 · 羟基 (-OH)", 207, 204);

    const L1 = 84;
    const z1 = C.buildZigzag(5, 212, 396, L1, true);
    const oh1 = { x: z1.pts[1].x, y: z1.pts[1].y - L1 };
    const me1 = { x: z1.pts[3].x, y: z1.pts[3].y - L1 };
    C.drawChainRibbon(ctx, z1.pts, { progress: C.easeInOutCubic(C.invLerp(0.14, 0.42, p1)), color: P.oxfordBlueSoft, width: 24 });
    for (let i = 0; i < 4; i++) {
      C.drawBond(ctx, z1.pts[i], z1.pts[i + 1], { color: P.crimson, width: 3.9, progress: C.easeOutCubic(C.invLerp(0.04 + i * 0.05, 0.18 + i * 0.05, p1)) });
    }
    C.drawBond(ctx, z1.pts[3], me1, { color: P.sage, width: 3.9, progress: C.easeOutCubic(C.invLerp(0.18, 0.34, p1)) });
    C.drawBond(ctx, z1.pts[1], oh1, { color: P.ink, width: 3.9, trimEnd: 20, progress: C.easeOutCubic(C.invLerp(0.16, 0.32, p1)) });
    C.drawAtomLabel(ctx, "OH", oh1.x, oh1.y - 2, { size: 30, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.24, 0.40, p1)) });

    const o1 = [{ dx: -18, dy: 20 }, { dx: 26, dy: -22 }, { dx: 0, dy: 28 }, { dx: 26, dy: -22 }, { dx: 18, dy: 20 }];
    for (let i = 0; i < 5; i++) {
      C.drawLocant(ctx, i + 1, z1.pts[i].x + o1[i].dx, z1.pts[i].y + o1[i].dy, {
        mode: "pill",
        color: i === 1 ? "#FFFFFF" : P.oxfordBlue,
        bg: i === 1 ? P.crimson : P.paperCard,
        border: i === 1 ? P.crimson : P.oxfordBlue,
        size: 17,
        emphasize: i === 1,
        progress: C.invLerp(0.32 + i * 0.05, 0.46 + i * 0.05, p1),
      });
    }

    C.fillRoundRect(ctx, 102, 526, 510, 190, 12, "#FAF6EC", "#DFD3BC", 1.4);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 32px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("4-甲基-2-戊醇", 357, 572);
    ctx.fillStyle = P.ink;
    ctx.font = `600 19px ${F.sans}`;
    ctx.fillText("• 主链必须含连着 -OH 的碳原子", 357, 622);
    ctx.fillStyle = P.crimsonDark;
    ctx.fillText("• 羟基编号优先于烷基（2 < 4）", 357, 658);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 17px ${F.sans}`;
    ctx.fillText("（多羟基称“二醇 / 三醇”，如 1,2-乙二醇）", 357, 692);
    ctx.restore();

    // === CARD 2: 酮 (>C=O) -> 2-戊酮 ===
    const c2X = 72 + cw + gap;
    C.drawWarmCard(ctx, c2X, yTop, cw, ch, { progress: C.invLerp(0.30, 0.50, p1) });
    ctx.save();
    ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.32, 0.52, p1));
    C.fillRoundRect(ctx, c2X + 30, 184, 224, 38, 19, P.oxfordBlueTint, P.oxfordBlueBorder, 1.3);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 19px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("② 酮类 · 羰基 (>C=O)", c2X + 142, 204);

    const z2 = C.buildZigzag(5, c2X + 140, 396, L1, true);
    const oKet = { x: z2.pts[1].x, y: z2.pts[1].y - L1 };
    C.drawChainRibbon(ctx, z2.pts, { progress: C.easeInOutCubic(C.invLerp(0.46, 0.72, p1)), color: P.oxfordBlueSoft, width: 24 });
    for (let i = 0; i < 4; i++) {
      C.drawBond(ctx, z2.pts[i], z2.pts[i + 1], { color: P.crimson, width: 3.9, progress: C.easeOutCubic(C.invLerp(0.36 + i * 0.05, 0.52 + i * 0.05, p1)) });
    }
    C.drawBond(ctx, z2.pts[1], oKet, { order: 2, color: P.ink, width: 3.8, doubleGap: 9.5, trimEnd: 20, progress: C.easeOutCubic(C.invLerp(0.44, 0.62, p1)) });
    C.drawAtomLabel(ctx, "O", oKet.x, oKet.y - 2, { size: 30, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.52, 0.68, p1)) });

    for (let i = 0; i < 5; i++) {
      C.drawLocant(ctx, i + 1, z2.pts[i].x + o1[i].dx, z2.pts[i].y + o1[i].dy, {
        mode: "pill",
        color: i === 1 ? "#FFFFFF" : P.oxfordBlue,
        bg: i === 1 ? P.crimson : P.paperCard,
        border: i === 1 ? P.crimson : P.oxfordBlue,
        size: 17,
        emphasize: i === 1,
        progress: C.invLerp(0.58 + i * 0.05, 0.74 + i * 0.05, p1),
      });
    }

    C.fillRoundRect(ctx, c2X + 30, 526, 510, 190, 12, "#FAF6EC", "#DFD3BC", 1.4);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 32px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("2-戊酮", c2X + 285, 572);
    ctx.fillStyle = P.ink;
    ctx.font = `600 19px ${F.sans}`;
    ctx.fillText("• 羰基在碳链中间，从靠近羰基一端编号", c2X + 285, 622);
    ctx.fillStyle = P.oxfordBlue;
    ctx.fillText("• 5 碳起必标位号（区分 2-戊酮 与 3-戊酮）", c2X + 285, 658);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 17px ${F.sans}`;
    ctx.fillText("（丙酮、丁酮位置唯一，无需标号）", c2X + 285, 692);
    ctx.restore();

    // === CARD 3: 醛 (-CHO) -> 3-甲基丁醛 (Beat S08_2!) ===
    const c3X = c2X + cw + gap;
    const c3A = C.lerp(0.28, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.22, p2)));
    ctx.save();
    ctx.globalAlpha = c3A;
    C.drawWarmCard(ctx, c3X, yTop, cw, ch, { progress: 1 });

    C.fillRoundRect(ctx, c3X + 30, 184, 224, 38, 19, "#FDF2F2", "#E8B0B0", 1.3);
    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 19px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("③ 醛类 · 醛基 (-CHO)", c3X + 142, 204);

    // 3-甲基丁醛: C4(left, down) - C3(up, Me up) - C2(down) - C1(up, =O up, H down-right)
    const L3 = 90;
    const z3 = C.buildZigzag(4, c3X + 146, 396, L3, true);
    const me3 = { x: z3.pts[1].x, y: z3.pts[1].y - L3 };
    const o3  = { x: z3.pts[3].x, y: z3.pts[3].y - L3 };
    const h3  = { x: z3.pts[3].x + z3.dx, y: z3.pts[3].y + z3.dy };

    // Crimson halo on -CHO
    if (p2 > 0.22) {
      ctx.save();
      ctx.globalAlpha *= C.easeOutCubic(C.invLerp(0.22, 0.45, p2));
      C.fillRoundRect(ctx, z3.pts[3].x - 32, o3.y - 28, z3.dx + 64, h3.y - o3.y + 56, 16, P.crimsonHalo, P.crimson, 1.8);
      ctx.restore();
    }

    C.drawChainRibbon(ctx, [z3.pts[3], z3.pts[2], z3.pts[1], z3.pts[0]], { progress: C.easeInOutCubic(C.invLerp(0.14, 0.44, p2)), color: P.oxfordBlueSoft, width: 25 });
    for (let i = 0; i < 3; i++) {
      C.drawBond(ctx, z3.pts[i], z3.pts[i + 1], { color: P.crimson, width: 4.0, progress: C.easeOutCubic(C.invLerp(0.04 + i * 0.05, 0.20 + i * 0.05, p2)) });
    }
    C.drawBond(ctx, z3.pts[1], me3, { color: P.sage, width: 4.0, progress: C.easeOutCubic(C.invLerp(0.14, 0.30, p2)) });
    C.drawBond(ctx, z3.pts[3], o3,  { order: 2, color: P.ink, width: 3.9, doubleGap: 9.5, trimEnd: 20, progress: C.easeOutCubic(C.invLerp(0.16, 0.34, p2)) });
    C.drawBond(ctx, z3.pts[3], h3,  { color: P.ink, width: 4.0, trimEnd: 20, progress: C.easeOutCubic(C.invLerp(0.20, 0.38, p2)) });
    C.drawAtomLabel(ctx, "O", o3.x, o3.y - 2, { size: 30, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.22, 0.40, p2)) });
    C.drawAtomLabel(ctx, "H", h3.x, h3.y + 3, { size: 30, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.26, 0.44, p2)) });

    // Right-to-left locants 1, 2, 3, 4 starting from C1 inside -CHO!
    const aldLocs = [
      { p: z3.pts[3], n: 1, dx: -28, dy: -22, emph: true },
      { p: z3.pts[2], n: 2, dx: 0,   dy: 28,  emph: false },
      { p: z3.pts[1], n: 3, dx: 28,  dy: -22, emph: false },
      { p: z3.pts[0], n: 4, dx: -18, dy: 22,  emph: false },
    ];
    aldLocs.forEach((al, idx) => {
      C.drawLocant(ctx, al.n, al.p.x + al.dx, al.p.y + al.dy, {
        mode: "pill",
        color: al.emph ? "#FFFFFF" : P.oxfordBlue,
        bg: al.emph ? P.crimson : P.paperCard,
        border: al.emph ? P.crimson : P.oxfordBlue,
        size: 18,
        emphasize: al.emph,
        progress: C.invLerp(0.36 + idx * 0.06, 0.50 + idx * 0.06, p2),
      });
    });

    C.fillRoundRect(ctx, c3X + 30, 526, 510, 190, 12, "#FDF2F2", P.crimson, 1.8);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 32px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("3-甲基丁醛", c3X + 285, 572);
    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 19px ${F.sans}`;
    ctx.fillText("★ 醛基碳固定为 1 号碳，省略“1-”！", c3X + 285, 622);
    ctx.fillStyle = P.ink;
    ctx.font = `600 19px ${F.sans}`;
    ctx.fillText("• 别忘了把醛基里的 C 也计入主链（共 4 碳）", c3X + 285, 658);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 17px ${F.sans}`;
    ctx.fillText("（Clayden 准则：醛基上的 H 务必画出来）", c3X + 285, 692);
    ctx.restore();

    // Bottom Summary Rule Strip
    C.drawClaydenRuleBox(
      ctx,
      72,
      770,
      1776,
      154,
      "醇 / 酮 / 醛 命名速记对照",
      [
        { text: "• 醇 (-OH) 与 酮 (>C=O)：官能团可在链中任意位置 → 必须让它占最小位号，并把位号写在母体名前（2-戊醇、2-戊酮）", weight: 600, size: 19 },
        { text: "• 醛 (-CHO)：只能位于碳链端头 → 醛基碳永远固定作 1 号碳，且必须计入主链总碳数！", weight: 700, size: 19, color: P.crimsonDark },
      ],
      { progress: C.invLerp(0.45, 0.78, p2), lineGap: 36 }
    );
  };

  // ---------------------------------------------------------------------------
  // S09: 羧酸与酯 — “酸碳作 1” 与 酯键“一刀切”动画 (2-甲基丙酸 & 丙酸乙酯)
  // ---------------------------------------------------------------------------
  SCENES.S09 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 3 · 羧酸与酯", "羧酸“酸碳作 1”，酯类认准羰基“一刀切”", 3, C.invLerp(0, 0.16, p1));

    // === LEFT CARD: 羧酸 (-COOH) -> 2-甲基丙酸 ===
    C.drawWarmCard(ctx, 72, 156, 816, 578, { progress: C.invLerp(0.02, 0.18, p1) });
    ctx.save();
    C.fillRoundRect(ctx, 106, 186, 356, 40, 20, "#FDF2F2", "#E8B0B0", 1.3);
    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("羧酸 (-COOH)：羧基碳恒为 1 号", 126, 207);

    // 2-甲基丙酸: C3(up-left) - C2(down, Me down) - C1(up, =O up, OH down-right)
    const L1 = 104;
    const z1 = C.buildZigzag(3, 336, 372, L1, false);
    const me1 = { x: z1.pts[1].x, y: z1.pts[1].y + L1 };
    const o1  = { x: z1.pts[2].x, y: z1.pts[2].y - L1 };
    const oh1 = { x: z1.pts[2].x + z1.dx, y: z1.pts[2].y + z1.dy };

    C.drawChainRibbon(ctx, [z1.pts[2], z1.pts[1], z1.pts[0]], { progress: C.easeInOutCubic(C.invLerp(0.16, 0.44, p1)), color: P.oxfordBlueSoft, width: 30 });
    C.drawBond(ctx, z1.pts[0], z1.pts[1], { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.05, 0.22, p1)) });
    C.drawBond(ctx, z1.pts[1], z1.pts[2], { color: P.crimson, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.10, 0.28, p1)) });
    C.drawBond(ctx, z1.pts[1], me1,       { color: P.sage, width: 4.4, progress: C.easeOutCubic(C.invLerp(0.16, 0.34, p1)) });
    C.drawBond(ctx, z1.pts[2], o1,  { order: 2, color: P.ink, width: 4.2, doubleGap: 10, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.16, 0.34, p1)) });
    C.drawBond(ctx, z1.pts[2], oh1, { color: P.ink, width: 4.4, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.20, 0.38, p1)) });
    C.drawAtomLabel(ctx, "O", o1.x, o1.y - 2, { size: 34, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.24, 0.42, p1)) });
    C.drawAtomLabel(ctx, "OH", oh1.x, oh1.y + 3, { size: 34, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.28, 0.46, p1)) });

    // Locants 1, 2, 3
    const acLocs = [
      { p: z1.pts[2], n: 1, dx: -32, dy: -26, emph: true },
      { p: z1.pts[1], n: 2, dx: 30,  dy: 24,  emph: false },
      { p: z1.pts[0], n: 3, dx: -24, dy: -20, emph: false },
    ];
    acLocs.forEach((al, idx) => {
      C.drawLocant(ctx, al.n, al.p.x + al.dx, al.p.y + al.dy, {
        mode: "pill",
        color: al.emph ? "#FFFFFF" : P.oxfordBlue,
        bg: al.emph ? P.crimson : P.paperCard,
        border: al.emph ? P.crimson : P.oxfordBlue,
        size: 20,
        emphasize: al.emph,
        progress: C.invLerp(0.38 + idx * 0.08, 0.56 + idx * 0.08, p1),
      });
    });

    C.drawLeaderCallout(
      ctx,
      { x: me1.x - 10, y: me1.y - 10 },
      { x: me1.x - 74, y: me1.y - 10 },
      { x: me1.x - 92, y: me1.y - 10 },
      ["2-甲基"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 20, progress: C.invLerp(0.55, 0.78, p1) }
    );

    // Result box
    const r1P = C.easeOutCubic(C.invLerp(0.62, 0.88, p1));
    ctx.globalAlpha = r1P;
    C.fillRoundRect(ctx, 108, 566, 744, 138, 12, "#FAF6EC", "#DFD3BC", 1.5);
    ctx.fillStyle = P.crimson;
    ctx.font = `700 34px ${F.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("✓  2-甲基丙酸", 480, 610);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("含羧基碳共 3 碳 → 母体为“丙酸”   |   二元酸示例：乙二酸 (HO₂C–CO₂H)", 480, 666);
    ctx.restore();

    // === RIGHT CARD: 酯 (-COOR) -> 丙酸乙酯 Animated Cleavage ===
    const rA = C.lerp(0.28, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.20, p2)));
    ctx.save();
    ctx.globalAlpha = rA;
    C.drawWarmCard(ctx, 924, 156, 924, 578, { progress: 1 });

    C.fillRoundRect(ctx, 958, 186, 466, 40, 20, P.oxfordBlueTint, P.oxfordBlueBorder, 1.3);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("酯类 (-COOR)：沿酯键一刀切 → 某酸 + 某酯", 980, 207);

    // 丙酸乙酯: C3(up) - C2(down) - C1(up, =O up) - O(down) - C1'(up) - C2'(down)
    const L2 = 90;
    const z2 = C.buildZigzag(6, 1132, 396, L2, false);
    // z2.pts[0]=C3(up), z2.pts[1]=C2(down), z2.pts[2]=C1(up), z2.pts[3]=O(down), z2.pts[4]=C1'(up), z2.pts[5]=C2'(down)
    const oCarb = { x: z2.pts[2].x, y: z2.pts[2].y - L2 };

    // Animated Left (Acyl / 丙酸) & Right (Alkoxy / 乙酯) Colored Halos!
    const cutP = C.easeOutCubic(C.invLerp(0.26, 0.56, p2));
    if (cutP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= cutP;
      const cutX = (z2.pts[2].x + z2.pts[3].x) / 2;
      // Left acyl capsule (Oxford Blue, neatly enclosing C3-C2-C1=O)
      C.fillRoundRect(ctx, 1100, 280, cutX - 1112, 200, 16, "rgba(13, 78, 139, 0.09)", P.oxfordBlue, 1.8);
      // Right alkoxy capsule (Forest Sage, neatly enclosing -O-CH2-CH3)
      C.fillRoundRect(ctx, cutX + 12, 358, 1584 - cutX, 122, 16, "rgba(42, 123, 95, 0.10)", P.sage, 1.8);

      // Animated dashed cleavage line slicing C1-O bond!
      ctx.strokeStyle = P.crimson;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([8, 7]);
      ctx.beginPath();
      ctx.moveTo(cutX, 266);
      ctx.lineTo(cutX, C.lerp(266, 496, cutP));
      ctx.stroke();
      ctx.setLineDash([]);

      C.fillRoundRect(ctx, cutX - 78, 502, 156, 32, 16, P.crimson, null);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 16px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("✂ 沿酯键切开", cutX, 519);

      // Side badges cleanly perched ABOVE each capsule (zero overlap with =O!)
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 19px ${F.sans}`;
      ctx.fillText("带 C=O 侧（3 碳）→ 丙酸", 1208, 258);
      ctx.fillStyle = P.sage;
      ctx.fillText("单键 -O- 侧（2 碳）→ 乙酯", 1482, 336);
      ctx.restore();
    }

    // Draw ester skeletal bonds
    C.drawBond(ctx, z2.pts[0], z2.pts[1], { color: P.crimson, width: 4.3, progress: C.easeOutCubic(C.invLerp(0.04, 0.18, p2)) });
    C.drawBond(ctx, z2.pts[1], z2.pts[2], { color: P.crimson, width: 4.3, progress: C.easeOutCubic(C.invLerp(0.08, 0.22, p2)) });
    C.drawBond(ctx, z2.pts[2], oCarb, { order: 2, color: P.ink, width: 4.2, doubleGap: 9.5, trimEnd: 22, progress: C.easeOutCubic(C.invLerp(0.10, 0.24, p2)) });
    C.drawBond(ctx, z2.pts[2], z2.pts[3], { color: P.ink, width: 4.3, trimEnd: 22, progress: C.easeOutCubic(C.invLerp(0.12, 0.26, p2)) });
    C.drawBond(ctx, z2.pts[3], z2.pts[4], { color: P.ink, width: 4.3, trimStart: 22, progress: C.easeOutCubic(C.invLerp(0.16, 0.30, p2)) });
    C.drawBond(ctx, z2.pts[4], z2.pts[5], { color: P.sage, width: 4.3, progress: C.easeOutCubic(C.invLerp(0.20, 0.34, p2)) });

    C.drawAtomLabel(ctx, "O", oCarb.x, oCarb.y - 2, { size: 32, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.16, 0.30, p2)) });
    C.drawAtomLabel(ctx, "O", z2.pts[3].x, z2.pts[3].y + 2, { size: 32, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.18, 0.32, p2)) });

    // Carbon count tiny numbers on each side
    if (p2 > 0.42) {
      const nA = C.invLerp(0.42, 0.65, p2);
      C.drawLocant(ctx, 3, z2.pts[0].x - 16, z2.pts[0].y - 20, { mode: "text", color: P.oxfordBlue, size: 19, progress: nA });
      C.drawLocant(ctx, 2, z2.pts[1].x, z2.pts[1].y + 24, { mode: "text", color: P.oxfordBlue, size: 19, progress: nA });
      C.drawLocant(ctx, 1, z2.pts[2].x - 24, z2.pts[2].y - 18, { mode: "text", color: P.oxfordBlue, size: 19, progress: nA });
      C.drawLocant(ctx, "1'", z2.pts[4].x, z2.pts[4].y - 22, { mode: "text", color: P.sage, size: 19, progress: nA });
      C.drawLocant(ctx, "2'", z2.pts[5].x + 18, z2.pts[5].y + 20, { mode: "text", color: P.sage, size: 19, progress: nA });
    }

    // Modular Ester Result
    const erP = C.easeOutBack(C.invLerp(0.60, 0.84, p2));
    if (erP > 0.01) {
      ctx.save();
      ctx.globalAlpha = C.clamp01(erP);
      C.fillRoundRect(ctx, 960, 566, 232, 138, 12, P.oxfordBlueTint, P.oxfordBlueBorder, 1.8);
      ctx.fillStyle = P.oxfordBlue;
      ctx.font = `700 32px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("丙酸", 1076, 622);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 17px ${F.sans}`;
      ctx.fillText("酰基侧 (3C)", 1076, 666);

      ctx.fillStyle = P.inkMuted;
      ctx.font = `700 30px ${F.sans}`;
      ctx.fillText("+", 1212, 635);

      C.fillRoundRect(ctx, 1232, 566, 232, 138, 12, P.sageLight, P.sageBorder, 1.8);
      ctx.fillStyle = P.sage;
      ctx.font = `700 32px ${F.sans}`;
      ctx.fillText("乙酯", 1348, 622);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 17px ${F.sans}`;
      ctx.fillText("醇氧基侧 (2C)", 1348, 666);

      ctx.fillStyle = P.crimson;
      ctx.font = `700 30px ${F.sans}`;
      ctx.fillText("=", 1484, 635);

      C.fillRoundRect(ctx, 1506, 566, 304, 138, 14, "#FDF2F2", P.crimson, 2.2);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 38px ${F.sans}`;
      ctx.fillText("丙酸乙酯", 1658, 622);
      ctx.fillStyle = P.inkSub;
      ctx.font = `500 17px ${F.sans}`;
      ctx.fillText("先读某酸，后读某酯", 1658, 666);
      ctx.restore();
    }
    ctx.restore();

    // Bottom Olive-Gold Warning Banner
    const wP = C.easeOutCubic(C.invLerp(0.70, 0.92, p2));
    if (wP > 0.01) {
      ctx.save();
      ctx.globalAlpha = wP;
      C.fillRoundRect(ctx, 72, 760, 1776, 162, 14, P.oliveWrongBg, P.oliveWrongBorder, 1.6);
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `700 24px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("×  高频失分陷阱：切错方向把“丙酸乙酯”读成“乙酸丙酯”！", 112, 810);
      ctx.fillStyle = P.crimsonDark;
      ctx.font = `700 24px ${F.sans}`;
      ctx.fillText("✓  绝对不会错的方法：先盯住 C=O 双键——连着羰基的一边永远叫“某酸”，只连单键氧的一边叫“某酯”！", 112, 868);
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S10: 多官能团优先级阶梯 (Warm Style B Edition: 3-羟基丁酸)
  // ---------------------------------------------------------------------------
  SCENES.S10 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 3 · 官能团优先级", "多官能团同场竞技：按优先顺序定主官能团与后缀", 3, C.invLerp(0, 0.16, p1));

    // Left Warm Workbench Card: 3-羟基丁酸
    C.drawWarmCard(ctx, 72, 156, 1108, 558, { progress: C.invLerp(0.02, 0.18, p1) });

    C.fillRoundRect(ctx, 106, 186, 404, 40, 20, "#FAF4E6", "#DECFAF", 1.2);
    ctx.fillStyle = "#6B4E24";
    ctx.font = `700 18px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("示范分子：同时含 羧基 (-COOH) 与 羟基 (-OH)", 128, 207);

    // 3-羟基丁酸 exact 120° geometry
    const L = 122;
    const { pts, dx, dy } = C.buildZigzag(4, 378, 458, L, true);
    const c3OH = { x: pts[1].x, y: pts[1].y - L };
    const c1O  = { x: pts[3].x, y: pts[3].y - L };
    const c1OH = { x: pts[3].x + dx, y: pts[3].y + dy };

    const scanP = C.easeOutCubic(C.invLerp(0.45, 0.78, p1));
    if (scanP > 0.01) {
      ctx.save();
      ctx.globalAlpha = scanP;
      C.fillRoundRect(ctx, pts[3].x - 44, c1O.y - 46, dx + 132, c1OH.y - c1O.y + 84, 20, P.crimsonHalo, P.crimson, 2.0);
      C.fillRoundRect(ctx, c3OH.x - 46, c3OH.y - 46, 112, L + 62, 20, P.tealSoft, P.teal, 1.8);

      C.fillRoundRect(ctx, pts[3].x + 28, c1O.y - 66, 178, 34, 17, P.crimson, null);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 17px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("★ 主官能团 · 羧基", pts[3].x + 117, c1O.y - 48);

      C.fillRoundRect(ctx, c3OH.x - 98, c3OH.y - 66, 180, 34, 17, P.teal, null);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("降为取代基 · 羟基", c3OH.x - 8, c3OH.y - 48);
      ctx.restore();
    }

    // Chain ribbon right-to-left from C1
    const chP = C.invLerp(0.06, 0.38, p2);
    if (chP > 0.01) {
      C.drawChainRibbon(ctx, [pts[3], pts[2], pts[1], pts[0]], { progress: C.easeInOutCubic(chP), color: P.oxfordBlueSoft, width: 32 });
    }

    for (let i = 0; i < 3; i++) {
      C.drawBond(ctx, pts[i], pts[i + 1], { color: P.crimson, width: 4.6, progress: C.easeOutCubic(C.invLerp(0.05 + i * 0.08, 0.22 + i * 0.08, p1)) });
    }
    C.drawBond(ctx, pts[1], c3OH, { color: P.ink, width: 4.6, trimEnd: 26, progress: C.easeOutCubic(C.invLerp(0.18, 0.34, p1)) });
    C.drawAtomLabel(ctx, "OH", c3OH.x, c3OH.y - 2, { size: 38, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.24, 0.40, p1)) });
    C.drawBond(ctx, pts[3], c1O, { order: 2, color: P.ink, width: 4.4, doubleGap: 11.5, trimEnd: 26, progress: C.easeOutCubic(C.invLerp(0.22, 0.38, p1)) });
    C.drawAtomLabel(ctx, "O", c1O.x, c1O.y - 2, { size: 38, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.28, 0.44, p1)) });
    C.drawBond(ctx, pts[3], c1OH, { color: P.ink, width: 4.6, trimEnd: 26, progress: C.easeOutCubic(C.invLerp(0.26, 0.42, p1)) });
    C.drawAtomLabel(ctx, "OH", c1OH.x, c1OH.y + 4, { size: 38, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.32, 0.48, p1)) });

    // Locants 1..4 (4 cleanly ABOVE C4!)
    const cLocs = [
      { pt: pts[3], num: 1, dx: -36, dy: -28, bg: P.crimson, fg: "#FFFFFF", bd: P.crimson, emph: true },
      { pt: pts[2], num: 2, dx: 0,   dy: 38,  bg: P.paperCard, fg: P.oxfordBlue, bd: P.oxfordBlue, emph: false },
      { pt: pts[1], num: 3, dx: 36,  dy: -28, bg: P.teal, fg: "#FFFFFF", bd: P.teal, emph: true },
      { pt: pts[0], num: 4, dx: -6,  dy: -38, bg: P.paperCard, fg: P.oxfordBlue, bd: P.oxfordBlue, emph: false },
    ];
    cLocs.forEach((cl, idx) => {
      C.drawLocant(ctx, cl.num, cl.pt.x + cl.dx, cl.pt.y + cl.dy, {
        mode: "circle",
        bg: cl.bg,
        color: cl.fg,
        border: cl.bd,
        size: 22,
        emphasize: cl.emph,
        progress: C.invLerp(0.08 + idx * 0.08, 0.24 + idx * 0.08, p2),
      });
    });

    C.drawLeaderCallout(
      ctx,
      { x: pts[3].x - 10, y: pts[3].y + 24 },
      { x: pts[3].x + 24, y: pts[3].y + 132 },
      { x: pts[3].x + 48, y: pts[3].y + 132 },
      ["羧基碳固定为 1 号碳！", "主链总共 4 碳 → 母体为“丁酸”"],
      { align: "left", color: P.crimsonDark, lineColor: P.crimson, fontSize: 20, progress: C.invLerp(0.22, 0.50, p2) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: pts[0].x - 12, y: pts[0].y + 12 },
      { x: pts[0].x - 74, y: pts[0].y + 84 },
      { x: pts[0].x - 96, y: pts[0].y + 84 },
      ["4 号端碳 (-CH₃)"],
      { align: "right", color: P.inkSub, lineColor: "#94A3B8", fontSize: 19, progress: C.invLerp(0.30, 0.56, p2) }
    );

    // Right Warm Card: High-School Priority Ladder + 9-Character Mnemonic ("羧醛醇，氨烯苯，甲卤硝")
    C.drawWarmCard(ctx, 1214, 156, 634, 558, { progress: C.invLerp(0.08, 0.30, p1) });
    ctx.save();
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 24px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("高中官能团优先顺序阶梯", 1246, 192);

    // Signature 9-Character Mnemonic Banner: 羧醛醇，氨烯苯，甲卤硝
    const mnP = C.easeOutBack(C.invLerp(0.16, 0.42, p1));
    ctx.save();
    ctx.globalAlpha *= C.clamp01(mnP);
    C.fillRoundRect(ctx, 1246, 214, 570, 56, 12, P.ruleYellow, P.ruleYellowBorder, 1.8);
    ctx.fillStyle = "#7D4D12";
    ctx.font = `700 18px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.fillText("九字速记：", 1264, 243);

    // Three color-coded rhythm triplets: 羧醛醇 · 氨烯苯 · 甲卤硝
    const trips = [
      { x: 1364, w: 122, txt: "羧 醛 醇", col: P.crimsonDark, bg: "#FDF2F2", bd: "#EBB4B4" },
      { x: 1516, w: 122, txt: "氨 烯 苯", col: P.oxfordBlue,  bg: P.oxfordBlueTint, bd: P.oxfordBlueBorder },
      { x: 1668, w: 122, txt: "甲 卤 硝", col: P.sage,        bg: P.sageLight, bd: P.sageBorder },
    ];
    trips.forEach((tp, idx) => {
      C.fillRoundRect(ctx, tp.x, 224, tp.w, 36, 9, tp.bg, tp.bd, 1.4);
      ctx.fillStyle = tp.col;
      ctx.font = `700 22px ${F.serif}`;
      ctx.textAlign = "center";
      ctx.fillText(tp.txt, tp.x + tp.w / 2, 243);
      if (idx < 2) {
        ctx.fillStyle = "#9C6B28";
        ctx.font = `700 20px ${F.sans}`;
        ctx.fillText("›", tp.x + tp.w + 15, 243);
      }
    });
    ctx.restore();

    const tiers = [
      { rank: "羧", name: "羧基 / 酯基", formula: "-COOH · -COOR", suffix: "后缀：某酸 / 某酯", role: "win" },
      { rank: "醛", name: "醛基 / 酮羰基", formula: "-CHO · >C=O",  suffix: "后缀：某醛 / 某酮", role: "dim" },
      { rank: "醇", name: "羟基（醇/酚）", formula: "-OH",          suffix: "前缀：羟基 / 后缀：醇", role: "sub" },
      { rank: "氨", name: "氨基（胺）",   formula: "-NH₂",         suffix: "后缀：某胺 / 前缀：氨基", role: "dim" },
      { rank: "烯", name: "烯炔 / 苯环",  formula: "C=C · C≡C · Ph", suffix: "烯/炔 · 苯基", role: "dim" },
      { rank: "甲", name: "甲(烷) / 卤 / 硝", formula: "-R · -X · -NO₂", suffix: "一律作前缀取代基", role: "dim" },
    ];
    const hiP = C.easeOutCubic(C.invLerp(0.45, 0.80, p1));
    tiers.forEach((tr, idx) => {
      const ry = 286 + idx * 68;
      const rh = 58;
      let bg = "#FAF7F0", bd = "#E0D6C3", badgeBg = "#D5C8B0", badgeFg = "#4A3B23", nameCol = "#334155", alpha = 1;
      if (tr.role === "win" && hiP > 0.05) {
        bg = "#FDF2F2"; bd = P.crimson; badgeBg = P.crimson; badgeFg = "#FFFFFF"; nameCol = P.crimsonDark;
      } else if (tr.role === "sub" && hiP > 0.05) {
        bg = P.tealLight; bd = P.teal; badgeBg = P.teal; badgeFg = "#FFFFFF"; nameCol = P.teal;
      } else if (hiP > 0.05) {
        alpha = C.lerp(1.0, 0.50, hiP);
      }
      ctx.save();
      ctx.globalAlpha *= alpha;
      C.fillRoundRect(ctx, 1246, ry, 570, rh, 10, bg, bd, tr.role === "dim" ? 1.2 : 2.0);

      // Character badge
      ctx.beginPath();
      ctx.arc(1276, ry + rh / 2, 17, 0, Math.PI * 2);
      ctx.fillStyle = badgeBg;
      ctx.fill();
      ctx.fillStyle = badgeFg;
      ctx.font = `700 18px ${F.serif}`;
      ctx.textAlign = "center";
      ctx.fillText(tr.rank, 1276, ry + rh / 2 + 1);

      ctx.fillStyle = nameCol;
      ctx.font = `700 20px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.fillText(tr.name, 1304, ry + rh / 2 + 1);

      ctx.fillStyle = P.inkSub;
      ctx.font = `600 16px ${F.atom}`;
      const fX = idx === 5 ? 1474 : idx === 2 ? 1458 : 1446;
      ctx.fillText(tr.formula, fX, ry + rh / 2 + 1);

      ctx.textAlign = "right";
      if (tr.role === "win" && hiP > 0.4) {
        ctx.fillStyle = P.crimson;
        ctx.font = `700 18px ${F.sans}`;
        ctx.fillText("★ 胜出 → 后缀“酸”", 1800, ry + rh / 2 + 1);
      } else if (tr.role === "sub" && hiP > 0.4) {
        ctx.fillStyle = P.teal;
        ctx.font = `700 18px ${F.sans}`;
        ctx.fillText("降级 → 前缀“羟基”", 1800, ry + rh / 2 + 1);
      } else {
        ctx.fillStyle = P.inkMuted;
        ctx.font = `500 16px ${F.sans}`;
        ctx.fillText(tr.suffix, 1800, ry + rh / 2 + 1);
      }
      ctx.restore();
    });
    ctx.restore();

    // Bottom Modular Builder
    const bP = C.easeOutCubic(C.invLerp(0.32, 0.56, p2));
    if (bP > 0.01) {
      C.drawWarmCard(ctx, 72, 742, 1776, 180, { progress: bP });
      ctx.save();
      ctx.globalAlpha = bP;
      ctx.fillStyle = "#6B4E24";
      ctx.font = `700 21px ${F.sans}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("模块化名称组装   ·   同理延伸：双键 + 羟基 → 醇优先（3-丁烯-1-醇）", 106, 774);

      const mods = [
        { x: 106, w: 300, label: "① 前缀取代基", val: "3-羟基", sub: "C3 上的 -OH", col: P.teal, bg: P.tealLight, bd: P.tealBorder },
        { x: 452, w: 260, label: "② 母体骨架", val: "丁", sub: "含羧基碳共 4 碳", col: P.oxfordBlue, bg: P.oxfordBlueTint, bd: P.oxfordBlueBorder },
        { x: 758, w: 260, label: "③ 主官能团", val: "酸", sub: "C1 羧基 (-COOH)", col: P.crimson, bg: "#FDF2F2", bd: "#EBB4B4" },
      ];
      mods.forEach((m, idx) => {
        const mp = C.easeOutBack(C.invLerp(0.36 + idx * 0.10, 0.54 + idx * 0.10, p2));
        ctx.save();
        ctx.globalAlpha = C.clamp01(mp);
        C.fillRoundRect(ctx, m.x, 800, m.w, 96, 12, m.bg, m.bd, 1.8);
        ctx.fillStyle = P.inkSub;
        ctx.font = `600 16px ${F.sans}`;
        ctx.textAlign = "center";
        ctx.fillText(m.label, m.x + m.w / 2, 822);
        ctx.fillStyle = m.col;
        ctx.font = `700 34px ${F.sans}`;
        ctx.fillText(m.val, m.x + m.w / 2, 858);
        ctx.fillStyle = P.inkMuted;
        ctx.font = `500 15px ${F.sans}`;
        ctx.fillText(m.sub, m.x + m.w / 2, 885);
        ctx.restore();
        if (idx < 2) {
          ctx.fillStyle = P.inkMuted;
          ctx.font = `700 28px ${F.sans}`;
          ctx.textAlign = "center";
          ctx.fillText("+", m.x + m.w + 23, 848);
        }
      });

      const finP = C.easeOutBack(C.invLerp(0.58, 0.80, p2));
      ctx.save();
      ctx.globalAlpha = C.clamp01(finP);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 32px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("=", 1058, 848);
      C.fillRoundRect(ctx, 1098, 798, 712, 100, 14, "#FDF2F2", P.crimson, 2.4);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 44px ${F.sans}`;
      ctx.fillText("3-羟基丁酸", 1454, 838);
      ctx.fillStyle = P.inkSub;
      ctx.font = `500 18px ${F.sans}`;
      ctx.fillText("高优官能团定后缀与 1 号碳，其余官能团降级写前缀", 1454, 876);
      ctx.restore();
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S11: 苯的同系物与取代苯 — 邻/间/对、TNT、对甲基苯酚
  // ---------------------------------------------------------------------------
  SCENES.S11 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 4 · 取代苯命名", "苯环编号与“邻、间、对”：特征母体锁定 1 号碳", 4, C.invLerp(0, 0.16, p1));

    // === TOP ROW: 二甲苯三兄弟 (邻 / 间 / 对) ===
    C.drawWarmCard(ctx, 72, 154, 1776, 374, { progress: C.invLerp(0.02, 0.18, p1) });
    ctx.save();
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 23px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("二取代苯的两种命名体系：数字位号（1,2 / 1,3 / 1,4）  ⇄  习惯词头（邻 / 间 / 对）", 110, 192);

    const xylenes = [
      { cx: 360, v2: 1, sys: "1,2-二甲苯", trad: "邻二甲苯 (o-)", note: "相邻碳位（1, 2）", col: P.crimson },
      { cx: 960, v2: 2, sys: "1,3-二甲苯", trad: "间二甲苯 (m-)", note: "间隔一碳（1, 3）", col: P.oxfordBlue },
      { cx: 1560, v2: 3, sys: "1,4-二甲苯", trad: "对二甲苯 (p-)", note: "正对位置（1, 4）", col: P.sage },
    ];
    xylenes.forEach((xy, idx) => {
      const xp = C.easeOutCubic(C.invLerp(0.10 + idx * 0.16, 0.36 + idx * 0.16, p1));
      if (xp <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = xp;
      C.fillRoundRect(ctx, xy.cx - 252, 222, 504, 282, 12, "#FAF7F0", "#E0D6C3", 1.4);

      const cy = 336, R = 64;
      const verts = C.drawBenzeneRing(ctx, xy.cx - 94, cy, R, { color: P.crimson, width: 3.4, progress: C.invLerp(0.14 + idx * 0.16, 0.44 + idx * 0.16, p1) });

      // Methyl sticks at vertex 0 (top) and vertex xy.v2
      const stickLen = 42;
      const m1 = { x: verts[0].x + verts[0].ux * stickLen, y: verts[0].y + verts[0].uy * stickLen };
      const m2 = { x: verts[xy.v2].x + verts[xy.v2].ux * stickLen, y: verts[xy.v2].y + verts[xy.v2].uy * stickLen };
      const sp = C.easeOutCubic(C.invLerp(0.28 + idx * 0.16, 0.50 + idx * 0.16, p1));
      C.drawBond(ctx, verts[0], m1, { color: P.sage, width: 3.8, progress: sp });
      C.drawBond(ctx, verts[xy.v2], m2, { color: P.sage, width: 3.8, progress: sp });

      // Locant numbers around ring (1..6 inside/near vertices)
      const locP = C.invLerp(0.42 + idx * 0.14, 0.64 + idx * 0.14, p1);
      for (let k = 0; k < 6; k++) {
        const isSub = k === 0 || k === xy.v2;
        const rx = xy.cx - 94 + (R - 20) * verts[k].ux;
        const ry = cy + (R - 20) * verts[k].uy;
        C.drawLocant(ctx, k + 1, rx, ry, {
          mode: isSub ? "pill" : "text",
          color: isSub ? "#FFFFFF" : P.inkMuted,
          bg: isSub ? xy.col : "transparent",
          border: xy.col,
          size: isSub ? 15 : 14,
          progress: locP,
        });
      }

      // Labels on right half of mini card
      const tx = xy.cx + 122;
      ctx.fillStyle = xy.col;
      ctx.font = `700 28px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText(xy.sys, tx, 304);
      ctx.fillStyle = P.ink;
      ctx.font = `700 24px ${F.sans}`;
      ctx.fillText(xy.trad, tx, 352);
      ctx.fillStyle = P.inkSub;
      ctx.font = `500 18px ${F.sans}`;
      ctx.fillText(xy.note, tx, 396);
      ctx.restore();
    });
    ctx.restore();

    // === BOTTOM ROW: TNT + 对甲基苯酚 + 母体优先级 (Beat S11_2!) ===
    const bA = C.lerp(0.25, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.22, p2)));
    ctx.save();
    ctx.globalAlpha = bA;

    // Bottom Left: 2,4,6-三硝基甲苯 (TNT — Clayden p. 30!)
    C.drawWarmCard(ctx, 72, 554, 710, 368, { progress: 1 });
    ctx.fillStyle = P.crimsonDark;
    ctx.font = `700 22px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("经典多取代苯：TNT 炸药（以甲苯为母体）", 106, 592);

    const tntCx = 274, tntCy = 758, tntR = 66;
    const tv = C.drawBenzeneRing(ctx, tntCx, tntCy, tntR, { color: P.crimson, width: 3.6, progress: C.invLerp(0.06, 0.32, p2) });
    const tStick = 46;
    const tMe = { x: tv[0].x, y: tv[0].y - tStick };
    const tN2 = { x: tv[1].x + tv[1].ux * tStick, y: tv[1].y + tv[1].uy * tStick };
    const tN4 = { x: tv[3].x + tv[3].ux * tStick, y: tv[3].y + tv[3].uy * tStick };
    const tN6 = { x: tv[5].x + tv[5].ux * tStick, y: tv[5].y + tv[5].uy * tStick };

    const tbP = C.easeOutCubic(C.invLerp(0.16, 0.42, p2));
    C.drawBond(ctx, tv[0], tMe, { color: P.sage, width: 3.8, progress: tbP });
    C.drawAtomLabel(ctx, "CH3", tMe.x, tMe.y - 16, { size: 22, color: P.sage, alpha: tbP });

    C.drawBond(ctx, tv[1], tN2, { color: P.ink, width: 3.6, trimEnd: 16, progress: tbP });
    C.drawAtomLabel(ctx, "NO2", tN2.x + 2, tN2.y - 4, { size: 23, color: P.ink, anchor: "first-char", alpha: tbP });

    C.drawBond(ctx, tv[3], tN4, { color: P.ink, width: 3.6, trimEnd: 16, progress: tbP });
    C.drawAtomLabel(ctx, "NO2", tN4.x, tN4.y + 8, { size: 23, color: P.ink, anchor: "center", alpha: tbP });

    C.drawBond(ctx, tv[5], tN6, { color: P.ink, width: 3.6, trimEnd: 16, progress: tbP });
    C.drawAtomLabel(ctx, "O2N", tN6.x - 2, tN6.y - 4, { size: 23, color: P.ink, anchor: "last-char", alpha: tbP });

    // Ring locants 1..6 inside TNT ring
    for (let k = 0; k < 6; k++) {
      const emph = k === 0 || k === 1 || k === 3 || k === 5;
      C.drawLocant(ctx, k + 1, tntCx + (tntR - 20) * tv[k].ux, tntCy + (tntR - 20) * tv[k].uy, {
        mode: emph ? "pill" : "text",
        color: emph ? "#FFFFFF" : P.inkMuted,
        bg: k === 0 ? P.sage : P.crimson,
        border: k === 0 ? P.sage : P.crimson,
        size: 15,
        progress: C.invLerp(0.32 + k * 0.04, 0.48 + k * 0.04, p2),
      });
    }

    // TNT Name Info on Right of TNT Card
    ctx.fillStyle = P.crimson;
    ctx.font = `700 28px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.fillText("2,4,6-三硝基甲苯", 476, 686);
    ctx.fillStyle = P.inkSub;
    ctx.font = `600 18px ${F.sans}`;
    ctx.fillText("• 甲基所在碳定为 1 号碳", 476, 738);
    ctx.fillText("• 三个硝基处于 2, 4, 6 位", 476, 774);
    ctx.fillText("• 英文缩写即 TNT", 476, 810);

    // Bottom Center: 对甲基苯酚 (4-甲基苯酚)
    C.drawWarmCard(ctx, 814, 554, 542, 368, { progress: 1 });
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 22px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.fillText("酚羟基优先：苯酚作母体", 848, 592);

    const phCx = 970, phCy = 758, phR = 64;
    const pv = C.drawBenzeneRing(ctx, phCx, phCy, phR, { color: P.crimson, width: 3.6, progress: C.invLerp(0.35, 0.58, p2) });
    const pOH = { x: pv[0].x, y: pv[0].y - 44 };
    const pMe = { x: pv[3].x, y: pv[3].y + 44 };
    const pp = C.easeOutCubic(C.invLerp(0.45, 0.68, p2));
    C.drawBond(ctx, pv[0], pOH, { color: P.ink, width: 3.8, trimEnd: 18, progress: pp });
    C.drawAtomLabel(ctx, "OH", pOH.x, pOH.y - 4, { size: 26, color: P.ink, anchor: "first-char", alpha: pp });
    C.drawBond(ctx, pv[3], pMe, { color: P.sage, width: 3.8, progress: pp });
    C.drawAtomLabel(ctx, "CH3", pMe.x, pMe.y + 18, { size: 22, color: P.sage, alpha: pp });

    C.drawLocant(ctx, 1, phCx, phCy - phR + 20, { mode: "pill", color: "#FFFFFF", bg: P.crimson, border: P.crimson, size: 15, progress: C.invLerp(0.55, 0.74, p2) });
    C.drawLocant(ctx, 4, phCx, phCy + phR - 20, { mode: "pill", color: "#FFFFFF", bg: P.sage, border: P.sage, size: 15, progress: C.invLerp(0.62, 0.80, p2) });

    ctx.fillStyle = P.crimson;
    ctx.font = `700 28px ${F.sans}`;
    ctx.fillText("对甲基苯酚", 1104, 694);
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 22px ${F.sans}`;
    ctx.fillText("（4-甲基苯酚）", 1104, 738);
    ctx.fillStyle = P.inkSub;
    ctx.font = `500 18px ${F.sans}`;
    ctx.fillText("-OH 优先于 -CH₃，", 1104, 788);
    ctx.fillText("故以苯酚为母体，", 1104, 820);
    ctx.fillText("OH 碳自动为 1 号！", 1104, 852);

    // Bottom Right: Mint-Sage Clayden Margin Box
    C.drawClaydenMarginBox(
      ctx,
      1388,
      554,
      460,
      368,
      [
        "取代苯母体优先级（套用九字口诀）：",
        { text: "  「羧醛醇，氨烯苯，甲卤硝」", weight: 700, color: P.crimsonDark, size: 19 },
        "  苯甲酸 (-COOH)",
        "      ↓  高于",
        "  苯酚 (-OH)",
        "      ↓  高于",
        "  甲苯 (-CH₃)",
        "      ↓  高于",
        "  卤代苯 / 硝基苯",
        "",
        { text: "高优基团所在碳恒为 1 号！", weight: 700, color: P.sage, size: 19 },
      ],
      { progress: C.invLerp(0.55, 0.84, p2), fontSize: 18, lineGap: 29 }
    );
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // S12: 高考易错实战 ① & ②（带 3 秒思考倒计时 + 揭晓！）
  // ---------------------------------------------------------------------------
  SCENES.S12 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 5 · 实战演练 (1/2)", "高考易错实战 ① & ②：先想 3 秒，再看动画揭晓！", 5, C.invLerp(0, 0.14, p1));

    // === QUIZ 1 (LEFT CARD): 假“2-乙基丁烷” -> 真 3-甲基戊烷 ===
    C.drawWarmCard(ctx, 72, 156, 872, 768, { progress: C.invLerp(0.02, 0.16, p1) });

    C.fillRoundRect(ctx, 106, 186, 332, 42, 21, P.ochreBg, P.ochreBorder, 1.4);
    ctx.fillStyle = P.ochre;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("实战 ①：它叫“2-乙基丁烷”吗？", 128, 208);

    // Countdown Ring during 0.08..0.42 of Beat 1
    const q1Reveal = C.invLerp(0.44, 0.62, p1);
    if (p1 < 0.44) {
      const cdP = C.invLerp(0.06, 0.44, p1);
      const sec = Math.max(1, Math.ceil((1 - cdP) * 3));
      C.drawCountdownRing(ctx, 868, 214, 34, cdP, String(sec));
    } else {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(q1Reveal);
      C.fillRoundRect(ctx, 774, 186, 134, 42, 21, P.sageLight, P.sageBorder, 1.5);
      ctx.fillStyle = P.sage;
      ctx.font = `700 19px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("✓ 已揭晓", 841, 208);
      ctx.restore();
    }

    // Geometry: misleading horizontal 4C (C_a up - C_b down - C_c up - C_d down) with Et hanging down-left from C_b!
    const L1 = 104;
    const z1 = C.buildZigzag(4, 358, 304, L1, false);
    const e1 = { x: z1.pts[1].x, y: z1.pts[1].y + L1 };
    const e2 = { x: z1.pts[1].x - z1.dx, y: z1.pts[1].y + L1 + z1.dy };

    // Winning bent 5-carbon chain ribbon: e2 -> e1 -> z1.pts[1] -> z1.pts[2] -> z1.pts[3]
    if (q1Reveal > 0.01) {
      C.drawChainRibbon(ctx, [e2, e1, z1.pts[1], z1.pts[2], z1.pts[3]], {
        progress: C.easeInOutCubic(q1Reveal),
        color: P.oxfordBlueSoft,
        width: 32,
      });
    }

    // Bonds
    const mCol = q1Reveal > 0.4 ? P.sage : P.crimson;
    C.drawBond(ctx, z1.pts[0], z1.pts[1], { color: mCol, width: 4.5 });
    C.drawBond(ctx, z1.pts[1], z1.pts[2], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z1.pts[2], z1.pts[3], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z1.pts[1], e1,        { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, e1, e2,               { color: P.crimson, width: 4.5 });

    // Locants 1..5 along the bent chain!
    const b1Pts = [
      { p: e2,        dx: -24, dy: 20,  emph: false },
      { p: e1,        dx: 28,  dy: 14,  emph: false },
      { p: z1.pts[1], dx: 0,   dy: -34, emph: true },
      { p: z1.pts[2], dx: 0,   dy: -34, emph: false },
      { p: z1.pts[3], dx: 24,  dy: 20,  emph: false },
    ];
    b1Pts.forEach((bp, idx) => {
      C.drawLocant(ctx, idx + 1, bp.p.x + bp.dx, bp.p.y + bp.dy, {
        mode: "pill",
        color: bp.emph ? "#FFFFFF" : P.oxfordBlue,
        bg: bp.emph ? P.crimson : P.paperCard,
        border: bp.emph ? P.crimson : P.oxfordBlue,
        size: 19,
        emphasize: bp.emph,
        progress: C.invLerp(0.50 + idx * 0.06, 0.64 + idx * 0.06, p1),
      });
    });

    C.drawLeaderCallout(
      ctx,
      { x: z1.pts[0].x - 10, y: z1.pts[0].y },
      { x: z1.pts[0].x - 74, y: z1.pts[0].y },
      { x: z1.pts[0].x - 90, y: z1.pts[0].y },
      ["其实它只是 3-甲基！"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 19, progress: C.invLerp(0.64, 0.84, p1) }
    );

    // Reveal boxes inside Quiz 1
    if (q1Reveal > 0.05) {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.52, 0.74, p1));
      C.fillRoundRect(ctx, 108, 578, 798, 102, 12, P.oliveWrongBg, P.oliveWrongBorder, 1.4);
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `700 23px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("×  2-乙基丁烷（绝对不存在的名字！）", 507, 612);
      ctx.font = `500 18px ${F.sans}`;
      ctx.fillText("2 号碳上连乙基一定能把主链拉长到 5 个碳！", 507, 650);

      C.fillRoundRect(ctx, 108, 706, 798, 180, 14, "#FDF2F2", P.crimson, 2.2);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 42px ${F.sans}`;
      ctx.fillText("✓  3-甲基戊烷", 507, 768);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 19px ${F.sans}`;
      ctx.fillText("避坑口诀：主链常拐弯，2 号位绝不会出现乙基！", 507, 836);
      ctx.restore();
    }

    // === QUIZ 2 (RIGHT CARD): 4-甲基-2-戊烯 (Beat S12_2!) ===
    const rA = C.lerp(0.28, 1.0, C.easeOutCubic(C.invLerp(0.0, 0.18, p2)));
    ctx.save();
    ctx.globalAlpha = rA;
    C.drawWarmCard(ctx, 976, 156, 872, 768, { progress: 1 });

    C.fillRoundRect(ctx, 1010, 186, 376, 42, 21, P.ochreBg, P.ochreBorder, 1.4);
    ctx.fillStyle = P.ochre;
    ctx.font = `700 20px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("实战 ②：从左端编还是从右端编？", 1032, 208);

    const q2Reveal = C.invLerp(0.44, 0.62, p2);
    if (p2 > 0.01 && p2 < 0.44) {
      const cdP = C.invLerp(0.04, 0.44, p2);
      const sec = Math.max(1, Math.ceil((1 - cdP) * 3));
      C.drawCountdownRing(ctx, 1772, 214, 34, cdP, String(sec));
    } else if (p2 >= 0.44) {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(q2Reveal);
      C.fillRoundRect(ctx, 1678, 186, 134, 42, 21, P.sageLight, P.sageBorder, 1.5);
      ctx.fillStyle = P.sage;
      ctx.font = `700 19px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("✓ 已揭晓", 1745, 208);
      ctx.restore();
    }

    // 4-甲基-2-戊烯: C5(down, left) - C4(up, Me up) - C3(down) == C2(up) - C1(down, right)
    const L2 = 104;
    const z2 = C.buildZigzag(5, 1230, 392, L2, true);
    const q2Me = { x: z2.pts[1].x, y: z2.pts[1].y - L2 };

    if (q2Reveal > 0.01) {
      C.drawChainRibbon(ctx, [z2.pts[4], z2.pts[3], z2.pts[2], z2.pts[1], z2.pts[0]], {
        progress: C.easeInOutCubic(q2Reveal),
        color: P.oxfordBlueSoft,
        width: 32,
      });
    }

    C.drawBond(ctx, z2.pts[0], z2.pts[1], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z2.pts[1], z2.pts[2], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z2.pts[2], z2.pts[3], { order: 2, color: P.crimson, width: 4.5, doubleGap: 10.5 });
    C.drawBond(ctx, z2.pts[3], z2.pts[4], { color: P.crimson, width: 4.5 });
    C.drawBond(ctx, z2.pts[1], q2Me,      { color: P.sage, width: 4.5 });

    // Right-to-left locants 1..5!
    const b2Pts = [
      { p: z2.pts[4], dx: 22,  dy: 22,  emph: false },
      { p: z2.pts[3], dx: 0,   dy: -34, emph: true },
      { p: z2.pts[2], dx: 0,   dy: 34,  emph: true },
      { p: z2.pts[1], dx: 30,  dy: -24, emph: false },
      { p: z2.pts[0], dx: -22, dy: 22,  emph: false },
    ];
    b2Pts.forEach((bp, idx) => {
      C.drawLocant(ctx, idx + 1, bp.p.x + bp.dx, bp.p.y + bp.dy, {
        mode: "pill",
        color: bp.emph ? "#FFFFFF" : P.oxfordBlue,
        bg: bp.emph ? P.crimson : P.paperCard,
        border: bp.emph ? P.crimson : P.oxfordBlue,
        size: 19,
        emphasize: bp.emph,
        progress: C.invLerp(0.50 + idx * 0.06, 0.64 + idx * 0.06, p2),
      });
    });

    if (q2Reveal > 0.05) {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.52, 0.74, p2));
      C.fillRoundRect(ctx, 1012, 578, 798, 102, 12, P.oliveWrongBg, P.oliveWrongBorder, 1.4);
      ctx.fillStyle = P.oliveWrong;
      ctx.font = `700 23px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("×  2-甲基-3-戊烯（被左端甲基误导！）", 1411, 612);
      ctx.font = `500 18px ${F.sans}`;
      ctx.fillText("双键从右端起编为 2 号 < 左端 3 号，双键优先级高于烷基！", 1411, 650);

      C.fillRoundRect(ctx, 1012, 706, 798, 180, 14, "#FDF2F2", P.crimson, 2.2);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 42px ${F.sans}`;
      ctx.fillText("✓  4-甲基-2-戊烯", 1411, 768);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 19px ${F.sans}`;
      ctx.fillText("避坑口诀：见到双键先给双键最小位号，再读支链位置！", 1411, 836);
      ctx.restore();
    }
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // S13: 高考压轴挑战 ③ — 2-甲基-3-羟基丁酸 (五规合一终极综合题！)
  // ---------------------------------------------------------------------------
  SCENES.S13 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);
    const p2 = span.b1 ? C.invLerp(span.b1.start, span.b1.end, t) : 1;

    C.drawStyleBHeader(ctx, "CHAPTER 5 · 压轴挑战 (2/2)", "终极综合挑战 ③：五大规则同时考，你能一步写对吗？", 5, C.invLerp(0, 0.14, p1));

    // Left Stage Card
    C.drawWarmCard(ctx, 72, 156, 1100, 548, { progress: C.invLerp(0.02, 0.16, p1) });

    C.fillRoundRect(ctx, 106, 186, 424, 42, 21, P.ochreBg, P.ochreBorder, 1.4);
    ctx.fillStyle = P.ochre;
    ctx.font = `700 19px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("压轴题：羧基 (-COOH) + 羟基 (-OH) + 甲基", 128, 208);

    // Countdown during Beat S13_1 (0.20..0.95)
    if (p2 <= 0.005) {
      const cdP = C.invLerp(0.18, 0.94, p1);
      const sec = Math.max(1, Math.ceil((1 - cdP) * 3));
      C.drawCountdownRing(ctx, 1108, 214, 34, cdP, String(sec));
    } else {
      ctx.save();
      ctx.globalAlpha = C.easeOutCubic(C.invLerp(0.0, 0.20, p2));
      C.fillRoundRect(ctx, 1012, 186, 128, 42, 21, P.sageLight, P.sageBorder, 1.5);
      ctx.fillStyle = P.sage;
      ctx.font = `700 19px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("✓ 步步拆解", 1076, 208);
      ctx.restore();
    }

    // 2-甲基-3-羟基丁酸: C4(left, down) - C3(up, OH up) - C2(down, Me down) - C1(up, =O up, OH down-right)
    const L = 114;
    const { pts, dx, dy } = C.buildZigzag(4, 386, 444, L, true);
    const c3OH = { x: pts[1].x, y: pts[1].y - L };
    const c2Me = { x: pts[2].x, y: pts[2].y + L };
    const c1O  = { x: pts[3].x, y: pts[3].y - L };
    const c1OH = { x: pts[3].x + dx, y: pts[3].y + dy };

    // Halos during reveal (Beat S13_2)
    const haloP = C.easeOutCubic(C.invLerp(0.04, 0.28, p2));
    if (haloP > 0.01) {
      ctx.save();
      ctx.globalAlpha = haloP;
      C.fillRoundRect(ctx, pts[3].x - 42, c1O.y - 44, dx + 124, c1OH.y - c1O.y + 80, 18, P.crimsonHalo, P.crimson, 2.0);
      C.fillRoundRect(ctx, c3OH.x - 42, c3OH.y - 42, 104, L + 54, 18, P.tealSoft, P.teal, 1.8);
      C.fillRoundRect(ctx, pts[3].x + 26, c1O.y - 62, 174, 32, 16, P.crimson, null);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 16px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("★ 主官能团 · 酸", pts[3].x + 113, c1O.y - 45);
      ctx.restore();
    }

    if (p2 > 0.14) {
      C.drawChainRibbon(ctx, [pts[3], pts[2], pts[1], pts[0]], { progress: C.easeInOutCubic(C.invLerp(0.14, 0.42, p2)), color: P.oxfordBlueSoft, width: 30 });
    }

    // Draw bonds
    for (let i = 0; i < 3; i++) {
      C.drawBond(ctx, pts[i], pts[i + 1], { color: P.crimson, width: 4.5, progress: C.easeOutCubic(C.invLerp(0.06 + i * 0.08, 0.24 + i * 0.08, p1)) });
    }
    C.drawBond(ctx, pts[1], c3OH, { color: P.ink, width: 4.5, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.18, 0.36, p1)) });
    C.drawAtomLabel(ctx, "OH", c3OH.x, c3OH.y - 2, { size: 36, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.24, 0.42, p1)) });
    C.drawBond(ctx, pts[2], c2Me, { color: p2 > 0.30 ? P.sage : P.crimson, width: 4.5, progress: C.easeOutCubic(C.invLerp(0.22, 0.40, p1)) });
    C.drawBond(ctx, pts[3], c1O,  { order: 2, color: P.ink, width: 4.3, doubleGap: 11, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.26, 0.44, p1)) });
    C.drawAtomLabel(ctx, "O", c1O.x, c1O.y - 2, { size: 36, color: P.ink, alpha: C.easeOutCubic(C.invLerp(0.32, 0.50, p1)) });
    C.drawBond(ctx, pts[3], c1OH, { color: P.ink, width: 4.5, trimEnd: 24, progress: C.easeOutCubic(C.invLerp(0.30, 0.48, p1)) });
    C.drawAtomLabel(ctx, "OH", c1OH.x, c1OH.y + 4, { size: 36, color: P.ink, anchor: "first-char", alpha: C.easeOutCubic(C.invLerp(0.36, 0.54, p1)) });

    // Locants 1..4 right-to-left (zero collision!)
    const locs = [
      { p: pts[3], n: 1, dx: -34, dy: -26, bg: P.crimson, fg: "#FFFFFF", bd: P.crimson, emph: true },
      { p: pts[2], n: 2, dx: 34,  dy: 26,  bg: P.sage,    fg: "#FFFFFF", bd: P.sage, emph: true },
      { p: pts[1], n: 3, dx: 34,  dy: -26, bg: P.teal,    fg: "#FFFFFF", bd: P.teal, emph: true },
      { p: pts[0], n: 4, dx: -16, dy: -36, bg: P.paperCard, fg: P.oxfordBlue, bd: P.oxfordBlue, emph: false },
    ];
    locs.forEach((cl, idx) => {
      C.drawLocant(ctx, cl.n, cl.p.x + cl.dx, cl.p.y + cl.dy, {
        mode: "circle",
        bg: cl.bg,
        color: cl.fg,
        border: cl.bd,
        size: 21,
        emphasize: cl.emph,
        progress: C.invLerp(0.22 + idx * 0.06, 0.36 + idx * 0.06, p2),
      });
    });

    C.drawLeaderCallout(
      ctx,
      { x: c2Me.x - 10, y: c2Me.y - 8 },
      { x: c2Me.x - 90, y: c2Me.y - 8 },
      { x: c2Me.x - 110, y: c2Me.y - 8 },
      ["2-甲基（连 C，较简在前）"],
      { align: "right", color: P.sage, lineColor: P.sage, fontSize: 19, progress: C.invLerp(0.42, 0.64, p2) }
    );
    C.drawLeaderCallout(
      ctx,
      { x: c3OH.x - 46, y: c3OH.y },
      { x: c3OH.x - 108, y: c3OH.y },
      { x: c3OH.x - 126, y: c3OH.y },
      ["3-羟基（连 O，较优在后）"],
      { align: "right", color: P.teal, lineColor: P.teal, fontSize: 19, progress: C.invLerp(0.48, 0.70, p2) }
    );

    // Right Step-by-Step Solution Panel
    C.drawWarmCard(ctx, 1206, 156, 642, 548, { progress: C.invLerp(0.04, 0.24, p1) });
    ctx.save();
    ctx.fillStyle = P.oxfordBlue;
    ctx.font = `700 24px ${F.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("四步拆解清单（全流程复盘）", 1240, 198);

    const steps = [
      { n: "①", title: "定主官能团", body: "羧基 (-COOH) > 羟基 (-OH) → 后缀为“酸”", col: P.crimson, t0: 0.04 },
      { n: "②", title: "选主链", body: "含羧基碳最长共 4 个碳 → 母体为“丁酸”", col: P.oxfordBlue, t0: 0.22 },
      { n: "③", title: "编碳号", body: "羧基碳固定为 1 号 → 得 2-甲基、3-羟基", col: P.sage, t0: 0.40 },
      { n: "④", title: "先简后繁", body: "甲基 (C, 6) 较简在前，羟基 (O, 8) 在后", col: P.teal, t0: 0.56 },
    ];
    steps.forEach((st, idx) => {
      const sy = 238 + idx * 112;
      const sp = C.easeOutCubic(C.invLerp(st.t0, st.t0 + 0.18, p2));
      ctx.save();
      ctx.globalAlpha = C.lerp(0.22, 1.0, sp);
      C.fillRoundRect(ctx, 1240, sy, 574, 96, 12, sp > 0.5 ? "#FAF6EC" : "#F5F2EA", sp > 0.5 ? st.col : "#E0D6C3", sp > 0.5 ? 1.8 : 1.2);
      ctx.fillStyle = st.col;
      ctx.font = `700 22px ${F.sans}`;
      ctx.fillText(`${st.n}  ${st.title}`, 1264, sy + 32);
      ctx.fillStyle = P.ink;
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText(st.body, 1264, sy + 68);
      ctx.restore();
    });
    ctx.restore();

    // Bottom Full-Width Final Answer Assembly
    const fP = C.easeOutBack(C.invLerp(0.68, 0.90, p2));
    if (fP > 0.01) {
      C.drawWarmCard(ctx, 72, 734, 1776, 188, { progress: C.clamp01(fP) });
      ctx.save();
      ctx.globalAlpha = C.clamp01(fP);
      const parts = [
        { x: 112, w: 230, txt: "2-甲基", col: P.sage, bg: P.sageLight, bd: P.sageBorder },
        { x: 388, w: 230, txt: "3-羟基", col: P.teal, bg: P.tealLight, bd: P.tealBorder },
        { x: 664, w: 230, txt: "丁酸", col: P.oxfordBlue, bg: P.oxfordBlueTint, bd: P.oxfordBlueBorder },
      ];
      parts.forEach((pt, idx) => {
        C.fillRoundRect(ctx, pt.x, 780, pt.w, 94, 12, pt.bg, pt.bd, 1.8);
        ctx.fillStyle = pt.col;
        ctx.font = `700 32px ${F.sans}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(pt.txt, pt.x + pt.w / 2, 828);
        if (idx < 2) {
          ctx.fillStyle = P.inkMuted;
          ctx.font = `700 28px ${F.sans}`;
          ctx.fillText(idx === 0 ? "—" : "+", pt.x + pt.w + 23, 828);
        }
      });

      ctx.fillStyle = P.crimson;
      ctx.font = `700 34px ${F.sans}`;
      ctx.textAlign = "center";
      ctx.fillText("=", 938, 828);

      C.fillRoundRect(ctx, 982, 774, 824, 106, 14, "#FDF2F2", P.crimson, 2.4);
      ctx.fillStyle = P.crimson;
      ctx.font = `700 46px ${F.sans}`;
      ctx.fillText("✓  2-甲基-3-羟基丁酸", 1394, 818);
      ctx.fillStyle = P.inkSub;
      ctx.font = `600 18px ${F.sans}`;
      ctx.fillText("五个高中命名考点一次通关！", 1394, 858);
      ctx.restore();
    }
  };

  // ---------------------------------------------------------------------------
  // S14: 终章 — Clayden 高中有机命名一页通关速查卡
  // ---------------------------------------------------------------------------
  SCENES.S14 = function (ctx, t, span) {
    const p1 = C.invLerp(span.b0.start, span.b0.end, t);

    C.drawStyleBHeader(ctx, "SUMMARY · 全课通关口诀", "高中有机 IUPAC 系统命名 · 一页通关速查卡", 5, C.invLerp(0, 0.14, p1));

    const cards = [
      {
        x: 72, y: 158, num: "01", title: "一找主官能团",
        col: P.crimson, bg: "#FDF2F2", bd: "#EBB4B4",
        lines: [
          "必背九字口诀：「羧醛醇，氨烯苯，甲卤硝」",
          "• 羧(酸/酯) > 醛(酮) > 醇(酚) > 氨 > 烯(炔) > 苯 > 甲(烷) > 卤 > 硝",
          "• 排在最前者定母体后缀与最小位号，其余降级作前缀取代基",
        ],
      },
      {
        x: 978, y: 158, num: "02", title: "二选最长主链",
        col: P.oxfordBlue, bg: P.oxfordBlueTint, bd: P.oxfordBlueBorder,
        lines: [
          "• 必须包含主官能团与碳碳重键（宁可链短，绝不丢重键/官能团）",
          "• 等长碳链比支链：选择支链数目最多的碳链作主链",
          "• 别忘计入羧基 (-COOH) 与醛基 (-CHO) 内部的碳原子！",
        ],
      },
      {
        x: 72, y: 454, num: "03", title: "三编最小位次",
        col: P.sage, bg: P.sageLight, bd: P.sageBorder,
        lines: [
          "• 羧基碳、醛基碳永远固定为 1 号碳；苯环以高优母体碳作 1 号",
          "• 主官能团 / 碳碳重键优先占最小位号（高于普通烷基与卤素）",
          "• 烷烃逐级裁判：最近 → 最小位次和 → 等距看最简基团占小号",
        ],
      },
      {
        x: 978, y: 454, num: "04", title: "四按规范拼名",
        col: P.teal, bg: P.tealLight, bd: P.tealBorder,
        lines: [
          "• 中文命名顺序：先简后繁（如 甲基 在 乙基 前、甲基 在 羟基 前）",
          "• 相同基团必须合并（二、三、四），位号写全并用英文逗号“,”隔开",
          "• 阿拉伯数字与汉字之间用短横“-”，汉字之间直接相连",
        ],
      },
    ];

    cards.forEach((cd, idx) => {
      const cp = C.easeOutCubic(C.invLerp(0.06 + idx * 0.14, 0.28 + idx * 0.14, p1));
      if (cp <= 0.01) return;
      C.drawWarmCard(ctx, cd.x, cd.y, 870, 274, { progress: cp });
      ctx.save();
      ctx.globalAlpha = cp;

      // Top colored header strip inside card
      C.fillRoundRect(ctx, cd.x + 24, cd.y + 22, 822, 54, 10, cd.bg, cd.bd, 1.4);
      ctx.fillStyle = cd.col;
      ctx.font = `700 26px ${F.atom}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(cd.num, cd.x + 44, cd.y + 50);
      ctx.font = `700 26px ${F.sans}`;
      ctx.fillText(cd.title, cd.x + 92, cd.y + 50);

      cd.lines.forEach((ln, li) => {
        ctx.fillStyle = li === 0 ? P.ink : P.inkSub;
        ctx.font = `${li === 0 ? 700 : 500} 19px ${F.sans}`;
        ctx.fillText(ln, cd.x + 32, cd.y + 114 + li * 48);
      });
      ctx.restore();
    });

    // Bottom Clayden Wisdom Quote Banner
    const qP = C.easeOutCubic(C.invLerp(0.64, 0.88, p1));
    if (qP > 0.01) {
      C.drawClaydenRuleBox(
        ctx,
        72,
        758,
        1776,
        164,
        "Clayden 有机化学核心箴言（Chapter 2）",
        [
          { text: "“先画出清晰的键线结构，再按规则推导名称——理解分子骨架与官能团，永远比死记硬背更重要。”", weight: 700, size: 24, color: P.inkTitle },
          { text: "收藏本课速查卡，欢迎在评论区留下你最容易踩坑的有机命名题！", weight: 600, size: 19, color: P.sage },
        ],
        { progress: qP, lineGap: 44 }
      );
    }
  };
})(window);
