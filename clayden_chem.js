/**
 * clayden_chem.js — Clayden Organic Chemistry (2e) Warm Ink Editorial Canvas2D Engine
 *
 * Authentic Oxford University Press / Clayden visual language (Style B · 暖纸手绘墨韵风):
 *   - Warm matte Oxford paper cream (#FBF8F1) with deterministic paper grain & drafting lines
 *   - Signature Clayden Burgundy-Crimson (#B32428 / #C62828) skeletal zigzags at exact 120°
 *   - Jet Black (#1A1A1A) heteroatoms & functional groups with clean bond trimming
 *   - Oxford Navy (#0D4E8B) parent-chain highlight ribbons & numbered locant pills
 *   - Forest Sage (#2A7B5F) & Teal (#0F766E) substituents & Clayden leader-line callouts
 *   - Muted Olive-Gold (#928454) for incorrect naming / structure counter-examples (Clayden p.35)
 *   - Butter-Cream Yellow (#FAF3D3) ● Rule boxes, Mint-Sage (#E4F0E8) ■ Margin notes,
 *     and Powder-Blue (#DDE6F3) Context boxes
 *   - Pure deterministic functions of time/progress for frame-accurate cloud rendering
 */
(function (global) {
  "use strict";

  const PALETTE = {
    crimson: "#B32428",
    crimsonBright: "#C62828",
    crimsonDark: "#961A1E",
    crimsonSoft: "rgba(179, 36, 40, 0.13)",
    crimsonHalo: "rgba(179, 36, 40, 0.09)",
    ink: "#1A1A1A",
    inkTitle: "#1F2937",
    inkSub: "#475467",
    inkMuted: "#667085",
    oxfordBlue: "#0D4E8B",
    oxfordBlueTint: "#DDE6F3",
    oxfordBlueSoft: "rgba(13, 78, 139, 0.15)",
    oxfordBlueBorder: "#9FB8D9",
    purple: "#4C2C7B",
    sage: "#2A7B5F",
    sageLight: "#E4F0E8",
    sageBorder: "#A9D1BA",
    oliveWrong: "#8E7F4E",
    oliveWrongBg: "#F6F2E4",
    oliveWrongBorder: "#D4C9A4",
    ruleYellow: "#FAF3D3",
    ruleYellowBorder: "#E4D392",
    ochre: "#C27816",
    ochreSoft: "rgba(194, 120, 22, 0.22)",
    ochreBg: "#FDF3E1",
    ochreBorder: "#E0B672",
    paperWhite: "#FFFFFF",
    paperCream: "#FBF8F1",
    paperCard: "#FFFDF9",
    paperBorder: "#E2D8C5",
    paperStudio: "#FCFCFA",
    borderLight: "#DCE1E7",
    teal: "#0F766E",
    tealLight: "#E8F6F5",
    tealSoft: "rgba(15, 118, 110, 0.12)",
    tealBorder: "#7EC5BF",
  };

  const FONTS = {
    sans: '"Noto Sans CJK SC", "Noto Sans SC", "Liberation Sans", "Helvetica Neue", Arial, sans-serif',
    serif: '"Noto Serif CJK SC", "Noto Serif SC", "Liberation Serif", Georgia, serif',
    atom: '"Liberation Sans", "Helvetica Neue", Arial, "Noto Sans CJK SC", sans-serif',
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const invLerp = (a, b, v) => (b === a ? 1 : clamp01((v - a) / (b - a)));
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeInOutCubic = (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutBack = (t) => {
    const x = clamp01(t);
    const c1 = 1.5;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
    roundRectPath(ctx, x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function drawWarmCard(ctx, x, y, w, h, opts = {}) {
    const {
      radius = 16,
      fill = PALETTE.paperCard,
      border = PALETTE.paperBorder,
      lineWidth = 1.6,
      shadow = true,
      progress = 1,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;
    const e = easeOutCubic(pr);
    ctx.save();
    ctx.globalAlpha *= e;
    ctx.translate(0, (1 - e) * 12);
    if (shadow) {
      ctx.shadowColor = "rgba(122, 102, 72, 0.09)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 6;
    }
    fillRoundRect(ctx, x, y, w, h, radius, fill, border, lineWidth);
    ctx.restore();
  }

  /**
   * Parse chemical formula tokens like "CO2H", "NH2", "CH3", "O2N", "NO2", "OH", "O"
   * into normal and subscript runs.
   */
  function parseChemTokens(str) {
    const runs = [];
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (ch >= "0" && ch <= "9") {
        let j = i + 1;
        while (j < str.length && str[j] >= "0" && str[j] <= "9") j++;
        runs.push({ text: str.slice(i, j), sub: true });
        i = j;
      } else {
        let j = i + 1;
        while (j < str.length && !(str[j] >= "0" && str[j] <= "9")) j++;
        runs.push({ text: str.slice(i, j), sub: false });
        i = j;
      }
    }
    return runs;
  }

  function measureChemFormula(ctx, str, fontSize, weight = 700) {
    const runs = parseChemTokens(str);
    let totalW = 0;
    for (const r of runs) {
      const sz = r.sub ? fontSize * 0.72 : fontSize;
      ctx.font = `${weight} ${sz}px ${FONTS.atom}`;
      totalW += ctx.measureText(r.text).width;
    }
    return totalW;
  }

  /**
   * Draw an authentic Clayden atom label (e.g. "OH", "HO", "NH2", "CO2H", "O2N", "NO2", "Cl", "Br")
   * anchor: "center" | "first-char" | "last-char" | "left" | "right"
   */
  function drawAtomLabel(ctx, text, x, y, opts = {}) {
    const {
      size = 34,
      color = PALETTE.ink,
      weight = 700,
      anchor = "center",
      alpha = 1,
      haloBg = null,
    } = opts;
    if (alpha <= 0.005) return;

    const runs = parseChemTokens(text);
    const widths = runs.map((r) => {
      const sz = r.sub ? size * 0.72 : size;
      ctx.font = `${weight} ${sz}px ${FONTS.atom}`;
      return ctx.measureText(r.text).width;
    });
    const totalW = widths.reduce((a, b) => a + b, 0);

    let startX = x - totalW / 2;
    if (anchor === "first-char") {
      ctx.font = `${weight} ${size}px ${FONTS.atom}`;
      const firstW = ctx.measureText(text[0] || "O").width;
      startX = x - firstW / 2;
    } else if (anchor === "last-char") {
      ctx.font = `${weight} ${size}px ${FONTS.atom}`;
      const lastW = ctx.measureText(text[text.length - 1] || "O").width;
      startX = x - totalW + lastW / 2;
    } else if (anchor === "left") {
      startX = x;
    } else if (anchor === "right") {
      startX = x - totalW;
    }

    ctx.save();
    ctx.globalAlpha *= alpha;
    if (haloBg) {
      fillRoundRect(ctx, startX - 6, y - size * 0.56, totalW + 12, size * 1.12, 8, haloBg, null);
    }

    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    let cx = startX;
    for (let k = 0; k < runs.length; k++) {
      const r = runs[k];
      const sz = r.sub ? size * 0.72 : size;
      const dy = r.sub ? size * 0.24 : 0;
      ctx.font = `${weight} ${sz}px ${FONTS.atom}`;
      ctx.fillText(r.text, cx, y + dy);
      cx += widths[k];
    }
    ctx.restore();
  }

  function trimSegment(x1, y1, x2, y2, trimStart = 0, trimEnd = 0) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    return {
      x1: x1 + ux * trimStart,
      y1: y1 + uy * trimStart,
      x2: x2 - ux * trimEnd,
      y2: y2 - uy * trimEnd,
      ux,
      uy,
      nx: -uy,
      ny: ux,
      len: Math.max(0, len - trimStart - trimEnd),
    };
  }

  /**
   * Draw single, double (symmetric or asymmetric), or triple skeletal bond with progress animation.
   */
  function drawBond(ctx, p1, p2, opts = {}) {
    const {
      order = 1,
      color = PALETTE.crimson,
      width = 4.3,
      trimStart = 0,
      trimEnd = 0,
      progress = 1,
      doubleGap = 10.5,
      asymmetricSide = 0, // 0 = symmetric (carbonyl C=O / terminal C=C), +1/-1 = offset inner line
      alpha = 1,
      dashed = false,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.001 || alpha <= 0.005) return;

    const seg = trimSegment(p1.x, p1.y, p2.x, p2.y, trimStart, trimEnd);
    const ex = lerp(seg.x1, seg.x2, pr);
    const ey = lerp(seg.y1, seg.y2, pr);

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (dashed) ctx.setLineDash([7, 7]);

    if (order === 1) {
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    } else if (order === 2) {
      if (asymmetricSide === 0) {
        const half = doubleGap * 0.5;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(seg.x1 + seg.nx * half * s, seg.y1 + seg.ny * half * s);
          ctx.lineTo(ex + seg.nx * half * s, ey + seg.ny * half * s);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        const inset = seg.len * 0.13;
        const ix1 = seg.x1 + seg.ux * inset + seg.nx * doubleGap * asymmetricSide;
        const iy1 = seg.y1 + seg.uy * inset + seg.ny * doubleGap * asymmetricSide;
        const ix2 = seg.x2 - seg.ux * inset + seg.nx * doubleGap * asymmetricSide;
        const iy2 = seg.y2 - seg.uy * inset + seg.ny * doubleGap * asymmetricSide;
        ctx.beginPath();
        ctx.moveTo(ix1, iy1);
        ctx.lineTo(lerp(ix1, ix2, pr), lerp(iy1, iy2, pr));
        ctx.stroke();
      }
    } else if (order === 3) {
      const gap = doubleGap * 0.9;
      // Center bond
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      // Parallel upper & lower bonds (slightly inset like ChemDraw/Clayden)
      const inset = seg.len * 0.08;
      for (const s of [-1, 1]) {
        const ox1 = seg.x1 + seg.ux * inset + seg.nx * gap * s;
        const oy1 = seg.y1 + seg.uy * inset + seg.ny * gap * s;
        const ox2 = seg.x2 - seg.ux * inset + seg.nx * gap * s;
        const oy2 = seg.y2 - seg.uy * inset + seg.ny * gap * s;
        ctx.beginPath();
        ctx.moveTo(ox1, oy1);
        ctx.lineTo(lerp(ox1, ox2, pr), lerp(oy1, oy2, pr));
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /**
   * Build regular benzene ring vertices (0 = top vertex clockwise: 0=top, 1=top-right, 2=bot-right, 3=bottom, 4=bot-left, 5=top-left).
   */
  function buildBenzeneVertices(cx, cy, R, startAngle = -Math.PI / 2) {
    const verts = [];
    for (let i = 0; i < 6; i++) {
      const a = startAngle + (i * Math.PI) / 3;
      verts.push({
        x: cx + R * Math.cos(a),
        y: cy + R * Math.sin(a),
        ux: Math.cos(a),
        uy: Math.sin(a),
      });
    }
    return verts;
  }

  /**
   * Draw an authentic Clayden Kekulé benzene ring with shortened interior double bonds.
   */
  function drawBenzeneRing(ctx, cx, cy, R, opts = {}) {
    const {
      color = PALETTE.crimson,
      width = 3.8,
      progress = 1,
      doubleIndices = [0, 2, 4],
      startAngle = -Math.PI / 2,
      alpha = 1,
      ribbonColor = null,
      ribbonWidth = 22,
    } = opts;
    const verts = buildBenzeneVertices(cx, cy, R, startAngle);
    const pr = clamp01(progress);
    if (pr <= 0.005 || alpha <= 0.005) return verts;

    ctx.save();
    ctx.globalAlpha *= alpha;
    if (ribbonColor) {
      ctx.beginPath();
      verts.forEach((v, idx) => (idx === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y)));
      ctx.closePath();
      ctx.strokeStyle = ribbonColor;
      ctx.lineWidth = ribbonWidth;
      ctx.lineJoin = "round";
      ctx.stroke();
    }

    for (let i = 0; i < 6; i++) {
      const bp = easeOutCubic(invLerp(i * 0.1, i * 0.1 + 0.4, pr));
      const p1 = verts[i];
      const p2 = verts[(i + 1) % 6];
      const isDouble = doubleIndices.includes(i);
      // Determine interior side toward (cx, cy)
      let side = 0;
      if (isDouble) {
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        const seg = trimSegment(p1.x, p1.y, p2.x, p2.y);
        const dot = seg.nx * (cx - mx) + seg.ny * (cy - my);
        side = dot >= 0 ? 1 : -1;
      }
      drawBond(ctx, p1, p2, {
        order: isDouble ? 2 : 1,
        asymmetricSide: side,
        doubleGap: Math.max(7.5, R * 0.145),
        color,
        width,
        progress: bp,
      });
    }
    ctx.restore();
    return verts;
  }

  /**
   * Draw a smooth animated highlight ribbon along a polyline of carbon points.
   */
  function drawChainRibbon(ctx, points, opts = {}) {
    const {
      progress = 1,
      color = PALETTE.oxfordBlueSoft,
      strokeBorder = null,
      width = 32,
      alpha = 1,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.002 || alpha <= 0.005 || points.length < 2) return;

    const lens = [0];
    let total = 0;
    for (let i = 1; i < points.length; i++) {
      total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
      lens.push(total);
    }
    const targetLen = total * pr;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const trace = () => {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        if (lens[i] <= targetLen) {
          ctx.lineTo(points[i].x, points[i].y);
        } else {
          const segLen = lens[i] - lens[i - 1] || 1;
          const localT = (targetLen - lens[i - 1]) / segLen;
          ctx.lineTo(
            lerp(points[i - 1].x, points[i].x, localT),
            lerp(points[i - 1].y, points[i].y, localT)
          );
          break;
        }
      }
    };

    if (strokeBorder) {
      trace();
      ctx.strokeStyle = strokeBorder;
      ctx.lineWidth = width + 4;
      ctx.stroke();
    }
    trace();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  /**
   * Draw a locant number near a carbon vertex.
   * mode: "text" | "pill" | "circle"
   */
  function drawLocant(ctx, num, x, y, opts = {}) {
    const {
      mode = "pill",
      color = PALETTE.oxfordBlue,
      bg = PALETTE.paperCard,
      border = PALETTE.oxfordBlue,
      size = 20,
      progress = 1,
      emphasize = false,
      emphRingColor = PALETTE.crimson,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;

    const scale = mode === "text" ? lerp(0.75, 1, easeOutCubic(pr)) : easeOutBack(pr);
    ctx.save();
    ctx.globalAlpha *= clamp01(pr * 1.4);
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (mode === "text") {
      if (emphasize) {
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(179, 36, 40, 0.12)";
        ctx.fill();
        ctx.strokeStyle = emphRingColor;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      ctx.fillStyle = color;
      ctx.font = `700 ${size}px ${FONTS.atom}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(num), 0, 1);
    } else {
      const rad = emphasize ? size * 0.9 : size * 0.78;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = border || color;
      ctx.lineWidth = emphasize ? 2.4 : 1.8;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = `700 ${Math.round(size * 0.88)}px ${FONTS.atom}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(num), 0, 1);
    }
    ctx.restore();
  }

  /**
   * Draw an authentic Clayden p. 19 leader-line annotation (crisp line + dot + clean label).
   */
  function drawLeaderCallout(ctx, fromPt, elbowPt, textPt, lines, opts = {}) {
    const {
      color = PALETTE.sage,
      lineColor = PALETTE.sage,
      fontSize = 20,
      align = "left",
      progress = 1,
      weight = 600,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;

    const lineP = clamp01(pr / 0.65);
    const textP = clamp01((pr - 0.35) / 0.65);

    ctx.save();
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha *= clamp01(lineP * 1.4);

    const seg1 = Math.hypot(elbowPt.x - fromPt.x, elbowPt.y - fromPt.y);
    const seg2 = Math.hypot(textPt.x - elbowPt.x, textPt.y - elbowPt.y);
    const tot = seg1 + seg2 || 1;
    const cur = tot * easeOutCubic(lineP);

    ctx.beginPath();
    ctx.moveTo(fromPt.x, fromPt.y);
    if (cur <= seg1) {
      const f = seg1 ? cur / seg1 : 1;
      ctx.lineTo(lerp(fromPt.x, elbowPt.x, f), lerp(fromPt.y, elbowPt.y, f));
    } else {
      ctx.lineTo(elbowPt.x, elbowPt.y);
      const f = seg2 ? (cur - seg1) / seg2 : 1;
      ctx.lineTo(lerp(elbowPt.x, textPt.x, f), lerp(elbowPt.y, textPt.y, f));
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(fromPt.x, fromPt.y, 4.0, 0, Math.PI * 2);
    ctx.fillStyle = lineColor;
    ctx.fill();

    if (textP > 0.01) {
      ctx.globalAlpha = easeOutCubic(textP);
      ctx.fillStyle = color;
      ctx.font = `${weight} ${fontSize}px ${FONTS.sans}`;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      const arr = Array.isArray(lines) ? lines : [lines];
      const padX = align === "left" ? 10 : align === "right" ? -10 : 0;
      const lh = fontSize * 1.38;
      const startY = textPt.y - ((arr.length - 1) * lh) / 2;
      arr.forEach((ln, idx) => {
        ctx.fillText(ln, textPt.x + padX, startY + idx * lh);
      });
    }
    ctx.restore();
  }

  /**
   * Clayden Butter-Cream Rule Box (● heading + clean lines)
   */
  function drawClaydenRuleBox(ctx, x, y, w, h, title, lines, opts = {}) {
    const {
      bg = PALETTE.ruleYellow,
      border = PALETTE.ruleYellowBorder,
      dotColor = PALETTE.crimson,
      titleColor = PALETTE.crimsonDark,
      textColor = PALETTE.ink,
      progress = 1,
      radius = 12,
      lineGap = 35,
      fontSize = 20,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;

    const e = easeOutCubic(pr);
    ctx.save();
    ctx.globalAlpha *= e;
    ctx.translate(0, (1 - e) * 14);
    fillRoundRect(ctx, x, y, w, h, radius, bg, border, 1.4);

    ctx.beginPath();
    ctx.arc(x + 28, y + 34, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = dotColor;
    ctx.fill();

    ctx.fillStyle = titleColor;
    ctx.font = `700 23px ${FONTS.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + 44, y + 34);

    ctx.beginPath();
    ctx.moveTo(x + 22, y + 57);
    ctx.lineTo(x + w - 22, y + 57);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    lines.forEach((ln, idx) => {
      const ly = y + 84 + idx * lineGap;
      if (typeof ln === "string") {
        ctx.fillStyle = textColor;
        ctx.font = `500 ${fontSize}px ${FONTS.sans}`;
        ctx.fillText(ln, x + 24, ly);
      } else {
        ctx.fillStyle = ln.color || textColor;
        ctx.font = `${ln.weight || 500} ${ln.size || fontSize}px ${FONTS.sans}`;
        ctx.fillText(ln.text, x + 24, ly);
      }
    });
    ctx.restore();
  }

  /**
   * Clayden Mint-Sage Margin Box (■ solid emerald square + clean note text)
   */
  function drawClaydenMarginBox(ctx, x, y, w, h, lines, opts = {}) {
    const {
      bg = PALETTE.sageLight,
      border = PALETTE.sageBorder,
      sqColor = PALETTE.sage,
      textColor = "#1F4F3E",
      progress = 1,
      radius = 10,
      fontSize = 19,
      lineGap = 30,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;

    const e = easeOutCubic(pr);
    ctx.save();
    ctx.globalAlpha *= e;
    ctx.translate((1 - e) * 14, 0);
    fillRoundRect(ctx, x, y, w, h, radius, bg, border, 1.4);

    ctx.fillStyle = sqColor;
    ctx.fillRect(x + 22, y + 23, 12, 12);

    ctx.fillStyle = textColor;
    ctx.font = `500 ${fontSize}px ${FONTS.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    lines.forEach((ln, idx) => {
      const tx = idx === 0 ? x + 44 : x + 22;
      if (typeof ln === "string") {
        ctx.fillStyle = textColor;
        ctx.font = `${idx === 0 ? 700 : 500} ${fontSize}px ${FONTS.sans}`;
        ctx.fillText(ln, tx, y + 29 + idx * lineGap);
      } else {
        ctx.fillStyle = ln.color || textColor;
        ctx.font = `${ln.weight || 500} ${ln.size || fontSize}px ${FONTS.sans}`;
        ctx.fillText(ln.text, tx, y + 29 + idx * lineGap);
      }
    });
    ctx.restore();
  }

  /**
   * Clayden Powder-Blue Context Box (deep Oxford Blue header + soft periwinkle background)
   */
  function drawClaydenBlueBox(ctx, x, y, w, h, title, drawBodyFn, opts = {}) {
    const {
      bg = PALETTE.oxfordBlueTint,
      border = PALETTE.oxfordBlueBorder,
      titleColor = PALETTE.oxfordBlue,
      progress = 1,
      radius = 12,
    } = opts;
    const pr = clamp01(progress);
    if (pr <= 0.005) return;

    const e = easeOutCubic(pr);
    ctx.save();
    ctx.globalAlpha *= e;
    ctx.translate(0, (1 - e) * 14);
    fillRoundRect(ctx, x, y, w, h, radius, bg, border, 1.4);

    ctx.fillStyle = titleColor;
    ctx.font = `700 23px ${FONTS.sans}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + 24, y + 34);

    ctx.beginPath();
    ctx.moveTo(x + 22, y + 57);
    ctx.lineTo(x + w - 22, y + 57);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (drawBodyFn) drawBodyFn(ctx, x, y + 68, w, h - 68);
    ctx.restore();
  }

  /**
   * Style B Header (Warm Cream Editorial Serif Title + Amber Tag Pill + Top-Right Chapter Nav)
   */
  const CHAPTER_LABELS = ["序章", "烷烃", "烯炔卤", "含氧团", "苯环", "实战"];

  function drawStyleBHeader(ctx, tagText, titleText, activeChapterIdx, progress = 1) {
    const e = easeOutCubic(clamp01(progress));
    ctx.save();
    ctx.globalAlpha *= e;

    // Warm tag pill
    ctx.font = `700 16px ${FONTS.sans}`;
    const tagW = Math.max(180, ctx.measureText(tagText).width + 40);
    fillRoundRect(ctx, 72, 42, tagW, 34, 17, "#F2E6D0", "#D9C39C", 1.2);
    ctx.fillStyle = "#8C5412";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tagText, 72 + tagW / 2, 60);

    // Editorial Serif Title
    ctx.fillStyle = PALETTE.inkTitle;
    ctx.font = `700 40px ${FONTS.serif}`;
    ctx.textAlign = "left";
    ctx.fillText(titleText, 72, 108);
    ctx.restore();

    // Top-Right Chapter Progress Pills
    const pillW = 86;
    const gap = 8;
    const totalW = CHAPTER_LABELS.length * pillW + (CHAPTER_LABELS.length - 1) * gap;
    const startX = 1848 - totalW;
    const y = 42;
    const h = 38;

    ctx.save();
    CHAPTER_LABELS.forEach((lbl, idx) => {
      const px = startX + idx * (pillW + gap);
      const active = idx === activeChapterIdx;
      const done = idx < activeChapterIdx;
      fillRoundRect(
        ctx,
        px,
        y,
        pillW,
        h,
        19,
        active ? PALETTE.crimson : done ? "#EFE7D6" : "rgba(255,253,249,0.88)",
        active ? PALETTE.crimson : done ? "#D5C3A1" : "#DED5C5",
        1.3
      );
      ctx.fillStyle = active ? "#FFFFFF" : done ? "#7A5520" : PALETTE.inkMuted;
      ctx.font = `${active ? 700 : 600} 16px ${FONTS.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(lbl, px + pillW / 2, y + h / 2 + 1);
    });
    ctx.restore();
  }

  /**
   * Circular countdown ring for interactive quiz thinking moments
   */
  function drawCountdownRing(ctx, cx, cy, r, progress, secLeftText) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFDF9";
    ctx.fill();
    ctx.strokeStyle = "#E5DAC5";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp01(1 - progress));
    ctx.strokeStyle = PALETTE.ochre;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.fillStyle = PALETTE.ochre;
    ctx.font = `700 ${Math.round(r * 0.82)}px ${FONTS.atom}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(secLeftText, cx, cy + 1);
    ctx.restore();
  }

  /**
   * Bottom Style B Warm Editorial Subtitle Pill
   */
  function drawSubtitlePill(ctx, text, opts = {}) {
    if (!text) return;
    const {
      bg = "rgba(255, 253, 249, 0.96)",
      border = "#D8C9AE",
      color = PALETTE.ink,
      accentColor = PALETTE.oxfordBlue,
      alpha = 1,
    } = opts;
    if (alpha <= 0.01) return;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = `600 24px ${FONTS.sans}`;
    const textW = ctx.measureText(text).width;
    const boxW = Math.min(1620, Math.max(520, textW + 76));
    const boxH = 56;
    const bx = (1920 - boxW) / 2;
    const by = 966;

    ctx.shadowColor = "rgba(92, 74, 46, 0.10)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    fillRoundRect(ctx, bx, by, boxW, boxH, 28, bg, border, 1.5);
    ctx.shadowColor = "transparent";

    ctx.beginPath();
    ctx.arc(bx + 26, by + boxH / 2, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.fill();

    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 960 + 8, by + boxH / 2 + 1);
    ctx.restore();
  }

  /**
   * Warm Oxford Cream Paper background (deterministic grain, zero flicker)
   */
  let _paperPatternCanvas = null;
  function drawWarmPaperBackground(ctx, W, H) {
    ctx.fillStyle = PALETTE.paperCream;
    ctx.fillRect(0, 0, W, H);

    const grad = ctx.createRadialGradient(W * 0.5, H * 0.45, 220, W * 0.5, H * 0.5, 1180);
    grad.addColorStop(0, "rgba(255, 254, 250, 0.35)");
    grad.addColorStop(1, "rgba(218, 206, 184, 0.24)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (!_paperPatternCanvas) {
      _paperPatternCanvas = document.createElement("canvas");
      _paperPatternCanvas.width = 160;
      _paperPatternCanvas.height = 160;
      const pctx = _paperPatternCanvas.getContext("2d");
      let seed = 42193;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      for (let i = 0; i < 420; i++) {
        const px = rand() * 160;
        const py = rand() * 160;
        const a = 0.018 + rand() * 0.025;
        pctx.fillStyle = rand() > 0.5 ? `rgba(140, 124, 96, ${a})` : `rgba(255, 255, 255, ${a})`;
        pctx.fillRect(px, py, 1.5, 1.5);
      }
    }
    const pat = ctx.createPattern(_paperPatternCanvas, "repeat");
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(182, 168, 144, 0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(48, 24);
    ctx.lineTo(W - 48, 24);
    ctx.moveTo(48, H - 22);
    ctx.lineTo(W - 48, H - 22);
    ctx.stroke();
  }

  function buildZigzag(count, x0, yMid, L, startDown = true) {
    const dx = L * Math.cos(Math.PI / 6);
    const dy = L * 0.5;
    const pts = [];
    for (let i = 0; i < count; i++) {
      const isDown = startDown ? i % 2 === 0 : i % 2 === 1;
      pts.push({
        x: x0 + i * dx,
        y: isDown ? yMid + dy : yMid,
        isDown,
      });
    }
    return { pts, dx, dy, L };
  }

  // Keep backwards compatibility with samples.html
  let _dotPatternCanvas = null;
  function drawStudioBlueprintBackground(ctx, W, H) {
    ctx.fillStyle = PALETTE.paperStudio;
    ctx.fillRect(0, 0, W, H);
    if (!_dotPatternCanvas) {
      _dotPatternCanvas = document.createElement("canvas");
      _dotPatternCanvas.width = 28;
      _dotPatternCanvas.height = 28;
      const pctx = _dotPatternCanvas.getContext("2d");
      pctx.fillStyle = "rgba(148, 163, 184, 0.28)";
      pctx.beginPath();
      pctx.arc(14, 14, 1.2, 0, Math.PI * 2);
      pctx.fill();
    }
    ctx.fillStyle = ctx.createPattern(_dotPatternCanvas, "repeat");
    ctx.fillRect(0, 0, W, H);
  }

  function drawStyleIndicator(ctx, activeIdx) {
    const labels = ["方案 A · 经典教科书", "方案 B · 暖纸墨韵", "方案 C · 动态工作台"];
    const pillW = 182;
    const gap = 10;
    const totalW = labels.length * pillW + (labels.length - 1) * gap;
    const startX = 1848 - totalW;
    const y = 42;
    const h = 42;
    ctx.save();
    labels.forEach((lbl, idx) => {
      const px = startX + idx * (pillW + gap);
      const active = idx === activeIdx;
      fillRoundRect(ctx, px, y, pillW, h, 21, active ? PALETTE.crimsonBright : "rgba(255,255,255,0.88)", active ? PALETTE.crimsonBright : "#D5DBE3", 1.4);
      ctx.fillStyle = active ? "#FFFFFF" : PALETTE.inkSub;
      ctx.font = `${active ? 700 : 500} 17px ${FONTS.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(lbl, px + pillW / 2, y + h / 2 + 1);
    });
    ctx.restore();
  }

  global.ClaydenChem = {
    PALETTE,
    FONTS,
    clamp01,
    lerp,
    invLerp,
    easeOutCubic,
    easeInOutCubic,
    easeOutBack,
    roundRectPath,
    fillRoundRect,
    drawWarmCard,
    measureChemFormula,
    drawAtomLabel,
    drawBond,
    buildBenzeneVertices,
    drawBenzeneRing,
    drawChainRibbon,
    drawLocant,
    drawLeaderCallout,
    drawClaydenRuleBox,
    drawClaydenMarginBox,
    drawClaydenBlueBox,
    drawStyleBHeader,
    drawCountdownRing,
    drawStyleIndicator,
    drawSubtitlePill,
    drawWarmPaperBackground,
    drawStudioBlueprintBackground,
    buildZigzag,
  };
})(window);
