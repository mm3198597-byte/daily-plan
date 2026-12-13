// 目录、朗读、练习、进度。进度仍用 doneLessons（课程 id）和 voice。
var LESSONS = window.LESSONS || [];
var synth = window.speechSynthesis;
var voices = [];
var current = 0;

// 旧版 50 课的顺序。只存了 lastLesson 序号时，用它找回原来的那一课。
// 下标 13 是 neg，也就是旧版「否定句」。
var ORIGINAL_ORDER = ['start','sentence','pos','noun','article','pronoun','be','verb','adj','compare','num','prep','conj','neg','ynq','whq','imper','exclam','there','tense','pres','prog','past','pastprog','future','perfect','pastperf','perfprog','modal','passive','irregular','todo','doing','participle','patterns','agree','compound','nounclause','relclause','advclause','cond','possess','quant','tag','reported','it','soneither','punct','mistakes','final'];

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
  var sel = document.getElementById('voice');
  var old = sel.value || localStorage.getItem('voice');
  sel.innerHTML = '';
  voices.forEach(function (v) {
    var o = document.createElement('option');
    o.value = v.name;
    o.textContent = v.name.replace('Microsoft ', '').replace(' Online (Natural)', ' ★自然') + ' (' + v.lang + ')';
    sel.appendChild(o);
  });
  var best = voices.find(function (v) { return v.name === old; }) ||
    voices.find(function (v) { return /Natural/i.test(v.name) && /en-US/i.test(v.lang); }) ||
    voices.find(function (v) { return /en-US/i.test(v.lang); }) || voices[0];
  if (best) sel.value = best.name;
  if (!voices.length) sel.innerHTML = '<option>点朗读后可选</option>';
}
if (synth) {
  loadVoices();
  synth.onvoiceschanged = loadVoices;
  var tries = 0;
  var timer = setInterval(function () {
    loadVoices();
    if (voices.length || ++tries > 10) clearInterval(timer);
  }, 300);
}
document.getElementById('voice').onchange = function () { localStorage.setItem('voice', this.value); };

