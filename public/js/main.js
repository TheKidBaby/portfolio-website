/* name. — keyboard nav + utc clock. everything else works without js. */
(function () {
  var names = ['index', 'about', 'projects', 'writeups', 'contact'];
  // resolve links from the script location so 404.html works at any depth
  var base = document.currentScript.src.replace(/js\/main\.js.*$/, '');
  var cur = +(document.body.getAttribute('data-page') || 0);
  var clock = document.getElementById('clock');

  function tick() {
    if (clock) clock.textContent = new Date().toISOString().slice(11, 19);
  }
  tick();
  setInterval(tick, 1000);

  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
    var n = 0;
    if (/^[1-5]$/.test(e.key)) n = +e.key;
    else if (cur && e.key === ']') n = cur + 1;
    else if (cur && e.key === '[') n = cur - 1;
    if (n >= 1 && n <= 5 && n !== cur) location.href = base + names[n - 1] + '.html';
  });

  // the contact form is a placeholder: never submit
  var forms = document.querySelectorAll('form');
  for (var i = 0; i < forms.length; i++)
    forms[i].addEventListener('submit', function (e) { e.preventDefault(); });
})();
