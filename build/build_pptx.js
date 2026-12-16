// Dựng bộ slide .pptx (và dữ liệu cho bản HTML) từ noi_dung/slides.json.
// Thiết kế: synthesis.md (đề xuất agy) — sandwich: bìa/kết luận nền tối, nội dung nền ngà;
// thanh tiến độ 4 phần; chân slide = nguồn + "TI107 · n / 19"; hình trong khung lót có chú thích.
// Chạy (từ thư mục gốc repo):
//   NODE_PATH=build/node_modules PPTX_APPLY_THEME=<skill>/scripts/apply_theme.js node build/build_pptx.js
"use strict";
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.resolve(__dirname, "..");
const deck = JSON.parse(fs.readFileSync(path.join(ROOT, "noi_dung/slides.json"), "utf8"));
const bell = JSON.parse(fs.readFileSync(path.join(ROOT, "demo/ket_qua_bell.json"), "utf8"));

// ---- Bảng màu (synthesis.md) ----
const K = {
  paper: "F8F7F4", card: "EFECE6", line: "D6D0C4", ink: "0F1B33", sub: "475569",
  qb: "0B5D8A", br: "8A5A12", red: "A83B1E", gold: "E2B455", muted: "94A3B8", white: "FFFFFF",
  darkLine: "2E436E", darkSub: "C9D3EA",
};
const THEME = {
  name: "Ho phu hoc thuat",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: K.ink, lt1: K.white, dk2: K.sub, lt2: K.paper,
    accent1: K.qb, accent2: K.br, accent3: K.red, accent4: K.gold, accent5: K.line, accent6: K.card,
    hlink: K.qb, folHlink: K.br,
  },
};
const HEAD = "Cambria", BODY = "Calibri", MATH = "Cambria Math", CODE = "Courier New";

// ---- Khung ----
const W = 13.333, H = 7.5, X0 = 0.65, CW = W - 2 * X0, BODY_Y = 1.75, BODY_END = 6.45;
const PARTS = ["Rối là gì", "Máy tính lượng tử", "Thuật toán", "Áp dụng"];
const PART_OF = { "Phần 1 · Rối lượng tử là gì": 0, "Phần 2 · Rối trong máy tính lượng tử": 1, "Phần 3 · Rối và thuật toán": 2, "Phần 4 · Áp dụng vào bài toán": 3 };
const MAIN_TOTAL = deck.slides.filter((s) => s.section !== "Phụ lục").length;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = deck.meta.title;
pres.subject = "Thuyết trình TI107";
pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };

pres.defineSlideMaster({ title: "TOI", background: { color: K.ink }, objects: [] });
pres.defineSlideMaster({
  title: "SANG",
  background: { color: K.paper },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: X0, y: 0.36, w: 5.8, h: 0.32, fontSize: 12, bold: true, color: K.qb, margin: 0, valign: "middle", charSpacing: 0.6 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: X0, y: 0.72, w: CW, h: 0.86, fontSize: 32, bold: true, color: K.ink, fontFace: HEAD, margin: 0, valign: "middle", align: "left" }, text: "" } },
  ],
});

