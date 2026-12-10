/**
 * 背景图展示方式切换按钮
 * top  = 背景图只在首屏顶部，下方纯色底
 * full = 背景图铺满整屏，内容浮在图上
 *
 * 文章页（#body-wrap.post）不启用 full，避免文章封面与铺满背景硬切。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'bg-mode';
  var btn = null;

  function isPostPage() {
    var wrap = document.getElementById('body-wrap');
    return !!wrap && wrap.classList.contains('post');
  }

  function wantFull() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === 'full') return true;
      if (v === 'top') return false;
    } catch (e) {}
    // 没有手动切换过：沿用 themes/bcxm/_config.yml 里的 background_mode（构建时已写在 body 上）
    return document.body.classList.contains('bg-full');
  }

  function apply(full) {
    var active = full && !isPostPage();
    document.body.classList.toggle('bg-full', active);

    if (!btn) return;
    var icon = btn.querySelector('i');
    if (active) {
      btn.classList.add('bgmode-on');
      btn.title = '背景图：铺满整屏（点击改为顶部显示）';
      if (icon) icon.className = 'fas fa-compress-arrows-alt';
    } else {
      btn.classList.remove('bgmode-on');
      btn.title = '背景图：顶部显示（点击改为铺满整屏）';
      if (icon) icon.className = 'fas fa-expand-arrows-alt';
    }
  }

  function sync() {
    btn = document.getElementById('bgmode-toggle');
    if (btn) btn.style.display = isPostPage() ? 'none' : '';
    apply(wantFull());
  }

  function onClick() {
    var next = !document.body.classList.contains('bg-full');
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'full' : 'top');
    } catch (e) {}
    apply(next);
  }

  // 事件委托：pjax 局部刷新后按钮重建也能响应
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target.closest('#bgmode-toggle') : null;
    if (target) onClick();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }

  // pjax 切换页面后重新判断当前页类型
  if (window.btf && btf.addGlobalFn) {
    btf.addGlobalFn('pjaxComplete', sync, 'bgModeSync');
  } else {
    document.addEventListener('pjax:complete', sync);
  }
})();
