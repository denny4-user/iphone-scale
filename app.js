'use strict';
const $ = (id) => document.getElementById(id);
const icons = {
  help: 'M12 17h.01M9 9a3 3 0 1 1 4.7 2.45C12.5 12.2 12 12.4 12 14 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  share: 'M12 15V2m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2',
  width: 'M2 5v14M22 5v14M5 12h14M8 9l-3 3 3 3M16 9l3 3-3 3',
  height: 'M5 2h14M5 22h14M12 5v14M9 8l3-3 3 3M9 16l3 3 3-3',
  depth:
    'M9 4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v16a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20zM9 7H7v5h2',
  diagonal: 'M5 4h6M5 4v6m14 4v6h-6M5 4l14 16',
  weight: 'M9 6a3 3 0 1 1 6 0 3 3 0 1 1-6 0M6 9h12l3 12H3z',
  monitor: 'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M12 17v4M8 21h8',
  tune: 'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  scale:
    'M3 9V5q0-2 2-2h4M15 3h4q2 0 2 2v4M3 15v4q0 2 2 2h4M15 21h4q2 0 2-2v-4M7 12h10M10 9l-3 3 3 3m4-6 3 3-3 3',
  ruler: 'M2 15 15 2l7 7L9 22zM12 5l3 3M9 8l2 2m-5 1 3 3',
  rotate: 'M4 10V6h4M4 6a10 10 0 0 1 16 6M4 16h12v6H4z',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  shrink: 'M9 3v6H3m12-6v6h6M3 15h6v6m12-6h-6v6',
  close: 'M6 6l12 12M6 18 18 6',
  down: 'M6 9l6 6 6-6',
  chip: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3M8 4v5h8V4m-8 16v-5h8v5M2 9h6v6H2m20 0h-6V9h6',
};
const icon = (name) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  icons[name] +
  '"/></svg>';
document.querySelectorAll('[data-i]').forEach((i) => (i.innerHTML = icon(i.dataset.i)));

// Body in mm, mass in grams, nominal diagonal, native panel pixels and Apple spec ID.
const models = [
  [15, 0, 71.6, 147.6, 7.8, 171, 6.1, 1179, 2556, 111831],
  [15, 1, 70.6, 146.6, 8.25, 187, 6.1, 1179, 2556, 111829],
  [15, 2, 76.7, 159.9, 8.25, 221, 6.7, 1290, 2796, 111828],
  [16, 0, 71.6, 147.6, 7.8, 170, 6.1, 1179, 2556, 121029],
  [16, 1, 71.5, 149.6, 8.25, 199, 6.3, 1206, 2622, 121031],
  [16, 2, 77.6, 163, 8.25, 227, 6.9, 1320, 2868, 121032],
  [17, 0, 71.5, 149.6, 7.95, 177, 6.3, 1206, 2622, 125089],
  [17, 1, 71.9, 150, 8.75, 206, 6.3, 1206, 2622, 125090],
  [17, 2, 78, 163.4, 8.75, 233, 6.9, 1320, 2868, 125091],
  [18, 1, 71.9, 150, 8.75, 211, 6.3, 1206, 2622, 148590],
  [18, 2, 78, 163.4, 8.75, 249, 6.9, 1320, 2868, 148591],
].map(([gen, version, w, h, d, mass, inches, x, y, source]) => ({
  gen,
  version,
  w,
  h,
  d,
  mass,
  inches,
  x,
  y,
  source,
  name: 'iPhone ' + gen + ['', ' Pro', ' Pro Max'][version],
  slug: gen + ['', '-pro', '-pro-max'][version],
}));
const devices = models.map((m) => ({ name: m.name, ppi: 460, x: m.x, y: m.y }));
devices.push({ name: 'MacBook Air 13,6″', ppi: 224, x: 2560, y: 1664 });
const deviceSelect = $('device');
devices.forEach((v, i) => deviceSelect.add(new Option(v.name, i)));
const fmt = (n, min = 0) =>
  n.toLocaleString('ru-RU', { minimumFractionDigits: min, maximumFractionDigits: 2 });