// ---- Tiện ích ----
const T = (slide, txt, o) => slide.addText(txt, { margin: 0, isTextBox: true, fontFace: BODY, color: K.ink, ...o });
const shape = (slide, type, o) => slide.addShape(pres.shapes[type], o);
function card(slide, x, y, w, h, o = {}) {
  shape(slide, "ROUNDED_RECTANGLE", {
    x, y, w, h, rectRadius: 0.04, fill: { color: o.fill || K.card },
    line: o.line ? { color: o.line, width: o.width || 1.25 } : { color: K.line, width: 0.75 }, objectName: o.name,
  });
}
function img(p) { return path.join(ROOT, "noi_dung", p); }
function imgSize(p) { // đọc kích thước PNG/JPG để giữ đúng tỷ lệ
  const b = fs.readFileSync(img(p));
  if (b[0] === 0x89) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  let i = 2;
  while (i < b.length) {
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xc3) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error("không đọc được kích thước " + p);
}
// Khung lót hình (figure plate): ảnh giữ tỷ lệ, vừa trong (w × h), chú thích bên dưới trong khung
function figure(slide, p, x, y, w, h, caption, alt, o = {}) {
  const { w: iw0, h: ih0 } = imgSize(p);
  const capH = caption ? 0.42 : 0;
  const maxW = w - 0.24, maxH = h - 0.24 - capH;
  const r = Math.min(maxW / iw0, maxH / ih0);
  const iw = iw0 * r, ih = ih0 * r;
  const ix = x + (w - iw) / 2, iy = y + 0.12 + (maxH - ih) / 2;
  shape(slide, "RECTANGLE", { x, y, w, h, fill: { color: o.dark ? "17253F" : K.card }, line: { color: o.dark ? K.darkLine : K.line, width: 0.75 }, objectName: "figure-plate" });
  slide.addImage({ path: img(p), x: ix, y: iy, w: iw, h: ih, altText: alt || caption || "", objectName: "figure-image" });
  shape(slide, "RECTANGLE", { x: ix, y: iy, w: iw, h: ih, fill: { type: "none" }, line: { color: o.keyline || K.sub, width: 0.75 }, objectName: "figure-keyline" });
  if (caption) T(slide, caption, { x: x + 0.15, y: y + h - capH - 0.04, w: w - 0.3, h: capH, fontSize: 11, italic: true, color: o.dark ? K.darkSub : K.sub, valign: "middle", objectName: "figure-caption" });
}
function bullets(items, o = {}) {
  return items.map((t, j) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: j < items.length - 1, ...o } }));
}
function badge(slide, x, y, d, label, fill, color = K.white, size = 14) {
  shape(slide, "OVAL", { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
  T(slide, label, { x, y, w: d, h: d, fontSize: size, bold: true, color, align: "center", valign: "middle" });
}
function pill(slide, x, y, w, h, label, fill, size = 13) {
  shape(slide, "ROUNDED_RECTANGLE", { x, y, w, h, rectRadius: 0.04, fill: { color: fill }, line: { type: "none" } });
  T(slide, label, { x, y, w, h, fontSize: size, bold: true, color: K.white, align: "center", valign: "middle" });
}

// ---- Khung slide nội dung ----
let mainNo = 0, appxNo = 0;
function frame(s) {
  const slide = pres.addSlide({ masterName: "SANG", sectionTitle: s.section });
  slide.addText(s.kicker.toUpperCase(), { placeholder: "kicker" });
  slide.addText(s.title, { placeholder: "title" });
  const part = PART_OF[s.section];
  if (part !== undefined) {
    const runs = [];
    PARTS.forEach((p, i) => {
      if (i) runs.push({ text: "    ", options: { color: K.muted } });
      runs.push({ text: (i === part ? "● " : "") + `${i + 1}. ${p}`, options: { color: i === part ? K.ink : K.muted, bold: i === part } });
    });
    T(slide, runs, { x: 6.3, y: 0.36, w: W - X0 - 6.3, h: 0.32, fontSize: 11, align: "right", valign: "middle", objectName: "progress" });
  }
  if (s.sources && s.sources.length && s.layout !== "refs") {
    T(slide, "Nguồn: " + s.sources.map((k) => deck.refs[k].short).join("; "), { x: X0, y: 6.68, w: 10.6, h: 0.46, fontSize: 10, italic: true, color: K.sub, valign: "middle", objectName: "sources" });
  }
  const isAppx = s.section === "Phụ lục";
  const pageTxt = isAppx ? [{ text: "TI107  ·  ", options: { color: K.sub } }, { text: `A${++appxNo}`, options: { bold: true, color: K.ink } }]
    : [{ text: "TI107  ·  ", options: { color: K.sub } }, { text: String(++mainNo), options: { bold: true, color: K.ink } }, { text: ` / ${MAIN_TOTAL}`, options: { color: K.sub } }];
  T(slide, pageTxt, { x: W - X0 - 1.6, y: 6.68, w: 1.6, h: 0.46, fontSize: 11, align: "right", valign: "middle", objectName: "page" });
  return slide;
}
function notes(slide, s) {
  let n = s.notes || "";
  if (s.sources && s.sources.length) n += "\n\nNguồn: " + s.sources.map((k) => deck.refs[k].full).join(" | ");
  slide.addNotes(n);
}

const R = {};

// Bìa (nền tối, ảnh hổ phù thật)
R.cover = (s) => {
  const slide = pres.addSlide({ masterName: "TOI", sectionTitle: s.section });
  mainNo++;
  T(slide, s.kicker.toUpperCase(), { x: X0, y: 0.6, w: 6, h: 0.35, fontSize: 13, bold: true, color: K.gold, charSpacing: 0.8 });
  T(slide, s.title, { x: X0, y: 1.15, w: 6.2, h: 1.0, fontSize: 50, bold: true, fontFace: HEAD, color: K.paper });
  T(slide, s.subtitle, { x: X0, y: 2.15, w: 6.2, h: 0.9, fontSize: 24, color: K.darkSub, valign: "top" });
  T(slide, s.question, { x: X0, y: 3.6, w: 5.9, h: 1.0, fontSize: 19, italic: true, fontFace: HEAD, color: K.gold, valign: "top" });
  T(slide, `${deck.meta.course} · ${deck.meta.date}`, { x: X0, y: 6.55, w: 6, h: 0.4, fontSize: 13, color: K.darkSub });
  figure(slide, s.image, 7.0, 0.9, W - 7.0 - X0, 5.4, s.image_caption, s.image_alt, { dark: true, keyline: K.darkLine });
  notes(slide, s);
};

// Điển tích: ảnh thật + sơ đồ tách đôi
R.story = (s) => {
  const slide = frame(s);
  figure(slide, s.image, X0, BODY_Y, 6.0, 3.75, s.image_caption, s.image_alt, { keyline: K.br });
  figure(slide, s.diagram, X0 + 6.25, BODY_Y, CW - 6.25, 3.75, s.diagram_caption, s.diagram_alt, { keyline: K.line });
  T(slide, bullets(s.points), { x: X0, y: 5.68, w: 7.4, h: 0.85, fontSize: 15, paraSpaceAfter: 2, valign: "top" });
  T(slide, s.question, { x: X0 + 7.7, y: 5.68, w: CW - 7.7, h: 0.85, fontSize: 18, italic: true, bold: true, fontFace: HEAD, color: K.qb, valign: "middle" });
  if (s.footnote) T(slide, s.footnote, { x: X0, y: 6.68, w: 10.6, h: 0.46, fontSize: 10, italic: true, color: K.sub, valign: "middle", objectName: "footnote" });
  notes(slide, s);
};

// Lộ trình: 4 cột
R.agenda = (s) => {
  const slide = frame(s);
  const cw = (CW - 3 * 0.25) / 4;
  s.parts.forEach((p, i) => {
    const x = X0 + i * (cw + 0.25);
    card(slide, x, 1.95, cw, 3.9);
    T(slide, p.num, { x: x + 0.3, y: 2.15, w: 1, h: 0.7, fontSize: 36, bold: true, fontFace: HEAD, color: i ? K.qb : K.br });
    T(slide, p.head, { x: x + 0.3, y: 2.95, w: cw - 0.6, h: 0.8, fontSize: 19, bold: true, valign: "top" });
    T(slide, p.text, { x: x + 0.3, y: 3.8, w: cw - 0.6, h: 1.8, fontSize: 15, color: K.sub, valign: "top" });
  });
  if (s.thread) T(slide, s.thread, { x: X0, y: 6.05, w: CW, h: 0.45, fontSize: 16, italic: true, fontFace: HEAD, valign: "middle" });
  notes(slide, s);
};

// Từ bit đến qubit
R.qubit = (s) => {
  const slide = frame(s);
  const cw = (CW - 0.25) / 2;
  [[s.left, X0, K.br], [s.right, X0 + cw + 0.25, K.qb]].forEach(([side, x, col]) => {
    card(slide, x, BODY_Y, cw, 3.65, { line: col, width: 1.5 });
    T(slide, side.label.toUpperCase(), { x: x + 0.35, y: BODY_Y + 0.25, w: cw - 0.7, h: 0.32, fontSize: 13, bold: true, color: col, charSpacing: 0.6 });
    T(slide, side.formula, { x: x + 0.35, y: BODY_Y + 0.7, w: cw - 0.7, h: 0.9, fontSize: 30, fontFace: MATH, valign: "middle" });
    T(slide, bullets(side.items), { x: x + 0.35, y: BODY_Y + 1.8, w: cw - 0.7, h: 1.7, fontSize: 16, paraSpaceAfter: 8, valign: "top" });
  });
  T(slide, s.takeaway, { x: X0, y: 5.65, w: CW, h: 0.6, fontSize: 18, italic: true, fontFace: HEAD, color: K.qb, valign: "middle" });
  notes(slide, s);
};

// Định nghĩa: 2 thẻ công thức (trái) + sơ đồ đo cặp rối (phải)
R.compare = (s) => {
  const slide = frame(s);
  const lw = 5.6;
  [[s.left, BODY_Y, K.br], [s.right, BODY_Y + 2.05, K.qb]].forEach(([side, y, col]) => {
    card(slide, X0, y, lw, 1.85, { line: col, width: 1.5 });
    T(slide, side.label.toUpperCase(), { x: X0 + 0.3, y: y + 0.18, w: lw - 0.6, h: 0.3, fontSize: 12, bold: true, color: col, charSpacing: 0.6 });
    T(slide, side.formula, { x: X0 + 0.3, y: y + 0.52, w: lw - 0.6, h: 0.75, fontSize: 27, fontFace: MATH, valign: "middle" });
    T(slide, side.caption, { x: X0 + 0.3, y: y + 1.3, w: lw - 0.6, h: 0.42, fontSize: 14, color: K.sub, valign: "middle" });
  });
  figure(slide, s.diagram, X0 + lw + 0.3, BODY_Y, CW - lw - 0.3, 3.9, s.diagram_caption, s.diagram_alt, { keyline: K.line });
  if (s.takeaway) T(slide, s.takeaway, { x: X0, y: 5.85, w: CW, h: 0.55, fontSize: 17, italic: true, fontFace: HEAD, color: K.qb, valign: "middle" });
  notes(slide, s);
};

// Trạng thái Bell + GHZ
R["formula-grid"] = (s) => {
  const slide = frame(s);
  const n = s.formulas.length, cw = (CW - (n - 1) * 0.25) / n;
  s.formulas.forEach((f, i) => {
    const x = X0 + i * (cw + 0.25), col = i === n - 1 ? K.br : K.qb;
    card(slide, x, BODY_Y, cw, 1.9, { line: col, width: 1.5 });
    T(slide, f.name, { x: x + 0.3, y: BODY_Y + 0.18, w: cw - 0.6, h: 0.35, fontSize: 14, bold: true, color: col });
    T(slide, f.formula, { x: x + 0.2, y: BODY_Y + 0.6, w: cw - 0.4, h: 0.8, fontSize: 22, fontFace: MATH, align: "center", valign: "middle" });
    if (f.caption) T(slide, f.caption, { x: x + 0.3, y: BODY_Y + 1.42, w: cw - 0.6, h: 0.38, fontSize: 13, color: K.sub, valign: "middle" });
  });
  s.points.forEach((p, i) => {
    const y = 3.95 + i * 0.8;
    badge(slide, X0, y + 0.06, 0.42, String(i + 1), i === s.points.length - 1 ? K.br : K.qb);
    T(slide, p, { x: X0 + 0.65, y, w: CW - 0.65, h: 0.56, fontSize: 16, valign: "middle" });
  });
  notes(slide, s);
};

// CHSH: sơ đồ so sánh + 3 con số
R["image-stats"] = (s) => {
  const slide = frame(s);
  const fw = 6.55;
  figure(slide, s.image, X0, BODY_Y, fw, 4.15, s.image_caption, s.image_alt, { keyline: K.line });
  const x = X0 + fw + 0.3, w = CW - fw - 0.3, cols = [K.br, K.qb, K.ink];
  s.stats.forEach((st, i) => {
    const y = BODY_Y + i * 1.43;
    card(slide, x, y, w, 1.28, { line: i === 2 ? K.qb : cols[i], width: i === 2 ? 2 : 1.25 });
    T(slide, st.value, { x: x + 0.3, y: y + 0.1, w: w - 0.6, h: 0.6, fontSize: 28, bold: true, fontFace: MATH, color: cols[i] });
    T(slide, st.label, { x: x + 0.3, y: y + 0.7, w: w - 0.6, h: 0.5, fontSize: 13.5, color: K.sub, valign: "top" });
  });
  if (s.footnote) T(slide, s.footnote, { x: X0, y: 5.98, w: CW, h: 0.5, fontSize: 13, color: K.sub, valign: "middle" });
  notes(slide, s);
};

// Dòng thời gian so le trên/dưới
R.timeline = (s) => {
  const slide = frame(s);
  const ev = s.events, n = ev.length, axisY = 4.08, x1 = 1.0, x2 = W - 1.0, step = (x2 - x1) / (n - 1);
  shape(slide, "LINE", { x: x1 - 0.2, y: axisY, w: x2 - x1 + 0.4, h: 0, line: { color: K.sub, width: 1.75 } });
  ev.forEach((e, i) => {
    const cx = x1 + i * step, up = i % 2 === 0, col = e.kind === "ly-thuyet" ? K.br : K.qb;
    const cw = 2.3, cy = up ? 1.85 : 4.55, ch = 1.6;
    shape(slide, "LINE", { x: cx, y: up ? cy + ch : axisY + 0.11, w: 0, h: up ? axisY - 0.11 - (cy + ch) : cy - axisY - 0.11, line: { color: K.line, width: 1 } });
    shape(slide, "OVAL", { x: cx - 0.11, y: axisY - 0.11, w: 0.22, h: 0.22, fill: { color: col }, line: { color: K.paper, width: 1.5 } });
    const cxl = Math.min(Math.max(cx - cw / 2, X0), W - X0 - cw);
    card(slide, cxl, cy, cw, ch);
    T(slide, e.year, { x: cxl + 0.15, y: cy + 0.1, w: cw - 0.3, h: 0.42, fontSize: 20, bold: true, fontFace: HEAD, color: col });
    T(slide, e.head, { x: cxl + 0.15, y: cy + 0.5, w: cw - 0.3, h: 0.32, fontSize: 14, bold: true });
    T(slide, e.text, { x: cxl + 0.15, y: cy + 0.83, w: cw - 0.3, h: 0.7, fontSize: 12.5, color: K.sub, valign: "top" });
  });
  notes(slide, s);
};

// Mạch H + CNOT + biểu đồ cột gốc
R["circuit-chart"] = (s) => {
  const slide = frame(s);
  const w0 = 5.8;
  card(slide, X0, BODY_Y, w0, 2.25);
  const wy = [BODY_Y + 0.7, BODY_Y + 1.6], gx = X0;
  ["q₀  |0⟩", "q₁  |0⟩"].forEach((lab, i) => {
    T(slide, lab, { x: gx + 0.2, y: wy[i] - 0.22, w: 1.0, h: 0.44, fontSize: 15, fontFace: MATH, color: K.sub, valign: "middle" });
    shape(slide, "LINE", { x: gx + 1.2, y: wy[i], w: 4.35, h: 0, line: { color: K.sub, width: 1.5 } });
  });
  shape(slide, "RECTANGLE", { x: gx + 1.6, y: wy[0] - 0.29, w: 0.58, h: 0.58, fill: { color: K.qb }, line: { type: "none" } });
  T(slide, "H", { x: gx + 1.6, y: wy[0] - 0.29, w: 0.58, h: 0.58, fontSize: 20, bold: true, color: K.white, align: "center", valign: "middle" });
  const cx = gx + 3.0;
  shape(slide, "LINE", { x: cx, y: wy[0], w: 0, h: wy[1] - wy[0], line: { color: K.br, width: 2 } });
  shape(slide, "OVAL", { x: cx - 0.1, y: wy[0] - 0.1, w: 0.2, h: 0.2, fill: { color: K.br }, line: { type: "none" } });
  shape(slide, "OVAL", { x: cx - 0.25, y: wy[1] - 0.25, w: 0.5, h: 0.5, fill: { color: K.white }, line: { color: K.br, width: 2 } });
  T(slide, "+", { x: cx - 0.25, y: wy[1] - 0.27, w: 0.5, h: 0.5, fontSize: 22, bold: true, color: K.br, align: "center", valign: "middle" });
  wy.forEach((y) => {
    shape(slide, "RECTANGLE", { x: gx + 4.25, y: y - 0.26, w: 0.52, h: 0.52, fill: { color: K.white }, line: { color: K.sub, width: 1 } });
    T(slide, "Đo", { x: gx + 4.25, y: y - 0.26, w: 0.52, h: 0.52, fontSize: 12, bold: true, color: K.sub, align: "center", valign: "middle" });
  });
  s.steps.forEach((st, i) => {
    const y = 4.2 + i * 0.68;
    pill(slide, X0, y, 1.0, 0.48, st.gate, i ? K.br : K.qb);
    T(slide, st.text, { x: X0 + 1.2, y: y - 0.04, w: w0 - 1.2, h: 0.56, fontSize: 15, valign: "middle" });
  });
  T(slide, s.takeaway, { x: X0, y: 5.6, w: w0, h: 0.8, fontSize: 15, italic: true, fontFace: HEAD, valign: "middle" });
  const cxp = X0 + w0 + 0.35, cw = CW - w0 - 0.35;
  const data = s.chart.series.map((se) => ({ name: se.name, labels: s.chart.categories, values: s.chart.categories.map((c) => bell[se.key][c]) }));
  slide.addChart(pres.charts.BAR, data, {
    x: cxp, y: BODY_Y, w: cw, h: 3.95, barDir: "col", barGrouping: "clustered", barGapWidthPct: 60,
    chartColors: [K.qb, K.red], showTitle: true, title: s.chart.title, titleColor: K.ink, titleFontSize: 14, titleFontFace: "+mn-lt",
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: K.ink, dataLabelFontSize: 11, dataLabelFontFace: "+mn-lt",
    catAxisLabelColor: K.sub, valAxisLabelColor: K.sub, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 13, valAxisLabelFontSize: 11,
    valAxisMaxVal: 600, valAxisMajorUnit: 100, valGridLine: { color: K.line, size: 0.5 }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "b", legendColor: K.sub, legendFontSize: 12, legendFontFace: "+mn-lt", objectName: "bell-chart",
  });
  T(slide, s.caption, { x: cxp, y: 5.8, w: cw, h: 0.65, fontSize: 11, color: K.sub, valign: "top" });
  notes(slide, s);
};

// Demo Qiskit: khối code + kết quả
R["code-result"] = (s) => {
  const slide = frame(s);
  const cw = 6.9;
  card(slide, X0, BODY_Y, cw, 4.65);
  shape(slide, "RECTANGLE", { x: X0, y: BODY_Y, w: cw, h: 0.4, fill: { color: "E3DED4" }, line: { color: K.line, width: 0.75 } });
  T(slide, "demo/bell_state.py  ·  Qiskit + AerSimulator", { x: X0 + 0.2, y: BODY_Y, w: cw - 0.4, h: 0.4, fontSize: 12, bold: true, color: K.sub, valign: "middle" });
  const lines = s.code.split("\n");
  const runs = [];
  lines.forEach((line, j) => {
    const m = line.match(/^(.*?)(\s+#.*)?$/);
    const parts = [{ text: (m[1] || "").replace(/ /g, " ") || " ", options: { color: K.ink } }];
    if (m[2]) parts.push({ text: m[2].replace(/ /g, " "), options: { color: K.br } });
    parts[parts.length - 1].options.breakLine = j < lines.length - 1;
    runs.push(...parts);
  });
  T(slide, runs, { x: X0 + 0.25, y: BODY_Y + 0.55, w: cw - 0.5, h: 3.95, fontSize: 13, fontFace: CODE, valign: "top" });
  const x = X0 + cw + 0.3, w = CW - cw - 0.3;
  s.results.forEach((r, i) => {
    const y = BODY_Y + i * 1.75, col = i ? K.br : K.qb;
    card(slide, x, y, w, 1.6, { line: col, width: 1.25 });
    T(slide, r.label, { x: x + 0.25, y: y + 0.12, w: w - 0.5, h: 0.32, fontSize: 14, bold: true, color: col });
    const counts = bell[r.key];
    T(slide, r.show.map((k) => `${k}: ${counts[k]}`).join("     "), { x: x + 0.25, y: y + 0.5, w: w - 0.5, h: 0.55, fontSize: 22, bold: true, fontFace: CODE, valign: "middle" });
    T(slide, `${r.rest}: 0`, { x: x + 0.25, y: y + 1.08, w: w - 0.5, h: 0.38, fontSize: 13, color: K.sub });
  });
  T(slide, s.takeaway, { x, y: BODY_Y + 3.55, w, h: 1.1, fontSize: 15, italic: true, fontFace: HEAD, valign: "top" });
  notes(slide, s);
};

// Viễn tải: các bước + sơ đồ
R.protocol = (s) => {
  const slide = frame(s);
  const lw = 5.9;
  s.steps.forEach((st, i) => {
    const y = BODY_Y + i * 0.93;
    badge(slide, X0, y + 0.1, 0.44, String(i + 1), i === 2 ? K.br : K.qb);
    T(slide, st.who, { x: X0 + 0.6, y, w: lw - 0.6, h: 0.3, fontSize: 13, bold: true, color: i === 2 ? K.br : K.qb });
    T(slide, st.text, { x: X0 + 0.6, y: y + 0.3, w: lw - 0.6, h: 0.55, fontSize: 15, valign: "top" });
  });
  card(slide, X0, 5.47, lw, 0.98);
  T(slide, bullets(s.facts), { x: X0 + 0.25, y: 5.5, w: lw - 0.4, h: 0.92, fontSize: 13.5, valign: "middle" });
  figure(slide, s.image, X0 + lw + 0.3, BODY_Y, CW - lw - 0.3, 4.7, s.image_caption, s.image_alt, { keyline: K.line });
  notes(slide, s);
};

// Hai thẻ (siêu đặc + QKD)
R["two-cards"] = (s) => {
  const slide = frame(s);
  const cw = (CW - 0.25) / 2;
  s.cards.forEach((c, i) => {
    const x = X0 + i * (cw + 0.25), col = i ? K.br : K.qb;
    card(slide, x, BODY_Y, cw, 4.6, { line: col, width: 1.5 });
    T(slide, c.label, { x: x + 0.35, y: BODY_Y + 0.22, w: cw - 0.7, h: 0.42, fontSize: 19, bold: true, color: col });
    shape(slide, "RECTANGLE", { x: x + 0.35, y: BODY_Y + 0.78, w: cw - 0.7, h: 0.72, fill: { color: K.white }, line: { color: K.line, width: 0.75 } });
    T(slide, c.formula, { x: x + 0.35, y: BODY_Y + 0.78, w: cw - 0.7, h: 0.72, fontSize: 20, bold: true, fontFace: c.formula_math === false ? BODY : MATH, align: "center", valign: "middle" });
    T(slide, bullets(c.items), { x: x + 0.35, y: BODY_Y + 1.75, w: cw - 0.65, h: 2.7, fontSize: 15.5, paraSpaceAfter: 9, valign: "top" });
  });
  notes(slide, s);
};

// Ba hàng Cần / Chưa đủ / Ngộ nhận
R.rows = (s) => {
  const slide = frame(s);
  const cols = [K.qb, K.br, K.red];
  s.rows.forEach((r, i) => {
    const y = BODY_Y + i * 1.57;
    card(slide, X0, y, CW, 1.42);
    pill(slide, X0 + 0.27, y + 0.47, 1.65, 0.48, r.tag.toUpperCase(), cols[i]);
    T(slide, r.head, { x: X0 + 2.2, y: y + 0.14, w: CW - 2.45, h: 0.42, fontSize: 18, bold: true });
    T(slide, r.text, { x: X0 + 2.2, y: y + 0.56, w: CW - 2.45, h: 0.8, fontSize: 15, color: K.sub, valign: "top" });
  });
  notes(slide, s);
};

// Ba thẻ cột (Shor / Grover / ưu thế)
R.cards3 = (s) => {
  const slide = frame(s);
  const cw = (CW - 0.5) / 3, cols = [K.qb, K.br, K.qb];
  s.cards.forEach((c, i) => {
    const x = X0 + i * (cw + 0.25);
    card(slide, x, BODY_Y, cw, 4.1, { line: cols[i], width: 1.5 });
    T(slide, c.label, { x: x + 0.3, y: BODY_Y + 0.22, w: cw - 0.6, h: 0.4, fontSize: 19, bold: true, color: cols[i] });
    T(slide, c.stat, { x: x + 0.3, y: BODY_Y + 0.72, w: cw - 0.6, h: 0.75, fontSize: 32, bold: true, fontFace: HEAD });
    T(slide, c.stat_label || "", { x: x + 0.3, y: BODY_Y + 1.45, w: cw - 0.6, h: 0.35, fontSize: 13, color: K.sub });
    T(slide, c.text, { x: x + 0.3, y: BODY_Y + 1.9, w: cw - 0.6, h: 2.1, fontSize: 15, valign: "top" });
  });
  if (s.footnote) T(slide, s.footnote, { x: X0, y: 6.0, w: CW, h: 0.45, fontSize: 14, color: K.sub, italic: true, valign: "middle" });
  notes(slide, s);
};

// Hai cột có mũi tên (DFT vs lượng tử)
R["two-panel"] = (s) => {
  const slide = frame(s);
  const cw = (CW - 0.75) / 2;
  [[s.left, X0, K.br], [s.right, X0 + cw + 0.75, K.qb]].forEach(([side, x, col]) => {
    card(slide, x, BODY_Y, cw, 3.75, { line: col, width: 1.5 });
    T(slide, side.label, { x: x + 0.35, y: BODY_Y + 0.22, w: cw - 0.7, h: 0.42, fontSize: 19, bold: true, color: col });
    T(slide, bullets(side.items), { x: x + 0.35, y: BODY_Y + 0.8, w: cw - 0.65, h: 2.8, fontSize: 16, paraSpaceAfter: 10, valign: "top" });
  });
  T(slide, "→", { x: X0 + cw, y: BODY_Y + 1.4, w: 0.75, h: 0.8, fontSize: 32, bold: true, color: K.qb, align: "center", valign: "middle" });
  card(slide, X0, 5.75, CW, 0.65, { line: K.qb });
  T(slide, s.takeaway, { x: X0 + 0.3, y: 5.75, w: CW - 0.6, h: 0.65, fontSize: 16, italic: true, fontFace: HEAD, valign: "middle" });
  notes(slide, s);
};

// Vòng lặp VQE
R.loop = (s) => {
  const slide = frame(s);
  const qw = 6.3, cxw = CW - qw - 0.9;
  card(slide, X0, BODY_Y, qw, 2.95, { line: K.qb, width: 1.5 });
  T(slide, "MÁY LƯỢNG TỬ", { x: X0 + 0.3, y: BODY_Y + 0.18, w: qw - 0.6, h: 0.3, fontSize: 12, bold: true, color: K.qb, charSpacing: 0.6 });
  s.loop.filter((l) => l.who === "Máy lượng tử").forEach((l, i) => {
    badge(slide, X0 + 0.3, BODY_Y + 0.65 + i * 1.08, 0.42, String(i + 1), K.qb);
    T(slide, l.text, { x: X0 + 0.9, y: BODY_Y + 0.58 + i * 1.08, w: qw - 1.2, h: 0.95, fontSize: 15.5, valign: "top" });
  });
  const cx = X0 + qw + 0.9;
  card(slide, cx, BODY_Y, cxw, 2.95, { line: K.br, width: 1.5 });
  T(slide, "MÁY CỔ ĐIỂN", { x: cx + 0.3, y: BODY_Y + 0.18, w: cxw - 0.6, h: 0.3, fontSize: 12, bold: true, color: K.br, charSpacing: 0.6 });
  const cl = s.loop.find((l) => l.who === "Máy cổ điển");
  badge(slide, cx + 0.3, BODY_Y + 0.65, 0.42, "3", K.br);
  T(slide, cl.text, { x: cx + 0.9, y: BODY_Y + 0.58, w: cxw - 1.2, h: 1.2, fontSize: 15.5, valign: "top" });
  T(slide, s.principle, { x: cx + 0.3, y: BODY_Y + 1.85, w: cxw - 0.6, h: 1.0, fontSize: 13, color: K.sub, italic: true, valign: "top" });
  shape(slide, "RIGHT_ARROW", { x: X0 + qw + 0.12, y: BODY_Y + 0.85, w: 0.66, h: 0.36, fill: { color: K.qb }, line: { type: "none" } });
  T(slide, "E(θ)", { x: X0 + qw + 0.05, y: BODY_Y + 0.45, w: 0.8, h: 0.35, fontSize: 12, fontFace: MATH, color: K.qb, align: "center" });
  shape(slide, "LEFT_ARROW", { x: X0 + qw + 0.12, y: BODY_Y + 1.95, w: 0.66, h: 0.36, fill: { color: K.br }, line: { type: "none" } });
  T(slide, "θ mới", { x: X0 + qw + 0.02, y: BODY_Y + 2.33, w: 0.86, h: 0.35, fontSize: 12, color: K.br, align: "center" });
  const rw = (CW - 0.25) / 2;
  s.results.forEach((r, i) => {
    const x = X0 + i * (rw + 0.25);
    card(slide, x, 5.0, rw, 1.35);
    T(slide, r.year, { x: x + 0.3, y: 5.12, w: 1.2, h: 0.5, fontSize: 22, bold: true, fontFace: HEAD, color: K.qb });
    T(slide, r.text, { x: x + 0.3, y: 5.62, w: rw - 0.6, h: 0.65, fontSize: 15, valign: "top" });
  });
  notes(slide, s);
};

// Sửa lỗi: lưới qubit + 4 con số
R["grid-stats"] = (s) => {
  const slide = frame(s);
  const gw = 4.7;
  card(slide, X0, BODY_Y, gw, 4.7);
  const n = 5, step = 0.52, ox = X0 + (gw - (n - 1) * step - 0.26) / 2, oy = BODY_Y + 0.35;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (c < n - 1) shape(slide, "LINE", { x: ox + c * step + 0.13, y: oy + r * step + 0.13, w: step, h: 0, line: { color: K.line, width: 1 } });
    if (r < n - 1) shape(slide, "LINE", { x: ox + c * step + 0.13, y: oy + r * step + 0.13, w: 0, h: step, line: { color: K.line, width: 1 } });
  }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const data = (r + c) % 2 === 0, err = r === 2 && c === 2;
    shape(slide, "OVAL", { x: ox + c * step, y: oy + r * step, w: 0.26, h: 0.26, fill: { color: data ? K.br : K.qb }, line: err ? { color: K.red, width: 2.5 } : { type: "none" } });
  }
  const ly = oy + (n - 1) * step + 0.5;
  T(slide, [{ text: "● ", options: { color: K.br } }, { text: "qubit giữ dữ liệu    ", options: { color: K.sub } }, { text: "● ", options: { color: K.qb } }, { text: "qubit kiểm tra lỗi", options: { color: K.sub } }],
    { x: X0 + 0.3, y: ly, w: gw - 0.6, h: 0.3, fontSize: 12 });
  T(slide, s.explain, { x: X0 + 0.3, y: ly + 0.4, w: gw - 0.6, h: BODY_Y + 4.7 - ly - 0.5, fontSize: 14, valign: "top" });
  const sx = X0 + gw + 0.3, sw = CW - gw - 0.3;
  T(slide, s.stats_title, { x: sx, y: BODY_Y, w: sw, h: 0.38, fontSize: 16, bold: true, color: K.sub });
  const cw = (sw - 0.25) / 2;
  s.stats.forEach((st, i) => {
    const x = sx + (i % 2) * (cw + 0.25), y = BODY_Y + 0.5 + Math.floor(i / 2) * 1.7;
    card(slide, x, y, cw, 1.52);
    T(slide, st.value, { x: x + 0.3, y: y + 0.12, w: cw - 0.6, h: 0.75, fontSize: 36, bold: true, fontFace: HEAD, color: i % 2 ? K.qb : K.br });
    T(slide, st.label, { x: x + 0.3, y: y + 0.9, w: cw - 0.6, h: 0.52, fontSize: 14, color: K.sub, valign: "top" });
  });
  if (s.footnote) T(slide, s.footnote, { x: sx, y: BODY_Y + 3.95, w: sw, h: 0.7, fontSize: 14, valign: "top" });
  notes(slide, s);
};

// Thách thức: lưới 2×2
R.quad = (s) => {
  const slide = frame(s);
  const cw = (CW - 0.25) / 2, ch = 2.2;
  s.cells.forEach((c, i) => {
    const x = X0 + (i % 2) * (cw + 0.25), y = BODY_Y + Math.floor(i / 2) * (ch + 0.25);
    card(slide, x, y, cw, ch);
    T(slide, `0${i + 1}`, { x: x + 0.3, y: y + 0.2, w: 0.7, h: 0.45, fontSize: 18, bold: true, fontFace: HEAD, color: K.red });
    T(slide, c.head, { x: x + 1.0, y: y + 0.2, w: cw - 1.3, h: 0.45, fontSize: 18, bold: true });
    T(slide, c.text, { x: x + 0.3, y: y + 0.8, w: cw - 0.6, h: ch - 0.95, fontSize: 15.5, color: K.sub, valign: "top" });
  });
  notes(slide, s);
};

// Kết luận (nền tối)
R.conclusion = (s) => {
  const slide = pres.addSlide({ masterName: "TOI", sectionTitle: s.section });
  mainNo++;
  T(slide, s.kicker.toUpperCase(), { x: X0, y: 0.45, w: 6, h: 0.32, fontSize: 12, bold: true, color: K.gold, charSpacing: 0.8 });
  T(slide, s.title, { x: X0, y: 0.8, w: CW, h: 0.86, fontSize: 32, bold: true, fontFace: HEAD, color: K.paper, valign: "middle" });
  s.points.forEach((p, i) => {
    const y = 2.0 + i * 1.45;
    badge(slide, X0, y + 0.05, 0.56, String(i + 1), K.gold, K.ink, 20);
    T(slide, p.head, { x: X0 + 0.85, y, w: 6.5, h: 0.45, fontSize: 20, bold: true, color: K.paper });
    T(slide, p.text, { x: X0 + 0.85, y: y + 0.48, w: 6.5, h: 0.75, fontSize: 15.5, color: K.darkSub, valign: "top" });
  });
  figure(slide, s.image, 8.15, 2.0, W - 8.15 - X0, 3.6, s.image_caption, s.image_alt, { dark: true, keyline: K.darkLine });
  T(slide, [{ text: "TI107  ·  ", options: { color: K.darkSub } }, { text: String(mainNo), options: { bold: true, color: K.paper } }, { text: ` / ${MAIN_TOTAL}`, options: { color: K.darkSub } }],
    { x: W - X0 - 1.6, y: 6.68, w: 1.6, h: 0.46, fontSize: 11, align: "right", valign: "middle" });
  notes(slide, s);
};

// Phụ lục A: tài liệu tham khảo, 2 cột
R.refs = (s) => {
  const slide = frame(s);
  const keys = s.sources, half = Math.ceil(keys.length / 2), cw = (CW - 0.3) / 2;
  [keys.slice(0, half), keys.slice(half)].forEach((col, ci) => {
    const runs = [];
    col.forEach((k, j) => {
      runs.push({ text: `[${ci * half + j + 1}] `, options: { bold: true, color: K.qb } });
      runs.push({ text: deck.refs[k].full, options: { color: K.ink, breakLine: j < col.length - 1 } });
    });
    T(slide, runs, { x: X0 + ci * (cw + 0.3), y: BODY_Y - 0.05, w: cw, h: 4.75, fontSize: 10.5, paraSpaceAfter: 4, valign: "top", objectName: `refs-${ci}` });
  });
  T(slide, s.note, { x: X0, y: 6.68, w: 10.6, h: 0.46, fontSize: 11, italic: true, color: K.sub, valign: "middle" });
  notes(slide, s);
};

// Phụ lục B: hỏi đáp
R.qa = (s) => {
  const slide = frame(s);
  const n = s.qa.length, gap = 0.18, ch = (BODY_END - BODY_Y - (n - 1) * gap) / n;
  s.qa.forEach((it, i) => {
    const y = BODY_Y + i * (ch + gap);
    card(slide, X0, y, CW, ch);
    pill(slide, X0 + 0.25, y + 0.15, 0.9, 0.36, `Hỏi ${i + 1}`, K.br, 12);
    T(slide, it.q, { x: X0 + 1.35, y: y + 0.1, w: CW - 1.6, h: 0.45, fontSize: 16, bold: true, valign: "middle" });
    T(slide, it.a, { x: X0 + 1.35, y: y + 0.55, w: CW - 1.6, h: ch - 0.6, fontSize: 14, color: K.sub, valign: "top" });
  });
  notes(slide, s);
};

function writeHtmlData() {
  const out = path.join(ROOT, "html/slides.js");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, "// Sinh tự động bởi build/build_pptx.js từ noi_dung/slides.json — đừng sửa tay.\nwindow.DECK = " + JSON.stringify({ ...deck, bell, palette: K, parts: PARTS, partOf: PART_OF }, null, 2) + ";\n");
  return out;
}

(async () => {
  let last = null;
  for (const s of deck.slides) {
    if (s.section !== last) { pres.addSection({ title: s.section }); last = s.section; }
    if (!R[s.layout]) throw new Error("Thiếu layout: " + s.layout + " (slide " + s.id + ")");
    R[s.layout](s);
  }
  const file = path.join(ROOT, "dist", "roi-luong-tu.pptx");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await pres.writeFile({ fileName: file });
  if (process.env.PPTX_APPLY_THEME) await require(process.env.PPTX_APPLY_THEME).applyTheme(file, THEME);
  console.log("pptx:", file);
  console.log("html data:", writeHtmlData());
})().catch((e) => { console.error(e); process.exit(1); });
