// Shows the origin this script runs in. It reads no data and sends nothing.
(() => {
  const text = 'yud4s origin check: script ran in ' + location.origin;
  document.title = text;
  const b = document.createElement('div');
  b.id = 'origin-check';
  b.textContent = text;
  b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;padding:14px;background:#fff;color:#000;font:16px sans-serif;text-align:center;border-bottom:2px solid #000';
  document.documentElement.appendChild(b);
})();