const mm = (n) => fmt(n, 1) + ' мм';
const px = (n) => n + 'px';
const root = document.documentElement;
const mobile = matchMedia('(max-width:820px)');
const isIOS = /iPhone|iPod/.test(navigator.userAgent);
const isMac = /Mac/.test(navigator.platform) && !navigator.maxTouchPoints;
const cardMM = 53.98;
const dpr = () => window.devicePixelRatio || 1;
const zoom = () => window.visualViewport?.scale || 1;
const longSide = () => Math.max(screen.width, screen.height);
const shortSide = () => Math.min(screen.width, screen.height);
const screenID = () => 'iscale.1.' + longSide() + 'x' + shortSide();
function guessDevice() {
  if (isIOS) {
    const index = devices.findIndex((v) => shortSide() === v.x / 3 && longSide() === v.y / 3);
    if (index !== -1) return index;
  }
  if (
    isMac &&
    ['1470x956', '1280x832', '1710x1112', '1140x740', '1024x666'].includes(screen.width + 'x' + screen.height)
  )
    return devices.length - 1;
  return -1;
}
function getCalibration() {
  try {
    const stored = JSON.parse(localStorage.getItem(screenID()));
    if (stored?.ppi > 0 && Number.isFinite(stored.ppi)) return stored;
  } catch {}
  const device = guessDevice();
  if (device !== -1) return { mode: 'auto', device, ppi: devices[device].ppi, ratio: dpr() };
  return { mode: 'guess', ppi: 96 * (isIOS ? 3 : Math.max(1, Math.round(dpr()))), ratio: dpr() };
}
// Physical PPI / (physical pixels per CSS pixel) = CSS pixels per inch.
// In scaled display modes the OS composes the browser into an intermediate buffer.
function effectivePPI(c) {
  let density = c.ppi;
  if (c.device != null) {
    const panel = devices[c.device];
    density *= (longSide() / Math.max(panel.x, panel.y)) * c.ratio;
  } else if (c.native) {
    density *= (c.cssWidth / c.native) * c.ratio;
  }
  return density;
}
function cssPerMM() {
  return effectivePPI(calibration) / (25.4 * dpr() * zoom());
}
function setCalibration(c) {
  try {
    if (c) localStorage.setItem(screenID(), JSON.stringify(c));
    else localStorage.removeItem(screenID());
  } catch {}
  fit = false;
  calibration = c || getCalibration();
  $('setup').close();
  render();
}
let currentScreen = screenID(),
  calibration = getCalibration();
let model = models.find((m) => m.slug === location.hash.slice(1)) || models[7];
let rotated = false,
  lines = true,
  focus = false,
  fit = false;
const canvas = document.querySelector('.canvas'),
  scroller = $('scroll');
