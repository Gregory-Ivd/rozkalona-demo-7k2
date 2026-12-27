// Плеєр статті: MP3 + мітки слів (data-json). Підсвічує слово, що звучить; клік по слову — слухати з нього.
(function () {
  var box = document.querySelector('.player'); if (!box) return;
  var q = function (s) { return box.querySelector(s); };
  var audio = q('audio'), play = q('.pl-play'), bar = q('.pl-bar'), time = q('.pl-time'), rate = q('.pl-rate'), msg = q('.pl-msg');
  var words = [], starts = [], cur = -1, key = 'pos:' + location.pathname;
  document.querySelectorAll('[data-read]').forEach(function (el) {
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(function (n) {
      var f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) return f.appendChild(document.createTextNode(p));
        var s = document.createElement('span'); s.className = 'w'; s.textContent = p;
        words.push(s); f.appendChild(s);
      });
      n.parentNode.replaceChild(f, n);
    });
  });
  fetch(box.dataset.json).then(function (r) { return r.json(); }).then(function (d) {
    if (d.starts.length === words.length) starts = d.starts;
  }).catch(function () {});
  function mmss(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function fail() { msg.textContent = 'Аудіо не ввімкнулося. Перевірте інтернет і натисніть ще раз.'; }
  function toggle() { msg.textContent = ''; if (audio.paused) audio.play().catch(fail); else audio.pause(); }
  function seek(s) { audio.currentTime = Math.max(0, Math.min(s, audio.duration || s)); }
  play.addEventListener('click', toggle);
  q('.pl-back').addEventListener('click', function () { seek(audio.currentTime - audio.duration / 10); });
  q('.pl-fwd').addEventListener('click', function () { seek(audio.currentTime + audio.duration / 10); });
  rate.addEventListener('change', function () { audio.playbackRate = +rate.value; });
  bar.addEventListener('input', function () { if (audio.duration) seek(audio.duration * bar.value / 1000); });
  audio.addEventListener('play', function () { play.textContent = '⏸ Пауза'; });
  audio.addEventListener('pause', function () { play.textContent = '▶ Слухати'; });
  audio.addEventListener('error', fail);
  audio.addEventListener('loadedmetadata', function () {
    time.textContent = mmss(audio.currentTime) + ' / ' + mmss(audio.duration);
    try { var p = +localStorage.getItem(key); if (p && p < audio.duration - 3) audio.currentTime = p; } catch (e) {}
  });
  audio.addEventListener('timeupdate', function () {
    var t = audio.currentTime;
    bar.value = audio.duration ? Math.round(t / audio.duration * 1000) : 0;
    time.textContent = mmss(t) + ' / ' + mmss(audio.duration);
    try { localStorage.setItem(key, t); } catch (e) {}
    var i = -1; while (i + 1 < starts.length && starts[i + 1] <= t * 1000) i++;
    if (i === cur) return;
    if (words[cur]) words[cur].classList.remove('on');
    cur = i;
    if (!words[i]) return;
    words[i].classList.add('on');
    var r = words[i].getBoundingClientRect();
    if (!audio.paused && (r.top < 90 || r.bottom > innerHeight - 130))
      words[i].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  words.forEach(function (w, i) {
    w.addEventListener('click', function () { if (starts[i] != null) { seek(starts[i] / 1000); audio.play().catch(fail); } });
  });
  document.addEventListener('keydown', function (e) {
    if (/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(e.target.tagName) || audio.paused && !audio.currentTime) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    if (e.code === 'ArrowLeft') seek(audio.currentTime - audio.duration / 10);
    if (e.code === 'ArrowRight') seek(audio.currentTime + audio.duration / 10);
  });
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: document.title, artist: 'Розкальона сталь' });
})();