function say(text) {
  text = String(text || '').trim();
  if (!text) return;
  if (!synth) { alert('这个浏览器不能朗读。请用 Chrome 或 Edge 打开。'); return; }
  synth.resume();
  synth.cancel();
  var u = new SpeechSynthesisUtterance(text);
  var name = document.getElementById('voice').value;
  var v = voices.find(function (x) { return x.name === name; });
  try { if (v) u.voice = v; } catch (e) {}
  u.lang = (v && v.lang) || 'en-US';
  u.rate = parseFloat(document.getElementById('rate').value) || 0.8;
  setTimeout(function () { synth.speak(u); }, 60);
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function wordsHtml(en) {
  return esc(en).split(/(\s+)/).map(function (part) {
    if (!part || /^\s+$/.test(part)) return part;
    var clean = part.replace(/[^A-Za-z']/g, '');
    if (!clean) return part;
    return '<span class="w" data-say="' + esc(clean) + '">' + part + '</span>';
  }).join('');
}

function englishRuns(text) {
  return text.match(/[A-Za-z][A-Za-z'’\-]*(?:[^A-Za-z\u4e00-\u9fff]+[A-Za-z][A-Za-z'’\-]*)*/g) || [];
}

function tidyPhrase(s) {
  return String(s).replace(/\s+/g, ' ').replace(/^[^A-Za-z]+|[^A-Za-z.?!']+$/g, '').trim();
}

function countWords(s) {
  var m = String(s).match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g);
  return m ? m.length : 0;
}

function lineHtml(en) {
  return '<span class="say" data-say="' + esc(en) + '">' + wordsHtml(en) + '</span>';
}

function enhanceSpeak(root) {
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      if (!node.nodeValue || !/[A-Za-z]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      var p = node.parentElement;
      if (!p || p.closest('.w, script, style')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (node) {
    var text = node.nodeValue;
    var re = /[A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+(?:['’][A-Za-z]+)?)*/g;
    var frag = document.createDocumentFragment();
    var last = 0, m, hit = false;
    while ((m = re.exec(text))) {
      hit = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var span = document.createElement('span');
      span.className = 'w';
      span.dataset.say = m[0].replace(/’/g, "'");
      span.textContent = m[0];
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if (!hit) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });

  root.querySelectorAll('p, li, td, .tip').forEach(function (el) {
    if (el.classList.contains('say') || el.querySelector('.say') || el.closest('button')) return;
    if (el.querySelector('p, table, ul, ol')) return;
    var text = el.textContent || '';
    var runs = englishRuns(text);
    var best = '';
    runs.forEach(function (r) { if (r.length > best.length) best = r; });
    best = tidyPhrase(best);
    var zh = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    var en = (best.match(/[A-Za-z]/g) || []).length;
    if (countWords(best) >= 2 && en > zh) {
      el.classList.add('say');
      el.dataset.say = best;
    }
  });
}

function xcell(en, lab) {
  if (!en) return '<div class="xcell" data-lab="' + lab + '"></div>';
  return '<div class="xcell" data-lab="' + lab + '">' + lineHtml(en) + '</div>';
}

function groupXforms(root) {
  var rows = Array.from(root.querySelectorAll('.xrow'));
  var i = 0;
  while (i < rows.length) {
    if (!rows[i].isConnected) { i++; continue; }
    var group = [rows[i]];
    var n = rows[i].nextElementSibling;
    while (n && n.classList && n.classList.contains('xrow')) {
      group.push(n);
      n = n.nextElementSibling;
    }
    var labels = ['肯定', '否定'];
    if (group.some(function (r) { return r.querySelector('[data-lab="疑问"]'); })) labels.push('疑问');
    labels.push('中文');
    var table = document.createElement('table');
    var hr = document.createElement('tr');
    labels.forEach(function (lab) {
      var th = document.createElement('th');
      th.textContent = lab;
      hr.appendChild(th);
    });
    var head = document.createElement('thead');
    head.appendChild(hr);
    table.appendChild(head);
    var body = document.createElement('tbody');
    group.forEach(function (r) {
      var tr = document.createElement('tr');
      labels.forEach(function (lab) {
        var td = document.createElement('td');
        td.dataset.lab = lab;
        var cell = r.querySelector('.xcell[data-lab="' + lab + '"]');
        if (cell) td.innerHTML = cell.innerHTML;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    table.appendChild(body);
    var wrap = document.createElement('div');
    wrap.className = 'xform';
    wrap.appendChild(table);
    rows[i].parentNode.insertBefore(wrap, rows[i]);
    group.forEach(function (r) { r.remove(); });
    i += group.length;
  }
}

function render(html) {
  return html
    .replace(/<ex en="([^"]*)" zh="([^"]*)"(?: tip="([^"]*)")?\s*\/>/g, function (m, en, zh, tip) {
      return '<div class="ex"><div class="en">' + lineHtml(en) + '</div><div class="zh">' + zh + '</div>' +
        (tip ? '<div class="tip">💡 ' + tip + '</div>' : '') + '</div>';
    })
    .replace(/<pair y="([^"]*)" n="([^"]*)"(?: q="([^"]*)")?(?: zh="([^"]*)")?\s*\/>/g, function (m, y, n, q, zh) {
      return '<div class="xrow">' + xcell(y, '肯定') + xcell(n, '否定') +
        (q ? xcell(q, '疑问') : '') +
        '<div class="xcell" data-lab="中文">' + (zh || '') + '</div></div>';
    })
    .replace(/<quiz q="([^"]*)" opts="([^"]*)" ans="(\d+)" why="([^"]*)"(?: en="([^"]*)")?\s*\/>/g, function (m, q, opts, ans, why, en) {
      var bs = opts.split('|').map(function (o, i) {
        return '<button type="button" class="opt" data-ok="' + (String(i) === String(ans) ? '1' : '0') + '">' + o + '</button>';
      }).join('');
      return '<div class="q" data-why="' + esc(why) + '" data-en="' + esc(en || '') + '"><div class="q-stem">📝 ' + q + '</div>' + bs + '<div class="fb"></div></div>';
    });
}

document.addEventListener('click', function (e) {
  var w = e.target.closest('.w');
  if (w && w.dataset.say) {
    e.preventDefault();
    e.stopPropagation();
    say(w.dataset.say);
    return;
  }
  var line = e.target.closest('.say');
  if (line && !e.target.closest('button')) {
    say(line.dataset.say || line.textContent);
    return;
  }
  var opt = e.target.closest('.opt');
  if (opt) answer(opt);
});

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  var opt = e.target.closest && e.target.closest('.opt');
  if (!opt) return;
  e.preventDefault();
  answer(opt);
});

function answer(opt) {
  var q = opt.closest('.q');
  if (!q || q.dataset.done) return;
  q.dataset.done = '1';
  var ok = opt.dataset.ok === '1';
  opt.classList.add(ok ? 'right' : 'wrong');
  q.querySelectorAll('.opt').forEach(function (b) { if (b.dataset.ok === '1') b.classList.add('right'); });
  q.querySelector('.fb').innerHTML = (ok ? '✅ 答对了！' : '❌ 再看看：') + ' ' + q.dataset.why;
  if (q.dataset.en) say(q.dataset.en);
}

function done() {
  try { return JSON.parse(localStorage.getItem('doneLessons') || '[]'); } catch (e) { return []; }
}

function fitHead() {
  var h = document.querySelector('header').offsetHeight;
  document.documentElement.style.setProperty('--head', h + 'px');
}

function closeNav() {
  document.getElementById('nav').classList.remove('show');
  document.getElementById('backdrop').classList.remove('show');
}

function lessonLabel(l) {
  var t = l.title;
  if (l.oldNo != null) t += ' · 旧版第' + l.oldNo + '课';
  else if (l.addedAfter != null) t += ' · 新增';
  if (l.resume) t += ' · 接着抄';
  return t;
}

function lessonChips(l) {
  var h = '';
  if (l.oldNo != null) h += '<p class="oldchip">旧版第' + l.oldNo + '课</p>';
  else if (l.addedAfter != null) h += '<p class="oldchip">新增 · 接在旧版第' + l.addedAfter + '课后面</p>';
  if (l.resume) h += '<p class="oldchip go">接着抄</p>';
  return h;
}

function buildNav(cur) {
  var d = done(), last = '', h = '';
  var q = (document.getElementById('navFilter').value || '').trim().toLowerCase();
  LESSONS.forEach(function (l, i) {
    if (l.part !== last) { h += '<div class="part">' + l.part + '</div>'; last = l.part; }
    var text = (d.indexOf(l.id) >= 0 ? '✔ ' : '') + lessonLabel(l);
    var hide = q && text.toLowerCase().indexOf(q) < 0;
    var cls = [];
    if (i === cur) cls.push('on');
    if (l.resume) cls.push('resume-link');
    h += '<a data-i="' + i + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + (hide ? ' style="display:none"' : '') + '>' +
      (d.indexOf(l.id) >= 0 ? '<span class="ok">✔ </span>' : '') + lessonLabel(l) + '</a>';
  });
  document.getElementById('navList').innerHTML = h;
  if (q) {
    document.querySelectorAll('#navList .part').forEach(function (p) {
      var n = p.nextElementSibling, any = false;
      while (n && !n.classList.contains('part')) {
        if (n.style.display !== 'none') any = true;
        n = n.nextElementSibling;
      }
      p.style.display = any ? '' : 'none';
    });
  }
  document.getElementById('prog').textContent = '已学 ' + d.length + ' / ' + LESSONS.length + ' 课';
  document.getElementById('barIn').style.width = (LESSONS.length ? d.length / LESSONS.length * 100 : 0) + '%';
  var on = document.querySelector('#navList a.on');
  if (on && on.style.display !== 'none') on.scrollIntoView({ block: 'nearest' });
}

function show(i) {
  if (i < 0 || i >= LESSONS.length) return;
  if (synth) synth.cancel();
  current = i;
  var l = LESSONS[i];
  var isDone = done().indexOf(l.id) >= 0;
  var main = document.getElementById('main');
  main.innerHTML = '<h2>' + esc(l.title) + '</h2>' + lessonChips(l) + render(l.body);
  groupXforms(main);
  enhanceSpeak(main);
  localStorage.setItem('lastLesson', String(i));
  localStorage.setItem('lastLessonId', l.id);
  buildNav(i);
  var mark = document.getElementById('markBtn');
  mark.textContent = isDone ? '✔ 已学会' : '我学会了';
  mark.classList.toggle('done', isDone);
  document.getElementById('prevBtn').disabled = i === 0;
  document.getElementById('nextBtn').disabled = i === LESSONS.length - 1;
  closeNav();
  window.scrollTo(0, 0);
}

function mark() {
  var d = done(), id = LESSONS[current].id, k = d.indexOf(id);
  if (k >= 0) d.splice(k, 1); else d.push(id);
  localStorage.setItem('doneLessons', JSON.stringify(d));
  show(current);
}

function initialIndex() {
  var savedId = localStorage.getItem('lastLessonId');
  if (savedId) {
    var byId = LESSONS.findIndex(function (l) { return l.id === savedId; });
    if (byId >= 0) return byId;
  }
  var old = parseInt(localStorage.getItem('lastLesson') || '0', 10);
  if (isNaN(old) || old < 0) old = 0;
  if (!localStorage.getItem('lastLessonId') && ORIGINAL_ORDER[old]) {
    var migrated = LESSONS.findIndex(function (l) { return l.id === ORIGINAL_ORDER[old]; });
    if (migrated >= 0) return migrated;
  }
  return Math.min(old, Math.max(LESSONS.length - 1, 0));
}

document.getElementById('navList').addEventListener('click', function (e) {
  var a = e.target.closest('a');
  if (!a) return;
  show(parseInt(a.dataset.i, 10));
});
document.getElementById('navFilter').addEventListener('input', function () { buildNav(current); });
document.getElementById('menuBtn').onclick = function () {
  document.getElementById('nav').classList.add('show');
  document.getElementById('backdrop').classList.add('show');
};
document.getElementById('navClose').onclick = closeNav;
document.getElementById('backdrop').onclick = closeNav;
document.getElementById('prevBtn').onclick = function () { show(current - 1); };
document.getElementById('nextBtn').onclick = function () { show(current + 1); };
document.getElementById('markBtn').onclick = mark;
window.addEventListener('resize', fitHead);
fitHead();
if (!LESSONS.length) {
  document.getElementById('main').innerHTML = '<p>课程没有加载出来。请确认所有 lessons 文件和 index.html 在同一个文件夹里。</p>';
} else {
  show(initialIndex());
}
