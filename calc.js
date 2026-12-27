// Калькулятор ангара всередині форми заявки: рахує площі з розмірів. Ціну не називає (ставок ще немає).
(function () {
  var f = document.querySelector('.calc'); if (!f) return;
  var out = f.querySelector('.calc-out');
  function num(n) { var v = parseFloat(String(f.querySelector('[name=' + n + ']').value).replace(',', '.')); return v > 0 && v < 1000 ? v : 0; }
  function fmt(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
  function update() {
    var l = num('len'), w = num('wid'), h = num('hei');
    out.textContent = l && w
      ? 'Площа підлоги: ' + fmt(l * w) + ' м²' + (h ? ' · стіни: ' + fmt(2 * (l + w) * h) + ' м² (без фронтонів і прорізів)' : '')
      : 'Введіть розміри, щоб порахувати площу.';
  }
  f.addEventListener('input', update);
  f.addEventListener('reset', function () { setTimeout(update); });
  update();
})();
