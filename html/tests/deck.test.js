// Test phần lõi thuần của bản trình chiếu HTML (html/deck.js).
// Chạy từ gốc repo: node --test html/tests/
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const HTML_DIR = path.resolve(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(HTML_DIR, "slides.js"), "utf8"), sandbox);
const DECK = sandbox.window.DECK;
const Core = require(path.join(HTML_DIR, "deck.js"));

const idx = (id) => DECK.slides.findIndex((s) => s.id === id);
const mainCount = DECK.slides.filter((s) => s.section !== "Phụ lục").length;

test("dữ liệu slides.js có 16 slide chính và 4 phụ lục", () => {
  assert.equal(mainCount, 16);
  assert.equal(DECK.slides.length, 20);
});

test("escapeHtml thoát đủ & < > \" '", () => {
  assert.equal(Core.escapeHtml(`<b>&"'`), "&lt;b&gt;&amp;&quot;&#39;");
  assert.equal(Core.escapeHtml("|ψ⟩ = α|0⟩"), "|ψ⟩ = α|0⟩");
});

test("mọi slide dựng được, có class slide--<layout>, data-index và tiêu đề đã thoát", () => {
  DECK.slides.forEach((s, i) => {
    const html = Core.renderSlide(DECK, i);
    assert.equal(typeof html, "string");
    assert.match(html, new RegExp(`class="slide slide--${s.layout}[ "]`), s.id);
    assert.ok(html.includes(`data-index="${i}"`), s.id);
    assert.ok(html.includes(Core.escapeHtml(s.title)), `${s.id} thiếu tiêu đề`);
  });
});

test("bìa và kết luận nền tối (slide--dark), slide nội dung thì không", () => {
  assert.ok(Core.renderSlide(DECK, idx("bia")).includes("slide--dark"));
  assert.ok(Core.renderSlide(DECK, idx("ket-luan")).includes("slide--dark"));
  assert.ok(!Core.renderSlide(DECK, idx("qubit")).includes("slide--dark"));
});

test("pageLabel: slide chính 'n / 16', phụ lục 'A1'…'A4'", () => {
  assert.equal(Core.pageLabel(DECK, 0), "1 / 16");
  assert.equal(Core.pageLabel(DECK, 15), "16 / 16");
  assert.equal(Core.pageLabel(DECK, 16), "A1");
  assert.equal(Core.pageLabel(DECK, 19), "A4");
});

test("indexFromHash: theo id, theo số thứ tự 1-based, kẹp biên, mặc định 0", () => {
  assert.equal(Core.indexFromHash("#chsh", DECK), idx("chsh"));
  assert.equal(Core.indexFromHash("#3", DECK), 2);
  assert.equal(Core.indexFromHash("#999", DECK), DECK.slides.length - 1);
  assert.equal(Core.indexFromHash("#0", DECK), 0);
  assert.equal(Core.indexFromHash("", DECK), 0);
  assert.equal(Core.indexFromHash("#khong-co", DECK), 0);
});

test("clampIndex giữ chỉ số trong [0, total-1]", () => {
  assert.equal(Core.clampIndex(-1, 20), 0);
  assert.equal(Core.clampIndex(5, 20), 5);
  assert.equal(Core.clampIndex(25, 20), 19);
});

test("slide có nguồn thì hiện 'Nguồn:' kèm tên rút gọn của tài liệu", () => {
  const s = DECK.slides[idx("chsh")];
  const html = Core.renderSlide(DECK, idx("chsh"));
  assert.ok(html.includes("Nguồn:"));
  s.sources.forEach((k) => assert.ok(html.includes(Core.escapeHtml(DECK.refs[k].short)), k));
});

test("ảnh trỏ về ../noi_dung/ và có alt", () => {
  const html = Core.renderSlide(DECK, idx("bia"));
  assert.ok(html.includes('src="../noi_dung/hinh/ho-phu-that-tan.jpg"'));
  assert.match(html, /<img[^>]+alt="[^"]+"/);
  const story = Core.renderSlide(DECK, idx("ho-phu"));
  assert.ok(story.includes('src="../noi_dung/hinh/so_do_ho_phu.png"'));
});

test("biểu đồ Bell lấy số đếm thật từ DECK.bell", () => {
  const html = Core.renderSlide(DECK, idx("mach-bell"));
  for (const k of ["00", "11"]) {
    assert.ok(html.includes(String(DECK.bell.ly_tuong[k])), `ly_tuong ${k}`);
    assert.ok(html.includes(String(DECK.bell.co_nhieu[k])), `co_nhieu ${k}`);
  }
});

test("slide demo hiện code đã thoát và số đếm GHZ", () => {
  const html = Core.renderSlide(DECK, idx("demo"));
  assert.ok(html.includes("qc.cx(0, 2)"));
  assert.ok(html.includes(String(DECK.bell.ghz_ly_tuong["111"])));
});

test("trang tài liệu liệt kê đủ 20 tài liệu", () => {
  const html = Core.renderSlide(DECK, idx("tai-lieu"));
  DECK.slides[idx("tai-lieu")].sources.forEach((k) => {
    assert.ok(html.includes(Core.escapeHtml(DECK.refs[k].full)), k);
  });
});

test("ghi chú người nói nằm trong <aside class=\"notes\">", () => {
  const s = DECK.slides[idx("qubit")];
  const html = Core.renderSlide(DECK, idx("qubit"));
  const m = html.match(/<aside class="notes"[^>]*>([\s\S]*?)<\/aside>/);
  assert.ok(m, "thiếu aside.notes");
  assert.ok(m[1].includes(Core.escapeHtml(s.notes.slice(0, 40))));
});

test("layout lạ thì báo lỗi nêu tên layout", () => {
  const fake = { ...DECK, slides: [{ id: "x", layout: "khong-ton-tai", section: "Mở đầu", title: "X" }] };
  assert.throws(() => Core.renderSlide(fake, 0), /khong-ton-tai/);
});
