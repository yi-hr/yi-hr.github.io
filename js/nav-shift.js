/* 把站名的实际宽度写进 --nav-name-w，
   供 custom.css 计算「有站名时菜单需要右移多少」（宽度的一半），
   这样改站点标题后偏移量会自动跟着变，不用手改 CSS。 */
(function () {
  function sync() {
    var nav = document.getElementById('nav');
    var name = document.getElementById('site-name');
    if (!nav || !name) return;
    var w = name.getBoundingClientRect().width;
    if (w > 0) nav.style.setProperty('--nav-name-w', w + 'px');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
  window.addEventListener('load', sync);
  window.addEventListener('resize', sync);
  // 字体加载完成后文字宽度会变，再同步一次
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(sync);
  }
})();
