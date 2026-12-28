const gates = document.getElementById('gates');
const metricsEl = document.getElementById('gates-metrics');

function getGatesMetrics(el) {
  const rect = el.getBoundingClientRect();

  return {
    clientWidth: el.clientWidth,
    clientHeight: el.clientHeight,
    clientLeft: el.clientLeft,
    clientTop: el.clientTop,
    offsetWidth: el.offsetWidth,
    offsetHeight: el.offsetHeight,
    offsetLeft: el.offsetLeft,
    offsetTop: el.offsetTop,
    scrollWidth: el.scrollWidth,
    scrollHeight: el.scrollHeight,
    scrollLeft: Math.round(el.scrollLeft),
    scrollTop: Math.round(el.scrollTop),
    rectLeft: Math.round(rect.left),
    rectTop: Math.round(rect.top),
    rectRight: Math.round(rect.right),
    rectBottom: Math.round(rect.bottom),
  };
}

function renderMetrics() {
  if (!gates || !metricsEl) return;

  const data = getGatesMetrics(gates);
  metricsEl.textContent = Object.entries(data)
    .map(([key, value]) => `${key} = ${value}`)
    .join('\n'); // или '  ' / ' ' для строки в духе примера из задания
}

renderMetrics();

// Обновление при прокрутке самого элемента, окна и изменении размеров
gates?.addEventListener('scroll', renderMetrics, { passive: true });
window.addEventListener('scroll', renderMetrics, { passive: true });
window.addEventListener('resize', renderMetrics);

if (typeof ResizeObserver !== 'undefined' && gates) {
  const observer = new ResizeObserver(renderMetrics);
  observer.observe(gates);
}
