// Калькулятор ангара в формі заявки: площі з розмірів і орієнтовна сума для утепленого (середня ціна від Паші, 27.12.2026).
// Холодний ангар без суми: ставки ще немає.
(function () {
  var f = document.querySelector('.calc'); if (!f) return;
  var out = f.querySelector('.calc-out');
  function num(n) { var v = parseFloat(String(f.querySelector('[name=' + n + ']').value).replace(',', '.')); return v > 0 && v < 1000 ? v : 0; }
  function fmt(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
  var RATE = 250; // $ за м², утеплений під ключ з підлогою
  var cover = [].filter.call(f.querySelectorAll('select'), function (s) { return /сендвіч/.test(s.textContent); })[0];
  var price = f.querySelector('.calc-price');
  function update() {
    var area = num('len') * num('wid');
    price.textContent = cover && /сендвіч/.test(cover.value) && area
      ? 'Орієнтовно ' + Math.round(area * RATE).toLocaleString('uk-UA') + ' $ (середня ціна ' + RATE + ' $ за м² під ключ з підлогою). Точну суму називаємо після заміру.'
      : 'Утеплений ангар під ключ: у середньому ' + RATE + ' $ за м². Холодний порахуємо окремо.';
    var l = num('len'), w = num('wid'), h = num('hei');
    out.textContent = l && w
      ? 'Площа підлоги: ' + fmt(l * w) + ' м²' + (h ? ' · стіни: ' + fmt(2 * (l + w) * h) + ' м² (без фронтонів і прорізів)' : '')
      : 'Введіть розміри, щоб порахувати площу.';
  }
  f.addEventListener('input', update);
  f.addEventListener('reset', function () { setTimeout(update); });
  update();
})();
