"use strict";

(function () {
  var IMG_PREFIX = "../noi_dung/";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clampIndex(i, total) {
    if (!total || total <= 0) return 0;
    var n = Number(i);
    if (!Number.isFinite(n)) return 0;
    n = Math.trunc(n);
    if (n < 0) return 0;
    if (n >= total) return total - 1;
    return n;
  }

  function pageLabel(deck, i) {
    var slides = (deck && deck.slides) || [];
    if (!slides.length) return "";
    var idx = clampIndex(i, slides.length);
    var slide = slides[idx];
    if (slide.section === "Phụ lục") {
      var appx = 0;
      for (var k = 0; k <= idx; k++) {
        if (slides[k].section === "Phụ lục") appx++;
      }
      return "A" + appx;
    }
    var mainTotal = 0;
    var mainNo = 0;
    for (var j = 0; j < slides.length; j++) {
      if (slides[j].section !== "Phụ lục") {
        mainTotal++;
        if (j <= idx) mainNo++;
      }
    }
    return mainNo + " / " + mainTotal;
  }

  function indexFromHash(hash, deck) {
    var slides = (deck && deck.slides) || [];
    if (!slides.length || typeof hash !== "string") return 0;
    var raw = hash.replace(/^#/, "").trim();
    if (!raw) return 0;
    for (var i = 0; i < slides.length; i++) {
      if (slides[i].id === raw) return i;
    }
    if (/^-?\d+$/.test(raw)) {
      return clampIndex(parseInt(raw, 10) - 1, slides.length);
    }
    return 0;
  }

  function imgSrc(p) {
    return escapeHtml(IMG_PREFIX + String(p || "").replace(/^\/+/, ""));
  }

  function renderFigure(path, caption, alt, extraClass) {
    var altText = escapeHtml(alt || caption || "");
    var cls = "figure-plate" + (extraClass ? " " + extraClass : "");
    var capHtml = caption
      ? '<figcaption class="figure-caption">' + escapeHtml(caption) + "</figcaption>"
      : "";
    return (
      '<figure class="' + cls + '">' +
      '<div class="figure-img-wrap">' +
      '<img class="figure-img" src="' + imgSrc(path) + '" alt="' + altText + '">' +
      "</div>" +
      capHtml +
      "</figure>"
    );
  }

  function renderBullets(items, cls) {
    if (!items || !items.length) return "";
    return (
      '<ul class="' + (cls || "bullet-list") + '">' +
      items.map(function (it) { return "<li>" + escapeHtml(it) + "</li>"; }).join("") +
      "</ul>"
    );
  }

  function renderProgress(deck, s) {
    if (!deck.partOf || !deck.parts) return "";
    var part = deck.partOf[s.section];
    if (part === undefined) return "";
    var items = deck.parts.map(function (label, idx) {
      var active = idx === part;
      var text = (active ? "● " : "") + (idx + 1) + ". " + label;
      return (
        '<span class="progress-item' + (active ? " is-current" : "") + '">' +
        escapeHtml(text) +
        "</span>"
      );
    });
    return '<nav class="slide-progress" aria-label="Tiến độ bài trình bày">' + items.join("") + "</nav>";
  }

  function renderHeader(deck, s) {
    var kickerHtml = s.kicker
      ? '<div class="slide-kicker">' + escapeHtml(s.kicker) + "</div>"
      : "";
    var progressHtml = renderProgress(deck, s);
    return (
      '<header class="slide-header">' +
      '<div class="slide-header-top">' + kickerHtml + progressHtml + "</div>" +
      '<h1 class="slide-title">' + escapeHtml(s.title) + "</h1>" +
      "</header>"
    );
  }

  function renderFooter(deck, s, i, leftOverride) {
    var leftHtml = "";
    if (leftOverride) {
      leftHtml = '<div class="slide-sources">' + leftOverride + "</div>";
    } else if (s.sources && s.sources.length && s.layout !== "refs") {
      var refsText = s.sources
        .map(function (k) { return deck.refs && deck.refs[k] ? deck.refs[k].short : k; })
        .join("; ");
      leftHtml = '<div class="slide-sources">Nguồn: ' + escapeHtml(refsText) + "</div>";
    } else {
      leftHtml = '<div class="slide-sources"></div>';
    }
    var course = (deck.meta && deck.meta.course) || "TI107";
    var pageHtml =
      '<div class="slide-page">' +
      escapeHtml(course + " · " + pageLabel(deck, i)) +
      "</div>";
    return '<footer class="slide-footer">' + leftHtml + pageHtml + "</footer>";
  }

  function renderBellCircuitSvg() {
    return (
      '<svg class="circuit-svg" viewBox="0 0 540 176" role="img" aria-label="Mạch tạo cặp Bell gồm cổng Hadamard H trên q0, cổng CNOT từ q0 tới q1, và hai phép đo">' +
      '<text x="16" y="58" class="circuit-wire-label">q₀ |0⟩</text>' +
      '<text x="16" y="130" class="circuit-wire-label">q₁ |0⟩</text>' +
      '<line x1="94" y1="52" x2="514" y2="52" class="circuit-wire" />' +
      '<line x1="94" y1="124" x2="514" y2="124" class="circuit-wire" />' +
      '<rect x="148" y="24" width="56" height="56" rx="3" class="circuit-gate-h" />' +
      '<text x="176" y="59" text-anchor="middle" class="circuit-gate-h-text">H</text>' +
      '<line x1="294" y1="52" x2="294" y2="124" class="circuit-cnot-line" />' +
      '<circle cx="294" cy="52" r="9" class="circuit-cnot-ctrl" />' +
      '<circle cx="294" cy="124" r="22" class="circuit-cnot-target" />' +
      '<text x="294" y="132" text-anchor="middle" class="circuit-cnot-plus">⊕</text>' +
      '<rect x="412" y="28" width="52" height="48" rx="3" class="circuit-meas" />' +
      '<text x="438" y="57" text-anchor="middle" class="circuit-meas-text">Đo</text>' +
      '<rect x="412" y="100" width="52" height="48" rx="3" class="circuit-meas" />' +
      '<text x="438" y="129" text-anchor="middle" class="circuit-meas-text">Đo</text>' +
      "</svg>"
    );
  }

  function renderBellChartSvg(deck, chart) {
    var categories = chart.categories || [];
    var series = chart.series || [];
    var bell = deck.bell || {};
    var maxVal = 600;
    var W = 540, H = 350;
    var padL = 48, padR = 16, padT = 38, padB = 64;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var parts = [];

    parts.push(
      '<svg class="chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + escapeHtml(chart.title || "Biểu đồ") + '">'
    );
    parts.push(
      '<text x="' + (W / 2) + '" y="22" text-anchor="middle" class="chart-title">' +
      escapeHtml(chart.title || "") +
      "</text>"
    );

    for (var tick = 0; tick <= maxVal; tick += 100) {
      var gy = padT + plotH - (tick / maxVal) * plotH;
      parts.push(
        '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" class="chart-grid" />'
      );
      parts.push(
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" class="chart-axis-y">' +
        tick +
        "</text>"
      );
    }

    var groupW = categories.length ? plotW / categories.length : plotW;
    var barW = 34;
    var gap = 8;
    var seriesClasses = ["chart-bar-0", "chart-bar-1"];

    categories.forEach(function (cat, ci) {
      var groupCenter = padL + (ci + 0.5) * groupW;
      var totalBarsW = series.length * barW + Math.max(0, series.length - 1) * gap;
      var startX = groupCenter - totalBarsW / 2;

      series.forEach(function (se, si) {
        var val = bell[se.key] && bell[se.key][cat] != null ? Number(bell[se.key][cat]) : 0;
        var bh = Math.max(0, (val / maxVal) * plotH);
        var bx = startX + si * (barW + gap);
        var by = padT + plotH - bh;
        var cls = seriesClasses[si % seriesClasses.length];
        parts.push(
          '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW + '" height="' + bh.toFixed(1) + '" rx="2" class="' + cls + '" />'
        );
        parts.push(
          '<text x="' + (bx + barW / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" class="chart-val">' +
          escapeHtml(String(val)) +
          "</text>"
        );
      });

      parts.push(
        '<text x="' + groupCenter.toFixed(1) + '" y="' + (padT + plotH + 22) + '" text-anchor="middle" class="chart-axis-x">' +
        escapeHtml(cat) +
        "</text>"
      );
    });

    var legendY = H - 16;
    var legendStartX = 110;
    series.forEach(function (se, si) {
      var lx = legendStartX + si * 195;
      var cls = seriesClasses[si % seriesClasses.length];
      parts.push(
        '<rect x="' + lx + '" y="' + (legendY - 10) + '" width="12" height="12" rx="2" class="' + cls + '" />'
      );
      parts.push(
        '<text x="' + (lx + 18) + '" y="' + legendY + '" class="chart-legend">' +
        escapeHtml(se.name) +
        "</text>"
      );
    });

    parts.push("</svg>");
    return parts.join("");
  }

  function renderSurfaceGridSvg() {
    var n = 5;
    var step = 52;
    var ox = 46;
    var oy = 30;
    var parts = [
      '<svg class="surface-svg" viewBox="0 0 300 268" role="img" aria-label="Lưới 5 nhân 5 mã bề mặt gồm qubit dữ liệu và qubit kiểm tra lỗi">'
    ];
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        var x = ox + c * step;
        var y = oy + r * step;
        if (c < n - 1) {
          parts.push('<line x1="' + x + '" y1="' + y + '" x2="' + (x + step) + '" y2="' + y + '" class="surface-line" />');
        }
        if (r < n - 1) {
          parts.push('<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + step) + '" class="surface-line" />');
        }
      }
    }
    for (var r2 = 0; r2 < n; r2++) {
      for (var c2 = 0; c2 < n; c2++) {
        var cx = ox + c2 * step;
        var cy = oy + r2 * step;
        var isData = (r2 + c2) % 2 === 0;
        var isErr = r2 === 2 && c2 === 2;
        var cls = (isData ? "surface-dot-data" : "surface-dot-check") + (isErr ? " surface-dot-err" : "");
        parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="12" class="' + cls + '" />');
      }
    }
    parts.push("</svg>");
    return parts.join("");
  }

  function renderCodeHtml(code) {
    return String(code || "")
      .split("\n")
      .map(function (line) {
        var m = line.match(/^(.*?)(\s+#.*)?$/);
        var main = escapeHtml(m[1] || "");
        var comment = m[2]
          ? '<span class="code-comment">' + escapeHtml(m[2]) + "</span>"
          : "";
        return '<span class="code-line">' + (main || comment ? main + comment : " ") + "</span>";
      })
      .join("\n");
  }

  var RENDERERS = {
    cover: function (deck, s, i) {
      var meta = deck.meta || {};
      var metaLine = [meta.course, meta.date].filter(Boolean).join(" · ");
      return (
        '<div class="cover-grid">' +
        '<div class="cover-left">' +
        (s.kicker ? '<div class="slide-kicker cover-kicker">' + escapeHtml(s.kicker) + "</div>" : "") +
        '<h1 class="cover-title">' + escapeHtml(s.title) + "</h1>" +
        (s.subtitle ? '<p class="cover-subtitle">' + escapeHtml(s.subtitle) + "</p>" : "") +
        (s.question ? '<p class="cover-question">' + escapeHtml(s.question) + "</p>" : "") +
        "</div>" +
        '<div class="cover-right">' +
        renderFigure(s.image, s.image_caption, s.image_alt, "figure-plate--dark") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i, escapeHtml(metaLine))
      );
    },

    story: function (deck, s, i) {
      return (
        renderHeader(deck, s) +
        '<div class="slide-body story-body">' +
        '<div class="story-figures">' +
        renderFigure(s.image, s.image_caption, s.image_alt, "figure-plate--br") +
        renderFigure(s.diagram, s.diagram_caption, s.diagram_alt, "") +
        "</div>" +
        '<div class="story-bottom">' +
        '<div class="story-points">' + renderBullets(s.points) + "</div>" +
        '<p class="story-question">' + escapeHtml(s.question) + "</p>" +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i, s.footnote ? escapeHtml(s.footnote) : "")
      );
    },

    agenda: function (deck, s, i) {
      var cards = (s.parts || []).map(function (p, idx) {
        var numCls = idx === 0 ? "accent-br" : "accent-qb";
        return (
          '<article class="card agenda-card">' +
          '<div class="agenda-num ' + numCls + '">' + escapeHtml(p.num) + "</div>" +
          '<h2 class="agenda-head">' + escapeHtml(p.head) + "</h2>" +
          '<p class="agenda-text">' + escapeHtml(p.text) + "</p>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body agenda-body">' +
        '<div class="agenda-grid">' + cards + "</div>" +
        (s.thread ? '<p class="agenda-thread">' + escapeHtml(s.thread) + "</p>" : "") +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    qubit: function (deck, s, i) {
      var sides = [
        { data: s.left, mod: "card--br", labelCls: "accent-br" },
        { data: s.right, mod: "card--qb", labelCls: "accent-qb" }
      ];
      var cols = sides.map(function (side) {
        return (
          '<article class="card ' + side.mod + ' qubit-card">' +
          '<div class="card-kicker ' + side.labelCls + '">' + escapeHtml(side.data.label) + "</div>" +
          '<div class="math-formula qubit-formula">' + escapeHtml(side.data.formula) + "</div>" +
          renderBullets(side.data.items) +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body qubit-body">' +
        '<div class="two-col">' + cols + "</div>" +
        (s.takeaway ? '<p class="takeaway">' + escapeHtml(s.takeaway) + "</p>" : "") +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    compare: function (deck, s, i) {
      var cards = [
        { data: s.left, mod: "card--br", labelCls: "accent-br" },
        { data: s.right, mod: "card--qb", labelCls: "accent-qb" }
      ].map(function (side) {
        return (
          '<article class="card ' + side.mod + ' compare-card">' +
          '<div class="card-kicker ' + side.labelCls + '">' + escapeHtml(side.data.label) + "</div>" +
          '<div class="math-formula compare-formula">' + escapeHtml(side.data.formula) + "</div>" +
          '<p class="compare-caption">' + escapeHtml(side.data.caption) + "</p>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body compare-body">' +
        '<div class="compare-grid">' +
        '<div class="compare-left">' + cards + "</div>" +
        '<div class="compare-right">' +
        renderFigure(s.diagram, s.diagram_caption, s.diagram_alt, "") +
        "</div>" +
        "</div>" +
        (s.takeaway ? '<p class="takeaway">' + escapeHtml(s.takeaway) + "</p>" : "") +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "formula-grid": function (deck, s, i) {
      var formulas = s.formulas || [];
      var cards = formulas.map(function (f, idx) {
        var isLast = idx === formulas.length - 1;
        return (
          '<article class="card ' + (isLast ? "card--br" : "card--qb") + ' formula-card">' +
          '<div class="card-kicker ' + (isLast ? "accent-br" : "accent-qb") + '">' + escapeHtml(f.name) + "</div>" +
          '<div class="math-formula formula-grid-math">' + escapeHtml(f.formula) + "</div>" +
          (f.caption ? '<p class="formula-card-cap">' + escapeHtml(f.caption) + "</p>" : "") +
          "</article>"
        );
      }).join("");
      var pts = (s.points || []).map(function (p, idx) {
        var isLast = idx === s.points.length - 1;
        return (
          '<div class="numbered-point">' +
          '<span class="badge ' + (isLast ? "badge--br" : "badge--qb") + '">' + (idx + 1) + "</span>" +
          '<p class="numbered-point-text">' + escapeHtml(p) + "</p>" +
          "</div>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body formula-grid-body">' +
        '<div class="formula-grid-cards">' + cards + "</div>" +
        '<div class="formula-grid-points">' + pts + "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "image-stats": function (deck, s, i) {
      var mods = ["card--br", "card--qb", "card--qb card--strong"];
      var valCls = ["accent-br", "accent-qb", "accent-ink"];
      var stats = (s.stats || []).map(function (st, idx) {
        return (
          '<article class="card ' + (mods[idx] || "") + ' stat-card">' +
          '<div class="math-formula stat-value ' + (valCls[idx] || "") + '">' + escapeHtml(st.value) + "</div>" +
          '<div class="stat-label">' + escapeHtml(st.label) + "</div>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body image-stats-body">' +
        '<div class="image-stats-grid">' +
        '<div class="image-stats-fig">' +
        renderFigure(s.image, s.image_caption, s.image_alt, "") +
        "</div>" +
        '<div class="image-stats-col">' + stats + "</div>" +
        "</div>" +
        (s.footnote ? '<p class="body-footnote">' + escapeHtml(s.footnote) + "</p>" : "") +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "circuit-chart": function (deck, s, i) {
      var steps = (s.steps || []).map(function (st, idx) {
        return (
          '<div class="circuit-step">' +
          '<span class="pill ' + (idx ? "pill--br" : "pill--qb") + '">' + escapeHtml(st.gate) + "</span>" +
          '<span class="circuit-step-text">' + escapeHtml(st.text) + "</span>" +
          "</div>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body circuit-body">' +
        '<div class="circuit-left">' +
        '<div class="card circuit-card">' + renderBellCircuitSvg() + "</div>" +
        '<div class="circuit-steps">' + steps + "</div>" +
        (s.takeaway ? '<p class="circuit-takeaway">' + escapeHtml(s.takeaway) + "</p>" : "") +
        "</div>" +
        '<div class="circuit-right">' +
        '<div class="chart-wrap">' + renderBellChartSvg(deck, s.chart || {}) + "</div>" +
        (s.caption ? '<p class="chart-caption">' + escapeHtml(s.caption) + "</p>" : "") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "code-result": function (deck, s, i) {
      var bell = deck.bell || {};
      var resCards = (s.results || []).map(function (r, idx) {
        var counts = bell[r.key] || {};
        var shown = (r.show || [])
          .map(function (k) { return escapeHtml(k + ": " + counts[k]); })
          .join('<span class="result-sep"></span>');
        return (
          '<article class="card ' + (idx ? "card--br" : "card--qb") + ' result-card">' +
          '<div class="result-label ' + (idx ? "accent-br" : "accent-qb") + '">' + escapeHtml(r.label) + "</div>" +
          '<div class="result-counts">' + shown + "</div>" +
          '<div class="result-rest">' + escapeHtml(r.rest + ": 0") + "</div>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body code-result-body">' +
        '<div class="card code-card">' +
        '<div class="code-card-head">demo/bell_state.py · Qiskit + AerSimulator</div>' +
        '<pre class="code-pre"><code>' + renderCodeHtml(s.code) + "</code></pre>" +
        "</div>" +
        '<div class="code-right">' +
        resCards +
        (s.takeaway ? '<p class="code-takeaway">' + escapeHtml(s.takeaway) + "</p>" : "") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    protocol: function (deck, s, i) {
      var steps = (s.steps || []).map(function (st, idx) {
        var isClassic = idx === 2;
        return (
          '<div class="protocol-step">' +
          '<span class="badge ' + (isClassic ? "badge--br" : "badge--qb") + '">' + (idx + 1) + "</span>" +
          '<div class="protocol-step-body">' +
          '<div class="protocol-who ' + (isClassic ? "accent-br" : "accent-qb") + '">' + escapeHtml(st.who) + "</div>" +
          '<p class="protocol-text">' + escapeHtml(st.text) + "</p>" +
          "</div>" +
          "</div>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body protocol-body">' +
        '<div class="protocol-left">' +
        '<div class="protocol-steps">' + steps + "</div>" +
        '<div class="card protocol-facts">' + renderBullets(s.facts, "bullet-list bullet-list--compact") + "</div>" +
        "</div>" +
        '<div class="protocol-right">' +
        renderFigure(s.image, s.image_caption, s.image_alt, "") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    rows: function (deck, s, i) {
      var pillMods = ["pill--qb", "pill--br", "pill--red"];
      var items = (s.rows || []).map(function (r, idx) {
        var tagLower = String(r.tag || "").toLowerCase();
        var mod = pillMods[idx % pillMods.length];
        if (tagLower.indexOf("cần") !== -1) mod = "pill--qb";
        else if (tagLower.indexOf("chưa") !== -1) mod = "pill--br";
        else if (tagLower.indexOf("ngộ") !== -1) mod = "pill--red";
        return (
          '<article class="card row-card">' +
          '<div class="row-pill-col"><span class="pill row-pill ' + mod + '">' + escapeHtml(r.tag) + "</span></div>" +
          '<div class="row-content">' +
          '<h2 class="row-head">' + escapeHtml(r.head) + "</h2>" +
          '<p class="row-text">' + escapeHtml(r.text) + "</p>" +
          "</div>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body rows-body">' + items + "</div>" +
        renderFooter(deck, s, i)
      );
    },

    cards3: function (deck, s, i) {
      var mods = ["card--qb", "card--br", "card--qb"];
      var lbls = ["accent-qb", "accent-br", "accent-qb"];
      var cards = (s.cards || []).map(function (c, idx) {
        return (
          '<article class="card ' + mods[idx % 3] + ' cards3-card">' +
          '<h2 class="cards3-label ' + lbls[idx % 3] + '">' + escapeHtml(c.label) + "</h2>" +
          '<div class="cards3-stat">' + escapeHtml(c.stat) + "</div>" +
          '<div class="cards3-stat-label">' + escapeHtml(c.stat_label || "") + "</div>" +
          '<p class="cards3-text">' + escapeHtml(c.text) + "</p>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body cards3-body">' +
        '<div class="cards3-grid">' + cards + "</div>" +
        (s.footnote ? '<p class="body-footnote body-footnote--italic">' + escapeHtml(s.footnote) + "</p>" : "") +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "two-panel": function (deck, s, i) {
      return (
        renderHeader(deck, s) +
        '<div class="slide-body two-panel-body">' +
        '<div class="two-panel-grid">' +
        '<article class="card card--br panel-card">' +
        '<h2 class="panel-label accent-br">' + escapeHtml(s.left.label) + "</h2>" +
        renderBullets(s.left.items) +
        "</article>" +
        '<div class="panel-arrow" aria-hidden="true">→</div>' +
        '<article class="card card--qb panel-card">' +
        '<h2 class="panel-label accent-qb">' + escapeHtml(s.right.label) + "</h2>" +
        renderBullets(s.right.items) +
        "</article>" +
        "</div>" +
        '<div class="card card--qb panel-takeaway">' + escapeHtml(s.takeaway) + "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    loop: function (deck, s, i) {
      var qSteps = (s.loop || []).filter(function (l) { return l.who === "Máy lượng tử"; });
      var cStep = (s.loop || []).find(function (l) { return l.who === "Máy cổ điển"; }) || { text: "" };
      var qHtml = qSteps.map(function (st, idx) {
        return (
          '<div class="loop-step">' +
          '<span class="badge badge--qb">' + (idx + 1) + "</span>" +
          '<p class="loop-step-text">' + escapeHtml(st.text) + "</p>" +
          "</div>"
        );
      }).join("");
      var resHtml = (s.results || []).map(function (r) {
        return (
          '<article class="card loop-result-card">' +
          '<div class="loop-year">' + escapeHtml(r.year) + "</div>" +
          '<p class="loop-result-text">' + escapeHtml(r.text) + "</p>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body loop-body">' +
        '<div class="loop-top">' +
        '<article class="card card--qb loop-box">' +
        '<div class="card-kicker accent-qb">MÁY LƯỢNG TỬ</div>' +
        qHtml +
        "</article>" +
        '<div class="loop-arrows" aria-hidden="true">' +
        '<div class="loop-arrow-item loop-arrow-qb"><span class="math-formula">E(θ)</span><span class="loop-arrow-sym">⟶</span></div>' +
        '<div class="loop-arrow-item loop-arrow-br"><span class="loop-arrow-sym">⟵</span><span>θ mới</span></div>' +
        "</div>" +
        '<article class="card card--br loop-box">' +
        '<div class="card-kicker accent-br">MÁY CỔ ĐIỂN</div>' +
        '<div class="loop-step">' +
        '<span class="badge badge--br">3</span>' +
        '<p class="loop-step-text">' + escapeHtml(cStep.text) + "</p>" +
        "</div>" +
        (s.principle ? '<p class="loop-principle">' + escapeHtml(s.principle) + "</p>" : "") +
        "</article>" +
        "</div>" +
        '<div class="loop-results">' + resHtml + "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "grid-stats": function (deck, s, i) {
      var stats = (s.stats || []).map(function (st, idx) {
        return (
          '<article class="card grid-stat-card">' +
          '<div class="grid-stat-value ' + (idx % 2 ? "accent-qb" : "accent-br") + '">' + escapeHtml(st.value) + "</div>" +
          '<div class="grid-stat-label">' + escapeHtml(st.label) + "</div>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body grid-stats-body">' +
        '<div class="card surface-card">' +
        renderSurfaceGridSvg() +
        '<div class="surface-legend">' +
        '<span><span class="accent-br">●</span> qubit giữ dữ liệu</span>' +
        '<span><span class="accent-qb">●</span> qubit kiểm tra lỗi</span>' +
        "</div>" +
        '<p class="surface-explain">' + escapeHtml(s.explain) + "</p>" +
        "</div>" +
        '<div class="grid-stats-right">' +
        '<h2 class="grid-stats-title">' + escapeHtml(s.stats_title) + "</h2>" +
        '<div class="grid-stats-cards">' + stats + "</div>" +
        (s.footnote ? '<p class="grid-stats-footnote">' + escapeHtml(s.footnote) + "</p>" : "") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    quad: function (deck, s, i) {
      var cells = (s.cells || []).map(function (c, idx) {
        return (
          '<article class="card quad-card">' +
          '<div class="quad-head-row">' +
          '<span class="quad-num">0' + (idx + 1) + "</span>" +
          '<h2 class="quad-head">' + escapeHtml(c.head) + "</h2>" +
          "</div>" +
          '<p class="quad-text">' + escapeHtml(c.text) + "</p>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body quad-body">' + cells + "</div>" +
        renderFooter(deck, s, i)
      );
    },

    conclusion: function (deck, s, i) {
      var pts = (s.points || []).map(function (p, idx) {
        return (
          '<div class="conclusion-point">' +
          '<span class="badge badge--gold">' + (idx + 1) + "</span>" +
          '<div class="conclusion-point-body">' +
          '<h2 class="conclusion-head">' + escapeHtml(p.head) + "</h2>" +
          '<p class="conclusion-text">' + escapeHtml(p.text) + "</p>" +
          "</div>" +
          "</div>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body conclusion-body">' +
        '<div class="conclusion-left">' + pts + "</div>" +
        '<div class="conclusion-right">' +
        renderFigure(s.image, s.image_caption, s.image_alt, "figure-plate--dark") +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    qa: function (deck, s, i) {
      var items = (s.qa || []).map(function (it, idx) {
        return (
          '<article class="card qa-card">' +
          '<div class="qa-pill-col"><span class="pill pill--br qa-pill">Hỏi ' + (idx + 1) + "</span></div>" +
          '<div class="qa-content">' +
          '<h2 class="qa-q">' + escapeHtml(it.q) + "</h2>" +
          '<p class="qa-a">' + escapeHtml(it.a) + "</p>" +
          "</div>" +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body qa-body">' + items + "</div>" +
        renderFooter(deck, s, i)
      );
    },

    "two-cards": function (deck, s, i) {
      var cards = (s.cards || []).map(function (c, idx) {
        return (
          '<article class="card ' + (idx ? "card--br" : "card--qb") + ' two-cards-item">' +
          '<h2 class="two-cards-label ' + (idx ? "accent-br" : "accent-qb") + '">' + escapeHtml(c.label) + "</h2>" +
          '<div class="two-cards-formula' + (c.formula_math === false ? "" : " math-formula") + '">' +
          escapeHtml(c.formula) +
          "</div>" +
          renderBullets(c.items) +
          "</article>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body two-cards-body">' + cards + "</div>" +
        renderFooter(deck, s, i)
      );
    },

    timeline: function (deck, s, i) {
      var events = s.events || [];
      var cols = events.map(function (e, idx) {
        var up = idx % 2 === 0;
        var isTheory = e.kind === "ly-thuyet";
        var colCls = isTheory ? "accent-br" : "accent-qb";
        var dotCls = isTheory ? "tl-dot--br" : "tl-dot--qb";
        var cardHtml =
          '<article class="card tl-card">' +
          '<div class="tl-year ' + colCls + '">' + escapeHtml(e.year) + "</div>" +
          '<h2 class="tl-head">' + escapeHtml(e.head) + "</h2>" +
          '<p class="tl-text">' + escapeHtml(e.text) + "</p>" +
          "</article>";
        return (
          '<div class="tl-col ' + (up ? "tl-col--up" : "tl-col--down") + '">' +
          '<div class="tl-slot tl-slot-top">' + (up ? cardHtml + '<div class="tl-stem"></div>' : "") + "</div>" +
          '<div class="tl-node"><span class="tl-dot ' + dotCls + '"></span></div>' +
          '<div class="tl-slot tl-slot-bottom">' + (!up ? '<div class="tl-stem"></div>' + cardHtml : "") + "</div>" +
          "</div>"
        );
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body timeline-body">' +
        '<div class="tl-track">' +
        '<div class="tl-axis" aria-hidden="true"></div>' +
        '<div class="tl-cols">' + cols + "</div>" +
        "</div>" +
        "</div>" +
        renderFooter(deck, s, i)
      );
    },

    refs: function (deck, s, i) {
      var keys = s.sources || [];
      var half = Math.ceil(keys.length / 2);
      var cols = [keys.slice(0, half), keys.slice(half)].map(function (colKeys, ci) {
        var rows = colKeys.map(function (k, j) {
          var num = ci * half + j + 1;
          var full = deck.refs && deck.refs[k] ? deck.refs[k].full : k;
          return (
            '<li class="ref-item">' +
            '<span class="ref-num">[' + num + "]</span> " +
            escapeHtml(full) +
            "</li>"
          );
        }).join("");
        return '<ol class="refs-col">' + rows + "</ol>";
      }).join("");
      return (
        renderHeader(deck, s) +
        '<div class="slide-body refs-body">' + cols + "</div>" +
        renderFooter(deck, s, i, s.note ? escapeHtml(s.note) : "")
      );
    }
  };

  function renderSlide(deck, i) {
    var s = deck.slides[i];
    if (!s) throw new Error("Không có slide ở chỉ số: " + i);
    var fn = RENDERERS[s.layout];
    if (!fn) throw new Error("Thiếu layout: " + s.layout);
    var isDark = s.layout === "cover" || s.layout === "conclusion";
    var cls = "slide slide--" + escapeHtml(s.layout) + (isDark ? " slide--dark" : "");
    var notesHtml = '<aside class="notes">' + escapeHtml(s.notes || "") + "</aside>";
    return (
      '<section class="' + cls + '" data-index="' + i + '" data-id="' + escapeHtml(s.id || "") + '">' +
      fn(deck, s, i) +
      notesHtml +
      "</section>"
    );
  }

  var DeckCore = {
    escapeHtml: escapeHtml,
    clampIndex: clampIndex,
    pageLabel: pageLabel,
    indexFromHash: indexFromHash,
    renderSlide: renderSlide
  };

  function bootstrap(deck) {
    var stage = document.getElementById("deck-stage");
    var viewport = document.getElementById("deck-viewport");
    var notesDrawer = document.getElementById("notes-drawer");
    var notesBody = document.getElementById("notes-body");
    var notesLabel = document.getElementById("notes-slide-label");
    var prevBtn = document.getElementById("nav-prev");
    var nextBtn = document.getElementById("nav-next");
    if (!stage || !viewport) return;

    if (deck.meta && deck.meta.title) {
      document.title = deck.meta.title;
    }

    var total = deck.slides.length;
    var html = [];
    for (var i = 0; i < total; i++) {
      html.push(renderSlide(deck, i));
    }
    stage.innerHTML = html.join("");

    var slideEls = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
    var current = indexFromHash(window.location.hash, deck);
    var notesOpen = false;

    function updateScale() {
      var rect = viewport.getBoundingClientRect();
      var scale = Math.min(rect.width / 1280, rect.height / 720);
      if (!Number.isFinite(scale) || scale <= 0) scale = 1;
      stage.style.transform = "scale(" + scale + ")";
    }

    function renderNotesFor(idx) {
      if (!notesBody) return;
      var aside = slideEls[idx] && slideEls[idx].querySelector("aside.notes");
      notesBody.textContent = aside ? aside.textContent : "";
      if (notesLabel) {
        notesLabel.textContent =
          pageLabel(deck, idx) + " — " + (deck.slides[idx] ? deck.slides[idx].title : "");
      }
    }

    function showSlide(idx, syncHash) {
      current = clampIndex(idx, total);
      for (var k = 0; k < slideEls.length; k++) {
        var active = k === current;
        slideEls[k].classList.toggle("is-active", active);
        slideEls[k].setAttribute("aria-hidden", active ? "false" : "true");
      }
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === total - 1;
      renderNotesFor(current);
      if (syncHash && deck.slides[current] && deck.slides[current].id) {
        var targetHash = "#" + deck.slides[current].id;
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
      }
    }

    function toggleNotes() {
      notesOpen = !notesOpen;
      document.body.classList.toggle("notes-open", notesOpen);
      if (notesDrawer) notesDrawer.setAttribute("aria-hidden", notesOpen ? "false" : "true");
      updateScale();
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { showSlide(current - 1, true); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showSlide(current + 1, true); });

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        showSlide(current + 1, true);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        showSlide(current - 1, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        showSlide(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        showSlide(total - 1, true);
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        toggleNotes();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    });

    window.addEventListener("hashchange", function () {
      var idx = indexFromHash(window.location.hash, deck);
      if (idx !== current) showSlide(idx, false);
    });

    window.addEventListener("resize", updateScale);
    document.addEventListener("fullscreenchange", updateScale);

    showSlide(current, Boolean(window.location.hash));
    updateScale();
  }

  if (typeof document !== "undefined" && typeof window !== "undefined" && window.DECK) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { bootstrap(window.DECK); });
    } else {
      bootstrap(window.DECK);
    }
  }

  if (typeof module !== "undefined" && module.exports) module.exports = DeckCore;
  if (typeof window !== "undefined") window.DeckCore = DeckCore;
})();
