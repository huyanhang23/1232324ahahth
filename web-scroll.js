function installWebScroller() {
  const id = 'pdf-helper-web-scroller';
  if (document.getElementById(id)) return;
  const target = document.scrollingElement;
  if (!target) return;

  const panel = document.createElement('div');
  panel.id = id;
  panel.style.cssText = 'position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483647';
  const ui = panel.attachShadow({ mode: 'open' });
  ui.innerHTML = '<style>div{display:flex;align-items:center;gap:8px;padding:8px;background:#17223b;color:white;border-radius:12px;box-shadow:0 4px 18px #0005;font:15px system-ui}button{font:inherit;min-height:44px;padding:0 10px;border:0;border-radius:7px;cursor:pointer}input{width:90px}</style><div role="group" aria-label="网页自动滚屏"><button type="button">开始</button><label>速度 <input type="range" min="10" max="240" value="42" aria-label="滚动速度"></label><button type="button" aria-label="关闭滚屏工具">关闭</button></div>';
  const [toggle, close] = ui.querySelectorAll('button');
  const speed = ui.querySelector('input');
  let frame = 0;
  let last = 0;
  let remainder = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    remainder = 0;
    toggle.textContent = '开始';
  }

  function tick(now) {
    if (target.scrollTop + target.clientHeight >= target.scrollHeight - 1) {
      stop();
      return;
    }
    if (last) {
      remainder += Number(speed.value) * Math.min(now - last, 50) / 1000;
      const step = Math.floor(remainder);
      if (step) {
        target.scrollBy({ top: step, behavior: 'instant' });
        remainder -= step;
      }
    }
    last = now;
    frame = requestAnimationFrame(tick);
  }

  toggle.onclick = () => {
    if (frame) {
      stop();
      return;
    }
    toggle.textContent = '暂停';
    frame = requestAnimationFrame(tick);
  };
  close.onclick = () => {
    stop();
    panel.remove();
  };
  document.documentElement.append(panel);
}

const code = document.getElementById('code');
const status = document.getElementById('status');
code.value = 'javascript:' + encodeURIComponent('void (' + installWebScroller.toString() + ')()');
document.getElementById('demo').onclick = installWebScroller;
document.getElementById('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(code.value);
    status.textContent = '已复制，可以粘贴到书签的网址栏。';
  } catch {
    code.select();
    status.textContent = '请手动复制选中的代码。';
  }
};
