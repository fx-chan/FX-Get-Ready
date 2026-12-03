(function () {
  "use strict";

  var CSRF = (document.querySelector('meta[name="csrf-token"]') || {}).content || "";

  function store(op, k, v) {
    try {
      if (op === "get") return localStorage.getItem(k);
      if (op === "set") localStorage.setItem(k, v);
    } catch (e) { /* storage unavailable: drafts just won't persist */ }
    return null;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // TeX written in lessons and statements ($...$ placeholders rendered by the server as .math).
  function renderMath(root) {
    if (!window.katex) return;
    (root || document).querySelectorAll(".math:not([data-done])").forEach(function (el) {
      try {
        katex.render(el.textContent, el, { displayMode: el.dataset.display === "1", throwOnError: false });
      } catch (e) { /* leave the raw TeX visible */ }
      el.dataset.done = "1";
    });
  }

  // Live preview of a typed matrix / vector, so the student sees how the input is read.
  function toTex(cell) {
    return cell.replace(/sqrt\(([^()]*)\)/g, "\\sqrt{$1}").replace(/√(\w+)/g, "\\sqrt{$1}")
      .replace(/\bpi\b/g, "\\pi").replace(/\*/g, "\\cdot ");
  }

  function previewRows(text) {
    var blocks = text.trim().split(/\n\s*\n/);
    return blocks.map(function (block) {
      var rows = block.split(/[;\n]/).map(function (line) {
        line = line.trim().replace(/^[\[(|]+|[\])|]+$/g, "");
        if (!line) return null;
        var cells = line.indexOf(",") >= 0 ? line.split(",") : line.split(/\s+/);
        return cells.map(function (c) { return toTex(c.trim()); }).join(" & ");
      }).filter(Boolean);
      return rows.length ? "\\begin{bmatrix}" + rows.join(" \\\\ ") + "\\end{bmatrix}" : "";
    }).join("\\quad ");
  }

  function updatePreview(part) {
    var box = part.querySelector(".ans-preview");
    var input = part.querySelector(".js-value");
    if (!box || !input || !window.katex) return;
    var tex = input.value.trim() ? previewRows(input.value) : "";
    if (!tex) { box.innerHTML = ""; return; }
    try { katex.render(tex, box, { throwOnError: false, displayMode: false }); } catch (e) { box.textContent = ""; }
  }

  function collect(root) {
    var answers = {};
    root.querySelectorAll(".ans-part").forEach(function (part) {
      var kind = part.dataset.kind;
      var item = {};
      if (kind === "choice") {
        var picked = part.querySelector("input[type=radio]:checked");
        item.value = picked ? picked.value : null;
      } else if (kind === "multi") {
        item.value = Array.prototype.map.call(part.querySelectorAll(".ans-options input:checked"), function (i) { return i.value; });
      } else {
        item.value = part.querySelector(".js-value").value;
      }
      var none = part.querySelector(".js-none");
      item.none = !!(none && none.checked);
      answers[part.dataset.id] = item;
    });
    return answers;
  }

  function restore(root, saved) {
    Object.keys(saved || {}).forEach(function (id) {
      var part = root.querySelector('.ans-part[data-id="' + id + '"]');
      if (!part) return;
      var item = saved[id] || {};
      var input = part.querySelector(".js-value");
      if (input && typeof item.value === "string" && !input.value) input.value = item.value;
      if (part.dataset.kind === "choice" && item.value != null) {
        var r = part.querySelector('input[type=radio][value="' + item.value + '"]');
        if (r && !part.querySelector("input[type=radio]:checked")) r.checked = true;
      }
      if (part.dataset.kind === "multi" && Array.isArray(item.value) && !part.querySelector(".ans-options input:checked")) {
        item.value.forEach(function (v) {
          var c = part.querySelector('.ans-options input[value="' + v + '"]');
          if (c) c.checked = true;
        });
      }
      var none = part.querySelector(".js-none");
      if (none && item.none) none.checked = true;
      syncNone(part);
    });
  }

  function syncNone(part) {
    var none = part.querySelector(".js-none");
    var input = part.querySelector(".js-value");
    if (none && input) input.disabled = none.checked;
  }

  // CPUSim-like editor: two fields (instructions from 0, data from 1024) with a gutter of cell addresses.
  // The answer sent to the server is "PROGRAM\n…\nDATA\n…\nEND", the format of the CPUSim export.
  function splitCpusim(text) {
    var m = /^[ \t]*PROGRAM[ \t]*\r?\n([\s\S]*?)(?:^[ \t]*DATA[ \t]*\r?\n([\s\S]*?))?^[ \t]*END[ \t]*$/im.exec(text || "");
    if (!m) return null;
    return { prog: (m[1] || "").replace(/\n+$/, ""), data: (m[2] || "").replace(/\n+$/, "") };
  }

  function gutterText(text, start) {
    var addr = start;
    return text.replace(/\r/g, "").split("\n").map(function (row) {
      return /^\s*;/.test(row) ? "" : String(addr++);
    }).join("\n");
  }

  function setupCpusim(part) {
    var editor = part.querySelector(".cpusim-editor");
    if (!editor) return;
    var value = part.querySelector(".js-value");
    var prog = editor.querySelector(".cs-prog");
    var data = editor.querySelector(".cs-data");
    var parts = splitCpusim(value.value);
    prog.value = parts ? parts.prog : value.value;
    data.value = parts ? parts.data : "";
    if (!data.value) data.value = editor.dataset.example || "";

    function gutter(area, start) {
      var g = area.parentNode.querySelector(".cs-gutter");
      g.textContent = gutterText(area.value, start) + "\n";
      g.scrollTop = area.scrollTop;
    }
    function compose() {
      value.value = "PROGRAM\n" + prog.value + "\nDATA\n" + data.value + "\nEND";
    }
    [[prog, 0], [data, 1024]].forEach(function (pair) {
      var area = pair[0], start = pair[1];
      area.addEventListener("input", function () {
        if (area === prog) {
          var pasted = splitCpusim(prog.value);      // a whole export pasted into the program field
          if (pasted) { prog.value = pasted.prog; if (pasted.data) data.value = pasted.data; gutter(data, 1024); }
        }
        gutter(area, start);
        compose();
      });
      area.addEventListener("scroll", function () { area.parentNode.querySelector(".cs-gutter").scrollTop = area.scrollTop; });
      area.addEventListener("keydown", function (e) {
        if (e.key !== "Tab" || e.ctrlKey || e.altKey || e.metaKey) return;
        e.preventDefault();                          // Tab indents like in the CPUSim editor
        var s = area.selectionStart;
        area.setRangeText("\t", s, area.selectionEnd, "end");
        area.dispatchEvent(new Event("input", { bubbles: true }));
      });
      gutter(area, start);
    });
    compose();
  }

  function startTimer(onEnd) {
    var el = document.getElementById("exam-timer");
    if (!el) return;
    var end = Date.now() + Number(el.dataset.remaining) * 1000;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000));
      el.textContent = pad(Math.floor(left / 3600)) + ":" + pad(Math.floor(left / 60) % 60) + ":" + pad(left % 60);
      el.classList.toggle("soon", left <= 600);
      el.classList.toggle("last", left <= 60);
      if (left === 0) { clearInterval(timer); onEnd(); }
    }
    var timer = setInterval(tick, 1000);
    tick();
  }

  function init(root) {
    var draftKey = "answers:" + root.dataset.key;
    var resultEl = root.querySelector(".js-result");
    var button = root.querySelector(".js-check");
    var finishUrl = root.dataset.finishUrl;

    try { restore(root, JSON.parse(store("get", draftKey) || "{}")); } catch (e) { /* bad draft */ }

    root.querySelectorAll(".ans-part").forEach(function (part) {
      setupCpusim(part);
      updatePreview(part);
      part.addEventListener("input", function () {
        updatePreview(part);
        part.classList.remove("ok", "wrong", "invalid");
        store("set", draftKey, JSON.stringify(collect(root)));
      });
      part.addEventListener("change", function () {
        syncNone(part);
        store("set", draftKey, JSON.stringify(collect(root)));
      });
      syncNone(part);
    });

    if (finishUrl) {
      // Timed exam: one submit, nothing is graded before it. It also runs by itself at 00:00.
      var sent = false;
      var finish = function () {
        if (sent) return;
        sent = true;
        button.disabled = true;
        resultEl.innerHTML = '<p class="pending"><span class="spinner"></span>' + esc(t("Kontrolujem…")) + "</p>";
        fetch(finishUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-CSRF-Token": CSRF },
          body: JSON.stringify({ answers: collect(root) })
        }).then(function (r) {
          if (!r.ok && r.status !== 409) throw new Error("HTTP " + r.status);
          try { localStorage.removeItem(draftKey); } catch (e) { /* nothing to clear */ }
          location.reload();
        }).catch(function (err) {
          sent = false;
          button.disabled = false;
          resultEl.innerHTML = '<div class="verdict IE">' + esc(err.message) + "</div>";
        });
      };
      button.addEventListener("click", function () {
        askInline(button, t("Naozaj odovzdať písomku?"), finish);
      });
      startTimer(finish);
      return;
    }

    button.addEventListener("click", function () {
      if (root.dataset.loggedIn !== "1") {
        resultEl.innerHTML = '<div class="verdict INFO">' + esc(t("Na kontrolu odpovedí sa prihláste.")) +
          ' <a class="btn primary sm" href="' + esc(root.dataset.loginUrl) + '">' + esc(t("Prihlásiť")) + "</a></div>";
        return;
      }
      button.disabled = true;
      resultEl.innerHTML = '<p class="pending"><span class="spinner"></span>' + esc(t("Kontrolujem…")) + "</p>";
      fetch(root.dataset.checkUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": CSRF },
        body: JSON.stringify({ answers: collect(root) })
      }).then(function (r) {
        return r.json().then(function (data) { return { ok: r.ok, data: data }; });
      }).then(function (res) {
        if (!res.ok) throw new Error(res.data.error || "Chyba");
        show(res.data);
      }).catch(function (err) {
        resultEl.innerHTML = '<div class="verdict IE">' + esc(err.message) + "</div>";
      }).then(function () { button.disabled = false; });
    });

    function show(data) {
      Object.keys(data.parts).forEach(function (id) {
        var part = root.querySelector('.ans-part[data-id="' + id + '"]');
        if (!part) return;
        var res = data.parts[id];
        part.classList.remove("ok", "wrong", "invalid");
        part.classList.add(res.status);
        part.querySelector(".ans-msg").textContent = res.message || "";
      });
      var ac = data.verdict === "AC";
      resultEl.innerHTML = '<div class="verdict ' + (ac ? "AC" : "WA") + '">' +
        esc(ac ? "✓ " + t("Všetko správne!") : t("Správne {a} z {b}. Opravte červené časti.", { a: data.passed, b: data.total })) + "</div>";
      if (ac) {
        var drill = root.closest(".drill");
        if (drill) drill.classList.add("solved");
      }
    }
  }

  renderMath(document);
  document.querySelectorAll(".answer-widget").forEach(init);

  // Inline yes/no next to the button instead of window.confirm (some embedded browsers cancel dialogs).
  function askInline(btn, question, yes) {
    if (btn.nextElementSibling && btn.nextElementSibling.classList.contains("ask-inline")) return;
    var box = document.createElement("span");
    box.className = "ask-inline";
    box.innerHTML = '<span class="ask-q">' + esc(question) + '</span> <button type="button" class="btn primary sm ask-y">' +
      esc(t("Áno")) + '</button> <button type="button" class="btn sm ask-n">' + esc(t("Nie")) + "</button>";
    btn.hidden = true;
    btn.insertAdjacentElement("afterend", box);
    box.addEventListener("click", function (e) {
      var y = e.target.closest(".ask-y"), n = e.target.closest(".ask-n");
      if (!y && !n) return;
      box.remove();
      btn.hidden = false;
      if (y) yes();
    });
  }

  // pause / resume a running exam: the server stops the clock, the page reloads
  ["exam-pause", "exam-resume"].forEach(function (id) {
    var b = document.getElementById(id);
    if (!b) return;
    b.addEventListener("click", function () {
      b.disabled = true;
      fetch(b.dataset.url, { method: "POST", headers: { "X-CSRF-Token": CSRF } }).then(function () { location.reload(); });
    });
  });

  var startBtn = document.getElementById("exam-start");
  if (startBtn) {
    startBtn.addEventListener("click", function () {
      askInline(startBtn, t("Spustiť písomku? Čas sa začne odpočítavať a nedá sa zastaviť."), function () {
        startBtn.disabled = true;
        fetch(startBtn.dataset.url, { method: "POST", headers: { "X-CSRF-Token": CSRF } }).then(function () { location.reload(); });
      });
    });
  }
})();
