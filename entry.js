// Optional shortcut for visitors who already picked a car in Play Lab.
// If the showroom changes, leave the regular picker available.
const query = new URLSearchParams(location.search);
const enter = document.getElementById(query.get('mode') === 'explore' || query.get('course') === 'city' ? 'enterExplore' : 'enterTrack');
if (query.get('quick') === '1' && enter && document.getElementById('picker')) {
  const cover = document.createElement('div');
  cover.setAttribute('role', 'status');
  cover.style.cssText =
    'position:fixed;inset:0;z-index:9999;display:grid;place-content:center;color:#fffdf6;background:#152f4b;font:bold 16px system-ui';
  cover.textContent = '準備賽道中…';
  document.body.append(cover);
  const observer = new MutationObserver(checkCar);
  const timer = setTimeout(restore, 12000);
  function restore() {
    clearTimeout(timer);
    observer.disconnect();
    cover.remove();
  }
  function checkCar() {
    if (!enter.disabled) {
      restore();
      if (document.getElementById('carTitle')?.dataset.code === query.get('car')) enter.click();
    } else if (document.getElementById('retryCar')?.hidden === false) restore();
  }
  observer.observe(document.getElementById('picker'), { attributes: true, attributeFilter: ['data-ready'] });
  checkCar();
}
