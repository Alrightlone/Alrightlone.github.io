/* Shell view engine. Plain DOM, no dependencies. */
(function () {
  "use strict";

  var data = window.shellData;
  if (!data) return;

  var screenEl = document.getElementById("screen");
  var logEl = document.getElementById("log");
  var form = document.getElementById("prompt");
  var input = document.getElementById("line");
  var cwdEl = document.getElementById("cwd");
  var welcomeEl = document.getElementById("welcome");
  var themeBtn = document.getElementById("theme");

  var root = "/home/junhan";
  var cwd = "";
  var history = [];
  var histIndex = 0;
  var draft = "";
  var files = {};

  /* ---------------- DOM helpers ---------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function safeHref(href) {
    if (typeof href !== "string") return null;
    if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /^#/.test(href)) return href;
    if (/^[\w.\-\/]+\.(pdf|png|jpe?g|gif|svg|html)$/i.test(href)) return href;
    return null;
  }

  var MARKUP = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g;

  /* Renders **bold**, [label](href) and `inline code` from site content. */
  function rich(text) {
    var frag = document.createDocumentFragment();
    var last = 0;
    var m;
    MARKUP.lastIndex = 0;
    while ((m = MARKUP.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      if (m[1] !== undefined) {
        frag.appendChild(el("strong", null, m[1]));
      } else if (m[2] !== undefined) {
        var href = safeHref(m[3]);
        if (href) {
          var a = el("a", null, m[2]);
          a.href = href;
          if (/^https?:/i.test(href)) {
            a.target = "_blank";
            a.rel = "noopener";
          }
          frag.appendChild(a);
        } else {
          frag.appendChild(document.createTextNode(m[2]));
        }
      } else {
        frag.appendChild(el("span", "cyan", m[4]));
      }
      last = MARKUP.lastIndex;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  function out() {
    var div = el("div", "out");
    for (var i = 0; i < arguments.length; i++) {
      var part = arguments[i];
      if (part == null || part === false) continue;
      if (typeof part === "string") div.appendChild(rich(part));
      else if (part.nodeType) div.appendChild(part);
    }
    logEl.appendChild(div);
    return div;
  }

  function blank() {
    logEl.appendChild(el("div", "out", ""));
  }

  function rule() {
    var div = el("div", "out");
    div.appendChild(el("hr", "rule"));
    logEl.appendChild(div);
  }

  function promptText() {
    return "junhan@westlake:~" + (cwd ? "/" + cwd : "") + "$";
  }

  function echo(raw) {
    var line = el("div", "input-echo", raw);
    line.setAttribute("data-prompt", promptText());
    logEl.appendChild(line);
  }

  function scrollDown() {
    screenEl.scrollTop = screenEl.scrollHeight;
  }

  function focusLine() {
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
    scrollDown();
  }

  /* ---------------- Virtual filesystem ---------------- */

  function buildFiles() {
    files = {};
    function add(path, type, text, href) {
      files[path] = { type: type, text: text || "", href: href || null };
    }
    function paperText(p) {
      return [
        p.title,
        p.authors.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
        p.venue + (p.badge ? " · " + p.badge : ""),
        p.summary,
        (p.links || []).map(function (l) { return l[0] + ": " + l[1]; }).join("\n")
      ].join("\n\n");
    }

    add("", "dir");
    add("papers", "dir");
    add("links", "dir");
    add("about.md", "file", data.bio.join("\n\n"));
    add("research.md", "file", data.research);
    add("journey.md", "file", data.journey.map(function (r) {
      return r.when + "  " + r.what + " — " + r.where;
    }).join("\n"));
    add("news.md", "file", data.news.map(function (n) {
      return n.date + "  " + n.text;
    }).join("\n\n"));
    add("contact.md", "file", [
      "email    " + data.email,
      "scholar  " + data.links.scholar,
      "github   " + data.links.github,
      "linkedin " + data.links.linkedin,
      "blog     " + data.links.blog,
      "x        " + data.links.x
    ].join("\n"));
    add("education.md", "file", data.education.map(function (e) {
      return e.when + "  " + e.what + " — " + e.where;
    }).join("\n"));
    add("awards.md", "file", data.awards.map(function (a) {
      return a.year + "  " + a.text;
    }).join("\n"));
    add("services.md", "file", data.services.join("\n"));
    add("cv.pdf", "pdf", "Junhan Zhu · CV", data.links.cv);
    add("photo.jpg", "photo", "Junhan Zhu", "images/images/JunhanZhu2.png");

    data.papers.forEach(function (p) {
      add("papers/" + p.id + ".md", "paper", paperText(p), null, p);
    });
    add("projects", "dir");
    data.projects.forEach(function (p) {
      add("projects/" + p.id + ".md", "project",
        p.title + "\n\n" + p.summary + "\n\n" + p.links.map(function (l) {
          return l[0] + ": " + l[1];
        }).join("\n"));
    });
    Object.keys(data.links).forEach(function (name) {
      add("links/" + name, "url", data.links[name], data.links[name]);
    });
  }

  function resolve(path) {
    if (!path || path === "." || path === "~" || path === root) return "";
    if (path === "..") return cwd.split("/").filter(Boolean).slice(0, -1).join("/");
    if (path.indexOf(root + "/") === 0) path = path.slice(root.length + 1);
    if (path.charAt(0) === "/" || path.indexOf("~/") === 0) return path.replace(/^\/|^~\//, "");
    var base = path.indexOf("./") === 0 ? path.slice(2) : path;
    return (cwd ? cwd + "/" : "") + base;
  }

  function children(dir) {
    var prefix = dir ? dir + "/" : "";
    var seen = {};
    Object.keys(files).forEach(function (path) {
      if (!path || path.indexOf(prefix) !== 0) return;
      var rest = path.slice(prefix.length);
      if (rest.indexOf("/") === -1) seen[rest] = files[path];
      else seen[rest.split("/")[0]] = { type: "dir" };
    });
    return Object.keys(seen).sort(function (a, b) {
      var da = seen[a].type === "dir";
      var db = seen[b].type === "dir";
      if (da !== db) return da ? -1 : 1;
      return a.localeCompare(b);
    }).map(function (name) { return { name: name, entry: seen[name] }; });
  }

  function fileList(items) {
    var box = el("div", "files");
    items.forEach(function (item) {
      var b = el("button", item.entry.type === "dir" ? "dir" : "", item.name);
      b.type = "button";
      b.setAttribute("data-run", (item.entry.type === "dir" ? "ls " : "cat ") +
        (cwd ? cwd + "/" : "") + item.name);
      if (item.entry.type === "dir") b.textContent = item.name + "/";
      box.appendChild(b);
    });
    return box;
  }

  /* ---------------- Renderers ---------------- */

  function timeline(rows) {
    var box = el("div", "tl");
    rows.forEach(function (r) {
      box.appendChild(el("time", null, r.when));
      var what = el("span", "what");
      if (r.href) {
        var a = el("a", null, r.what);
        a.href = r.href;
        a.target = "_blank";
        a.rel = "noopener";
        what.appendChild(a);
      } else {
        what.appendChild(rich(r.what));
      }
      var cell = el("div");
      cell.appendChild(what);
      if (r.where) cell.appendChild(document.createTextNode(" "));
      cell.appendChild(el("span", "where", r.where));
      box.appendChild(cell);
    });
    return box;
  }

  function newsList(rows) {
    var box = el("div", "news");
    rows.forEach(function (n) {
      box.appendChild(el("time", null, n.date));
      var cell = el("div");
      cell.appendChild(rich(n.text));
      box.appendChild(cell);
    });
    return box;
  }

  function paperCard(p) {
    var card = el("div", "paper" + (p.kind === "first" ? " is-first" : p.kind === "cofirst" ? " is-cofirst" : ""));
    var title = el("div", "title");
    title.appendChild(rich("**" + p.title + "**"));
    card.appendChild(title);
    card.appendChild(el("div", "authors", "")).appendChild(rich(p.authors || ""));

    var venue = el("div", "venue");
    venue.appendChild(el("span", p.accepted ? "accepted" : "muted", p.venue));
    if (p.badge) venue.appendChild(document.createTextNode(" · " + p.badge));
    if (p.note) {
      venue.appendChild(document.createTextNode(" · "));
      var note = el("span", "amber");
      if (safeHref(p.noteHref)) {
        var a = el("a", null, p.note);
        a.href = p.noteHref;
        a.target = "_blank";
        a.rel = "noopener";
        note.appendChild(a);
      } else {
        note.textContent = p.note;
      }
      venue.appendChild(note);
    }
    card.appendChild(venue);

    var links = el("div", "links");
    (p.links || []).forEach(function (pair, i) {
      if (i) links.appendChild(el("span", "faint", "·"));
      var a = el("a", null, pair[0]);
      a.href = pair[1];
      a.target = "_blank";
      a.rel = "noopener";
      links.appendChild(a);
    });
    card.appendChild(links);

    if (p.summary) card.appendChild(el("div", "summary", p.summary));
    return card;
  }

  function neofetch() {
    var box = el("div", "fetch");
    var art = el("pre", null, [
      "   ██╗███████╗",
      "   ██║╚══███╔╝",
      "   ██║  ███╔╝ ",
      "   ██║ ███╔╝  ",
      "   ██║███████╗",
      "   ╚═╝╚══════╝"
    ].join("\n"));
    box.appendChild(art);

    var right = el("div");
    right.appendChild(el("div", "green", "junhan@westlake"));
    right.appendChild(el("div", "faint", "─────────────────────"));

    var dl = el("dl");
    [
      ["host", "westlake.edu.cn"],
      ["shell", "zsh · efficient ai"],
      ["now", "undergraduate @ westlake"],
      ["next", "ph.d. @ cuhk (2027)"],
      ["papers", data.papers.length + " · projects " + data.projects.length],
      ["uptime", "since jul 2023"],
      ["email", data.email]
    ].forEach(function (row) {
      dl.appendChild(el("dt", null, row[0]));
      dl.appendChild(el("dd", null, row[1]));
    });
    right.appendChild(dl);

    var palette = el("div", "palette");
    ["var(--green)", "var(--cyan)", "var(--amber)", "var(--red)", "var(--ink)", "var(--muted)"]
      .forEach(function (color) {
        var s = el("i");
        s.style.background = color;
        palette.appendChild(s);
      });
    right.appendChild(palette);
    box.appendChild(right);
    return box;
  }

  /* ---------------- Commands ---------------- */

  var commands = {
    help: function () {
      var dl = el("dl", "help");
      [
        ["help", "this list"],
        ["whoami", "one-line identity"],
        ["bio", "short biography"],
        ["research", "what I work on"],
        ["journey", "ENCODE Lab → NTU → Tencent → CUHK"],
        ["news [n|all]", "recent updates"],
        ["papers [id]", "publications, or one by id"],
        ["projects", "open-source projects"],
        ["blog", "Lonely Zone · research and personal essays"],
        ["education", "degrees and exchanges"],
        ["awards", "honors and scholarships"],
        ["services", "reviewing"],
        ["contact", "email, scholar, github, …"],
        ["cv", "open the CV as a PDF"],
        ["ls [dir]", "list files"],
        ["cd [dir]", "change folder"],
        ["cat <file>", "print a file"],
        ["tree", "whole tree"],
        ["open <name>", "open a file, link or paper"],
        ["grep <term> <file>", "search inside a file"],
        ["neofetch", "system summary"],
        ["theme [light|dark|auto]", "switch the palette"],
        ["history", "commands so far"],
        ["clear", "clear the screen"],
        ["web | exit", "back to the academic homepage"]
      ].forEach(function (row) {
        dl.appendChild(el("dt", null, row[0]));
        dl.appendChild(el("dd", null, row[1]));
      });
      out("Available commands — everything is also clickable above.", dl);
    },

    whoami: function () {
      out("**" + data.name + "** (" + data.nameZh + ") · efficient ai @ westlake → cuhk");
    },

    bio: function () {
      data.bio.forEach(function (p) { out(p); });
    },

    research: function () {
      out(data.research);
      var box = el("div", "tl");
      data.papers.forEach(function (p) {
        box.appendChild(el("time", null, p.venue));
        var cell = el("div");
        var b = el("button", "cyan", p.title);
        b.type = "button";
        b.setAttribute("data-run", "papers " + p.id);
        b.style.color = "var(--cyan)";
        b.style.textDecoration = "underline";
        b.style.textDecorationStyle = "dotted";
        b.style.textUnderlineOffset = "0.24em";
        cell.appendChild(b);
        box.appendChild(cell);
      });
      out("**Publications** — click one for details", box);
    },

    journey: function () {
      out("A short timeline:", timeline(data.journey));
    },

    news: function (args) {
      var count = 6;
      var a = (args[0] || "").toLowerCase();
      if (a === "all") count = data.news.length;
      else if (/^\d+$/.test(a)) count = Math.max(1, Math.min(data.news.length, parseInt(a, 10)));
      out("Latest " + Math.min(count, data.news.length) + " of " + data.news.length +
        " entries — `news all` for the rest.", newsList(data.news.slice(0, count)));
    },

    papers: function (args) {
      var id = (args[0] || "").toLowerCase();
      if (!id) {
        out("**Publications** — `papers <id>` for one entry.",
          el("span", "faint", data.papers.map(function (p) { return p.id; }).join(" · ")));
        data.papers.forEach(function (p) { out(paperCard(p)); });
        return;
      }
      var hit = data.papers.filter(function (p) { return p.id === id; })[0];
      if (!hit) {
        out('papers: no entry "' + id + '". Try ' + data.papers.map(function (p) {
          return "`" + p.id + "`";
        }).join(", ") + ".", el("span", "error"));
        return;
      }
      out(paperCard(hit));
    },

    projects: function () {
      data.projects.forEach(function (p) {
        var card = el("div", "paper");
        card.appendChild(el("div", "title", p.title));
        var links = el("div", "links");
        p.links.forEach(function (pair) {
          var a = el("a", null, pair[0]);
          a.href = pair[1];
          a.target = "_blank";
          a.rel = "noopener";
          links.appendChild(a);
        });
        card.appendChild(links);
        card.appendChild(el("div", "summary", p.summary));
        out(card);
      });
    },

    blog: function () {
      out("[Lonely Zone](" + data.links.blog + ") · [中文](blog/zh/index.html)");
      data.writing.forEach(function (post) {
        out(post.date + "  **" + post.title + "**  [English](" + post.en + ") / [中文](" + post.zh + ")");
      });
    },

    education: function () {
      out("Degrees and exchanges:", timeline(data.education));
    },

    awards: function () {
      var box = el("div", "news");
      data.awards.forEach(function (a) {
        box.appendChild(el("time", null, a.year));
        var cell = el("div");
        cell.appendChild(rich(a.text));
        box.appendChild(cell);
      });
      out(box);
    },

    services: function () {
      data.services.forEach(function (s) { out(s); });
    },

    contact: function () {
      var dl = el("dl", "help");
      Object.keys(data.links).forEach(function (name) {
        var href = data.links[name];
        var dd = el("dd");
        var a = el("a", null, href.replace(/^mailto:/, ""));
        a.href = href;
        if (/^https?:/i.test(href)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        dd.appendChild(a);
        dl.appendChild(el("dt", null, name));
        dl.appendChild(dd);
      });
      out("Say hello —", dl);
    },

    cv: function () {
      out('Opening the CV… if nothing happens, use [this link](' + data.links.cv + ").");
      window.open(data.links.cv, "_blank", "noopener");
    },

    pwd: function () {
      out(root + (cwd ? "/" + cwd : ""));
    },

    ls: function (args) {
      var dir = resolve(args[0] || "");
      if (!files[dir]) {
        out('ls: cannot access "' + (args[0] || "") + '": no such file or directory', el("span", "error"));
        return;
      }
      if (files[dir].type !== "dir") {
        out(dir, el("span", "faint", "is a file — try `cat " + dir + "`"));
        return;
      }
      var items = children(dir);
      if (!items.length) {
        out("(empty)");
        return;
      }
      out(fileList(items));
    },

    cd: function (args) {
      var target = resolve(args[0] || "");
      if (args[0] === "~" || !args[0]) target = "";
      if (!files[target]) {
        out('cd: no such file or directory: ' + (args[0] || ""), el("span", "error"));
        return;
      }
      if (files[target].type !== "dir") {
        out("cd: not a directory: " + args[0], el("span", "error"));
        return;
      }
      cwd = target;
      cwdEl.textContent = "~" + (cwd ? "/" + cwd : "");
    },

    cat: function (args) {
      var target = resolve(args[0] || "");
      var entry = files[target];
      if (!entry) {
        out('cat: ' + (args[0] || "?") + ": no such file", el("span", "error"));
        return;
      }
      if (entry.type === "dir") {
        out("cat: " + target + ": is a directory", el("span", "error"));
        return;
      }
      if (entry.type === "pdf" || entry.type === "photo" || entry.type === "url") {
        out("(binary) — opening " + target + " in a new tab.");
        window.open(entry.href, "_blank", "noopener");
        return;
      }
      entry.text.split("\n\n").forEach(function (block) {
        out(block);
      });
    },

    open: function (args) {
      var raw = args.join(" ");
      if (!raw) {
        out("usage: open <file | paper id | link name>");
        return;
      }
      var paper = data.papers.filter(function (p) { return p.id === raw.toLowerCase(); })[0];
      if (paper) {
        out(paperCard(paper));
        return;
      }
      var target = resolve(raw);
      var entry = files[target] || files["links/" + raw];
      if (entry) target = files[target] ? target : "links/" + raw;
      if (entry) {
        if (entry.type === "url" || entry.type === "pdf" || entry.type === "photo") {
          out("Opening " + target + "…");
          window.open(entry.href, "_blank", "noopener");
        } else if (entry.type === "dir") {
          commands.ls([target]);
        } else {
          commands.cat([target]);
        }
        return;
      }
      out('open: nothing named "' + raw + '"', el("span", "error"));
    },

    tree: function () {
      var lines = [root];
      function walk(dir, indent) {
        var items = children(dir);
        items.forEach(function (item, i) {
          var last = i === items.length - 1;
          lines.push(indent + (last ? "└── " : "├── ") + item.name +
            (item.entry.type === "dir" ? "/" : ""));
          if (item.entry.type === "dir") walk(dir ? dir + "/" + item.name : item.name,
            indent + (last ? "    " : "│   "));
        });
      }
      walk("", "");
      out(lines.join("\n"));
      out(el("span", "faint", "Click a name in `ls`, or run `cat <file>`."));
    },

    grep: function (args) {
      if (args.length < 2) {
        out("usage: grep <term> <file>", el("span", "error"));
        return;
      }
      var term = args[0].toLowerCase();
      var entry = files[resolve(args[1])];
      if (!entry || !entry.text) {
        out("grep: " + args[1] + ": no such file", el("span", "error"));
        return;
      }
      var hits = entry.text.split("\n").filter(function (line) {
        return line.toLowerCase().indexOf(term) !== -1;
      });
      out(hits.length ? hits.join("\n") : "(no matches)", el("span", hits.length ? "" : "muted"));
    },

    neofetch: function () {
      out(neofetch());
    },

    history: function () {
      if (!history.length) {
        out("(no commands yet)");
        return;
      }
      out(history.map(function (h, i) { return String(i + 1).padStart(3) + "  " + h; }).join("\n"));
    },

    echo: function (args) {
      out(args.join(" "));
    },

    theme: function (args) {
      var value = (args[0] || "").toLowerCase();
      if (value === "auto" || value === "dark") {
        document.documentElement.removeAttribute("data-theme");
        try { localStorage.removeItem("shell-theme"); } catch (e) {}
        out(value === "auto"
          ? "Theme reset — this view defaults to dark."
          : "Theme set to dark.");
      } else if (value === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        try { localStorage.setItem("shell-theme", "light"); } catch (e) {}
        out("Theme set to light.");
      } else {
        out("usage: theme light | theme dark | theme auto");
      }
      syncTheme();
    },

    clear: function () {
      logEl.replaceChildren();
      welcomeEl.hidden = true;
      scrollDown();
    },

    web: function () {
      location.assign("index.html");
    },

    sudo: function () {
      out("junhan is not in the sudoers file. This incident has been reported. (not really)", el("span", "error"));
    },

    rm: function () {
      out("nice try — this filesystem is read-only and entirely fictional.", el("span", "amber"));
    }
  };

  commands.exit = commands.web;
  commands.about = commands.bio;
  commands.blogs = commands.blog;

  /* ---------------- Execution ---------------- */

  function execute(raw) {
    var text = String(raw || "").trim();
    echo(text);
    input.value = "";
    if (!text) {
      scrollDown();
      return;
    }
    history.push(text);
    histIndex = history.length;
    draft = "";

    var parts = text.split(/\s+/);
    var name = parts[0].toLowerCase();
    var args = parts.slice(1);
    var fn = commands[name];

    if (!fn) {
      var guess = Object.keys(commands).filter(function (c) {
        return c.indexOf(name) === 0;
      })[0];
      out(name + ": command not found" + (guess ? " — did you mean `" + guess + "`?" : " — try `help`"),
        el("span", "error"));
    } else {
      try {
        fn(args, text);
      } catch (err) {
        out("error: " + err.message, el("span", "error"));
      }
    }
    scrollDown();
  }

  /* ---------------- Completion + history ---------------- */

  function complete() {
    var value = input.value;
    if (!value.trim()) {
      out(Object.keys(commands).sort().join("   "));
      return;
    }
    var parts = value.split(/\s+/);
    if (parts.length === 1) {
      var names = Object.keys(commands).filter(function (c) {
        return c.indexOf(parts[0]) === 0;
      });
      if (names.length === 1) {
        input.value = names[0] + " ";
      } else if (names.length > 1) {
        out(names.sort().join("   "));
      }
      return;
    }
    var lastToken = parts[parts.length - 1];
    var paths = Object.keys(files).filter(function (p) {
      return p && p.indexOf(lastToken) === 0;
    });
    if (paths.length === 1) {
      parts[parts.length - 1] = paths[0];
      input.value = parts.join(" ") + " ";
    } else if (paths.length > 1) {
      out(paths.join("   "));
    }
  }

  function navigate(dir) {
    if (!history.length) return;
    if (histIndex === history.length) draft = input.value;
    histIndex = Math.max(0, Math.min(history.length, histIndex + dir));
    input.value = histIndex === history.length ? draft : history[histIndex];
    try { input.setSelectionRange(input.value.length, input.value.length); } catch (e) {}
  }

  /* ---------------- Theme ---------------- */

  /* This view is dark by default; a stored choice wins. */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncTheme() {
    if (!themeBtn) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
    themeBtn.title = "Switch to " + next + " theme";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", currentTheme() === "dark" ? "#0a0e13" : "#f7f6f2");
  }

  /* ---------------- Wiring ---------------- */

  function wire() {
    buildFiles();
    cwdEl.textContent = "~";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      execute(input.value);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        navigate(-1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        navigate(1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        complete();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === "l" || e.key === "L")) {
        e.preventDefault();
        commands.clear();
      } else if (e.ctrlKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        execute("");
        input.value = "";
      }
    });

    screenEl.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input, label")) return;
      focusLine();
    });

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-run]");
      if (!trigger) return;
      e.preventDefault();
      execute(trigger.getAttribute("data-run"));
      focusLine();
    });

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        if (next === "light") {
          document.documentElement.setAttribute("data-theme", "light");
          try { localStorage.setItem("shell-theme", "light"); } catch (e) {}
        } else {
          document.documentElement.removeAttribute("data-theme");
          try { localStorage.removeItem("shell-theme"); } catch (e) {}
        }
        syncTheme();
      });
      syncTheme();
    }

    // Last-login line, in the visitor's own local time.
    var login = document.querySelector(".login");
    if (login) {
      var now = new Date();
      var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      var pad = function (n) { return String(n).padStart(2, "0"); };
      login.textContent = "Last login: " + days[now.getDay()] + " " + months[now.getMonth()] + " " +
        now.getDate() + " " + pad(now.getHours()) + ":" + pad(now.getMinutes()) +
        ":" + pad(now.getSeconds()) + " on ttys001";
    }

    if (window.matchMedia("(pointer: fine)").matches) focusLine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();