function pressed(id, at) {
  Array.from($(id).children).forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === at)));
}
function render() {
  const m = model;
  $('name').textContent = $('current').textContent = m.name;
  $('phone').setAttribute('aria-label', m.name + ', ' + mm(m.w) + ' × ' + mm(m.h));
  $('width').textContent = mm(m.w);
  $('height').textContent = mm(m.h);
  $('depth').textContent = mm(m.d);
  $('weight').textContent = m.mass + ' г';
  $('diagonal').textContent = fmt(m.inches) + '″';
  $('source').href = 'https://support.apple.com/en-us/' + m.source;
  $('variant').firstElementChild.disabled = m.gen === 18;
  $('missing').hidden = m.gen !== 18;
  pressed('series', m.gen - 15);
  pressed('variant', m.version);
  $('phone').classList.toggle('silver', m.gen < 17 || !m.version);
  document.querySelector('.capture').hidden = m.gen === 15;
  const c = calibration,
    guess = c.mode === 'guess',
    auto = c.mode === 'auto';
  $('density').textContent = (guess ? '≈ ' : '') + Math.round(c.ppi) + ' PPI';
  $('info').textContent = guess
    ? 'Плотность определена примерно. Проверьте масштаб по карте.'
    : c.mode === 'card'
      ? 'Масштаб настроен по банковской карте.'
      : auto
        ? (isIOS ? 'iPhone' : devices[c.device].name) + ' · Автоопределение'
        : c.mode === 'device'
          ? devices[c.device].name
          : 'Плотность задана вручную.';
  $('scale').title = $('info').textContent + ' Настроить масштаб';
  layout();
}
function layout() {
  const m = model,
    fullScale = cssPerMM();
  const availableW = canvas.clientWidth,
    availableH = canvas.clientHeight;
  const widthMM = rotated ? m.h : m.w,
    heightMM = rotated ? m.w : m.h;
  const margin = lines ? 54 : 10;
  const controlSpace = mobile.matches ? 58 : 80;
  const marginTop = lines ? 44 : 12;
  const sideGap = (availableW - widthMM * fullScale) / 2;
  const spaceForTools = sideGap < 188;
  canvas.classList.toggle('condensed', sideGap < 305);
  const inset = spaceForTools ? controlSpace : 0;
  const cramped = !spaceForTools && availableH - heightMM * fullScale < marginTop + 12;
  const needsFit =
    widthMM * fullScale > availableW - 2 * margin ||
    heightMM * fullScale > availableH - inset - (cramped ? 14 : marginTop + 10);
  if (!needsFit) fit = false;
  canvas.classList.toggle('overflow', needsFit);
  $('fit').hidden = !needsFit;
  $('fit').textContent = fit ? 'К 1:1' : 'Вписать';
  $('fit').setAttribute('aria-pressed', String(fit));
  const k = fit
    ? Math.max(
        0.1,
        Math.min(
          fullScale,
          (availableW - 2 * margin) / widthMM,
          (availableH - controlSpace - marginTop - 20) / heightMM,
        ),
      )
    : fullScale;
  const w = k * m.w,
    h = k * m.h;
  const approx = ['auto', 'guess'].includes(calibration.mode);
  $('ratio').textContent = fit ? Math.round((k / fullScale) * 100) + '%' : (approx ? '≈ ' : '') + '1:1';
  $('status').textContent = fit
    ? 'Уменьшено'
    : calibration.mode === 'guess'
      ? 'Примерный размер'
      : calibration.mode === 'auto'
        ? 'По экрану'
        : 'Реальный размер';
  const values = {
    w,
    h,
    sw: (m.x / 460) * 25.4 * k,
    sh: (m.y / 460) * 25.4 * k,
    round: Math.min(13.2, m.w * 0.185) * k,
    five: 50 * k,
  };
  for (const [key, val] of Object.entries(values)) canvas.style.setProperty('--' + key, px(val));
  $('horizontal').textContent = mm(rotated ? m.h : m.w);
  $('vertical').textContent = mm(rotated ? m.w : m.h);
  canvas.classList.toggle('rotated', rotated);
  canvas.classList.toggle('clean', !lines);
  const width = rotated ? h : w,
    height = rotated ? w : h;
  const gap = (canvas.clientWidth - width) / 2;
  const topOverlap = fit || spaceForTools || (needsFit && sideGap < 240);
  const compact = fit || gap < 50 * fullScale + 52;
  canvas.classList.toggle('compact', compact);
  canvas.classList.toggle('cramped', cramped && !fit);
  const top = topOverlap ? controlSpace + marginTop : cramped ? 7 : marginTop;
  const bottom = topOverlap ? 16 : cramped ? 7 : Math.min(marginTop, Math.max(10, availableH - height - top));
  canvas.style.setProperty('--space-top', px(top));
  canvas.style.setProperty('--space-bottom', px(bottom));
  const spaceX = margin;
  canvas.style.setProperty('--space-x', px(spaceX));
  scroller.scrollLeft = Math.max(0, (scroller.scrollWidth - scroller.clientWidth) / 2);
  scroller.scrollTop = 0;
}
function selectModel(gen, version) {
  model = models.find((m) => m.gen === gen && m.version === version) || models.find((m) => m.gen === gen);
  history.replaceState(null, '', '#' + model.slug);
  render();
}
function group(id, action) {
  Array.from($(id).children).forEach((button, i) => (button.onclick = () => action(i)));
}
group('series', (i) => selectModel(i + 15, model.version));
group('variant', (i) => selectModel(model.gen, i));
$('fit').onclick = () => {
  fit = !fit;
  layout();
};
$('measure').onclick = () => {
  lines = !lines;
  $('measure').setAttribute('aria-pressed', String(lines));
  layout();
};
$('rotate').onclick = () => {
  rotated = !rotated;
  $('rotate').setAttribute('aria-pressed', String(rotated));
  layout();
};
$('expand').onclick = () => {
  focus = !focus;
  document.body.classList.toggle('focus', focus);
  $('expand').innerHTML = icon(focus ? 'shrink' : 'expand');
  $('expand').title = focus ? 'Свернуть' : 'Развернуть';
  $('expand').setAttribute('aria-label', $('expand').title);
  layout();
};
function picker(show) {
  document.body.classList.toggle('picker', show);
  $('choose').setAttribute('aria-expanded', String(show));
  $('panel').scrollTop = 0;
  document.querySelectorAll('header,.mobile,.canvas').forEach((el) => (el.inert = show));
  if (mobile.matches) (show ? $('hide') : $('choose')).focus();
}
$('choose').onclick = () => picker(true);
for (const id of ['hide', 'done', 'shade']) $(id).onclick = () => picker(false);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  if (document.body.classList.contains('picker')) picker(false);
  else if (focus) $('expand').click();
});
$('help').onclick = () => $('guide').showModal();
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = (e) => {
    const rect = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
    )
      dialog.close();
  };
});
let timer;
function notify(msg) {
  clearTimeout(timer);
  $('toast').textContent = msg;
  timer = setTimeout(() => ($('toast').textContent = ''), 2300);
}
$('share').onclick = async () => {
  const url = new URL(location.href);
  url.hash = model.slug;
  try {
    if (mobile.matches && navigator.share)
      await navigator.share({ title: model.name + ' — iScale', url: url.href });
    else {
      await navigator.clipboard.writeText(url.href);
      notify('Ссылка скопирована');
    }
  } catch (e) {
    if (e.name === 'AbortError') return;
    $('link').value = url.href;
    $('linkbox').showModal();
    $('link').select();
  }
};
let mode = 0;
function chooseMode(i) {
  mode = i;
  pressed('modes', i);
  ['byCard', 'byDevice', 'byPpi'].forEach((id, j) => {
    $(id).hidden = i !== j;
    $(id)
      .querySelectorAll('input,select')
      .forEach((el) => (el.disabled = i !== j));
  });
  $('ppi').required = i === 2;
  if (i === 0 && $('setup').open) {
    $('range').max = Math.max(150, Math.floor($('card').parentElement.clientWidth * zoom()) - 4);
    resizeCard();
  }
}
group('modes', chooseMode);
function updateProfile() {
  const v = devices[+deviceSelect.value];
  $('profile').textContent = v.x + ' × ' + v.y + ' пикселей · ' + v.ppi + ' PPI';
}
deviceSelect.onchange = updateProfile;
function resizeCard() {
  $('card').style.width = px(+$('range').value / zoom());
  const view = $('card').parentElement;
  view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
}
$('range').oninput = resizeCard;
$('smaller').onclick = () => {
  $('range').stepDown(2);
  resizeCard();
};
$('larger').onclick = () => {
  $('range').stepUp(2);
  resizeCard();
};
document.querySelectorAll('[data-setup]').forEach(
  (button) =>
    (button.onclick = () => {
      $('guide').close();
      const c = calibration;
      deviceSelect.value = c.device ?? (guessDevice() >= 0 ? guessDevice() : 7);
      updateProfile();
      $('ppi').value = Math.round(c.ppi * 100) / 100;
      $('native').value =
        c.native ||
        (c.device != null
          ? screen.width > screen.height
            ? Math.max(devices[c.device].x, devices[c.device].y)
            : Math.min(devices[c.device].x, devices[c.device].y)
          : '');
      $('range').max = 580;
      $('range').value = cssPerMM() * cardMM * zoom();
      chooseMode(c.mode === 'ppi' ? 2 : c.mode === 'device' ? 1 : 0);
      $('setup').showModal();
      if (mode === 0)
        $('range').max = Math.max(150, Math.floor($('card').parentElement.clientWidth * zoom()) - 4);
      resizeCard();
    }),
);
$('settings').onsubmit = (e) => {
  e.preventDefault();
  const ratio = dpr();
  if (mode === 0) setCalibration({ mode: 'card', ppi: (+$('range').value * 25.4 * ratio) / cardMM, ratio });
  if (mode === 1) {
    const device = +deviceSelect.value;
    setCalibration({ mode: 'device', device, ppi: devices[device].ppi, ratio });
  }
  if (mode === 2)
    setCalibration({
      mode: 'ppi',
      ppi: +$('ppi').value,
      native: +$('native').value,
      cssWidth: screen.width,
      ratio,
    });
};
$('reset').onclick = () => setCalibration(null);
function resize() {
  if (currentScreen !== screenID()) {
    currentScreen = screenID();
    calibration = getCalibration();
    render();
  } else layout();
  if ($('setup').open) resizeCard();
}
window.addEventListener('resize', resize);
window.visualViewport?.addEventListener('resize', resize);
window.addEventListener('hashchange', () => {
  const target = models.find((m) => m.slug === location.hash.slice(1));
  if (target) {
    model = target;
    render();
  }
});
mobile.addEventListener('change', () => picker(false));
const today = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
$('date').textContent = today.charAt(0).toUpperCase() + today.slice(1);
render();
