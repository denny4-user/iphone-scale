'use strict';
const $ = (id) => document.getElementById(id);
const icons = {
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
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

const profilesByName = new Map(screenProfiles.map((p) => [p[1], p]));
const originalNames = [
  '15',
  '15 Pro',
  '15 Pro Max',
  '16',
  '16 Pro',
  '16 Pro Max',
  '17',
  '17 Pro',
  '17 Pro Max',
  '18 Pro',
  '18 Pro Max',
].map((n) => 'iPhone ' + n);
const models = modelSpecs.map(([profileName, slug, year, w, h, d, mass, inches, source, shape]) => {
  const [family, , px, py, ppi] = profilesByName.get(profileName);
  const pad = family === 'iPad';
  const [x, y] = shape === 'open' ? [py, px] : [px, py];
  let name = profileName,
    series,
    edition;
  if (pad) {
    series = profileName.match(/^iPad(?: Pro| Air| mini)?/)[0];
    name = name.replace(/\s\((\d)\)$/, ' · $1-е пок.');
    edition = name.slice(series.length).trim() + ' · ' + year;
  } else if (slug.startsWith('duo')) {
    name = series = 'iPhone Duo';
    edition = shape === 'open' ? 'Раскрыт' : 'Сложен';
  } else if (slug === 'original') {
    name = series = 'iPhone (2007)';
    edition = 'Оригинал';
  } else if (slug.startsWith('se-')) {
    series = 'iPhone SE';
    edition = String(year);
  } else if (/^x/.test(slug)) {
    series = 'iPhone X';
    edition = name.slice(7);
  } else {
    const generation = name.match(/^iPhone (6s|4s|\d+|Air)/)[1];
    series = 'iPhone ' + generation;
    edition = name.slice(series.length).trim() || 'База';
  }
  return { name, slug, year, w, h, d, mass, inches, source, shape, pad, family, series, edition, x, y, ppi };
});
const findModel = (slug) => models.find((m) => m.slug === slug);
const previousModel = { iPhone: '17-pro', iPad: 'ipad-pro-11-m5' };
const seriesNames = {
  iPhone: [
    '18',
    'Duo',
    '17',
    'Air',
    '16',
    '15',
    '14',
    '13',
    '12',
    '11',
    'X',
    'SE',
    '8',
    '7',
    '6s',
    '6',
    '5',
    '4s',
    '4',
    '3',
    '(2007)',
  ].map((n) => 'iPhone ' + n),
  iPad: ['iPad Pro', 'iPad Air', 'iPad mini', 'iPad'],
};
const editionOrder = [
  'mini',
  'База',
  'e',
  'Plus',
  'Pro',
  'Pro Max',
  'Сложен',
  'Раскрыт',
  'X',
  'XR',
  'XS',
  'XS Max',
  'c',
  's',
  'G',
  'GS',
];
function seriesModels(series) {
  const rows = models.filter((m) => m.series === series);
  if (rows[0]?.pad || series === 'iPhone SE') return rows;
  return rows.sort((a, b) => editionOrder.indexOf(a.edition) - editionOrder.indexOf(b.edition));
}
const devices = screenProfiles.map(([group, name, x, y, ppi, hints]) => ({
  group,
  name,
  x,
  y,
  ppi,
  ...hints,
}));
const deviceSelect = $('device');
const searchBox = $('search');
const fmt = (n, min = 0) =>
  n.toLocaleString('ru-RU', { minimumFractionDigits: min, maximumFractionDigits: 2 });
const mm = (n) => fmt(n, 1) + ' мм';
const px = (n) => n + 'px';
const mobile = matchMedia('(max-width:820px)');
const isPad =
  /iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 0);
const isIOS = /iPhone|iPod/.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent) || navigator.userAgentData?.platform === 'Android';
const isMac = /Mac/.test(navigator.platform) && !navigator.maxTouchPoints;
const cardMM = 53.98;
const dpr = () => window.devicePixelRatio || 1;
const zoom = () => window.visualViewport?.scale || 1;
const longSide = () => Math.max(screen.width, screen.height);
const shortSide = () => Math.min(screen.width, screen.height);
const screenID = () => 'iscale.1.' + longSide() + 'x' + shortSide();
const normalize = (s) => s.toLowerCase().replace(/[^a-zа-яё0-9+]/g, '');
const byName = (name) => devices.findIndex((d) => d.name === name);
const panelID = (v) => [v.x, v.y, v.ppi].join('/');
const androidIDs = new Map();
for (const [i, d] of devices.entries()) {
  if (!d.codes) continue;
  for (const s of [d.name, d.alias, ...d.codes]) {
    const id = normalize(s);
    if (androidIDs.has(id) && androidIDs.get(id) !== i) androidIDs.set(id, -1);
    else androidIDs.set(id, i);
  }
}
function androidIndex(name) {
  const cleaned = name
    .replace(/\s+Build\/.*/i, '')
    .replace(/\/DSN?$/i, '')
    .trim();
  return androidIDs.get(normalize(cleaned)) ?? -1;
}
let androidDevice = -1;
if (isAndroid) {
  // Older Android browsers carry a model or product code in the platform string.
  for (const part of navigator.userAgent.split(/[;()]/)) {
    const index = androidIndex(part);
    if (index >= 0) {
      androidDevice = index;
      break;
    }
  }
}
function matchingDevices() {
  const logical = shortSide() + 'x' + longSide();
  const macMode = longSide() + 'x' + shortSide();
  const family = isAndroid ? 'Android' : isIOS ? 'iPhone' : isPad ? 'iPad' : isMac ? 'MacBook' : '';
  return devices.flatMap((d, i) => {
    if (family === 'Android') {
      if (androidDevice >= 0) return androidDevice === i ? [i] : [];
      // Rounded CSS pixels can differ by one or two panel pixels.
      if (d.codes && Math.abs(shortSide() * dpr() - d.x) <= 3 && Math.abs(longSide() * dpr() - d.y) <= 4)
        return [i];
      return [];
    }
    if (d.group !== family) return [];
    if (family === 'MacBook') {
      if (dpr() >= 1.5 !== (d.ratio === 2)) return [];
      return d.modes.includes(macMode) ? [i] : [];
    }
    return Math.abs(d.ratio - dpr()) < 0.05 && d.modes.includes(logical) ? [i] : [];
  });
}
const panelLink = () => new URL(location.href).searchParams.get('screen');
function getCalibration() {
  // A direct link previews a display without overwriting saved calibration.
  if (panelLink() === 'poco-f4-5g') {
    const device = byName('POCO F4 5G');
    return { mode: 'link', device, ppi: devices[device].ppi, ratio: dpr() };
  }
  try {
    const stored = JSON.parse(localStorage.getItem(screenID()));
    if (stored?.mode === 'device') {
      // Versions before the searchable catalog saved one of 12 numeric indices.
      const previous = stored.device === 11 ? 'MacBook Air 13,6″' : originalNames[stored.device];
      const device = byName(stored.name ?? previous);
      if (device >= 0) return { ...stored, device, ppi: devices[device].ppi };
    } else if (['ppi', 'card'].includes(stored?.mode) && stored.ppi > 0 && Number.isFinite(stored.ppi)) {
      return stored;
    }
  } catch {}
  const matches = matchingDevices();
  const panels = new Set(matches.map((i) => panelID(devices[i])));
  // A generic Android resolution can also belong to a phone outside the catalog.
  if (panels.size === 1 && (!isAndroid || androidDevice >= 0)) {
    const device = matches[0];
    return { mode: 'auto', device, ppi: devices[device].ppi, ratio: dpr(), shared: matches.length > 1 };
  }
  const estimate =
    matches.length && (isAndroid || isIOS || isPad)
      ? Math.round(matches.reduce((sum, i) => sum + devices[i].ppi, 0) / matches.length)
      : Math.round((isAndroid || isIOS ? 155 : 96) * dpr());
  return { mode: 'guess', ppi: estimate, ratio: dpr(), ambiguous: matches.length > 0 };
}
async function requestAndroidModel() {
  if (!isAndroid || androidDevice >= 0 || !navigator.userAgentData?.getHighEntropyValues) return;
  try {
    const { model } = await navigator.userAgentData.getHighEntropyValues(['model']);
    if (!model) return;
    const candidate = androidIndex(model);
    if (candidate < 0) return;
    androidDevice = candidate;
    if (calibration.mode !== 'guess') return;
    calibration = getCalibration();
    if ($('setup').open && !searchBox.value && !deviceSelect.value) {
      populateDevices(calibration.device);
      updateProfile();
    }
    render();
  } catch {
    // Model hints are optional. Manual selection and card calibration remain available.
  }
}
// Physical PPI / (physical pixels per CSS pixel) = CSS pixels per inch.
// In scaled display modes the OS composes the browser into an intermediate buffer.
function effectivePPI(c) {
  let density = c.ppi;
  if (c.device != null) {
    const panel = devices[c.device];
    // On Android the reported height may omit the navigation bar.
    const screenScale = panel.codes ? shortSide() / panel.x : longSide() / Math.max(panel.x, panel.y);
    density *= screenScale * c.ratio;
  } else if (c.native) {
    density *= (c.cssWidth / c.native) * c.ratio;
  }
  return density;
}
function cssPerMM() {
  return effectivePPI(calibration) / (25.4 * dpr() * zoom());
}
function setCalibration(c) {
  if (panelLink()) {
    const url = new URL(location.href);
    url.searchParams.delete('screen');
    history.replaceState(null, '', url);
  }
  if (c?.mode === 'device') c.name = devices[c.device].name;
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
let model = models.find((m) => m.slug === location.hash.slice(1)) || findModel('17-pro');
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
  $('weight').textContent = fmt(m.mass) + ' г';
  $('diagonal').textContent = fmt(m.inches) + '″';
  $('source').href = 'https://support.apple.com/en-us/' + m.source;

  drawPicker(m);
  $('phone').className = [
    m.shape === 'island' ? 'pill' : m.shape,
    m.pad ? 'pad' : '',
    /^(17|18)-pro/.test(m.slug) ? '' : 'silver',
  ].join(' ');
  document.querySelector('.capture').hidden = !/^(16|17|18)(-|$)|^air$/.test(m.slug);
  document.title = m.name + ' — iScale';
  $('current').textContent = m.series === 'iPhone Duo' ? m.name + ' · ' + m.edition : m.name;
  const c = calibration,
    guess = c.mode === 'guess',
    auto = c.mode === 'auto';
  $('density').textContent = (guess ? '≈ ' : '') + Math.round(c.ppi) + ' PPI';
  $('info').textContent = guess
    ? c.ambiguous
      ? 'Уточните модель для точного масштаба.'
      : 'Выберите устройство или проверьте масштаб по карте.'
    : c.mode === 'card'
      ? 'Масштаб настроен по банковской карте.'
      : auto
        ? displayLabel(c) + ' · Автоопределение'
        : ['device', 'link'].includes(c.mode)
          ? devices[c.device].name
          : 'Плотность задана вручную.';
  $('mobilePpi').textContent = guess
    ? 'Уточнить модель'
    : Math.round(c.ppi) + ' PPI' + (auto ? ' · Авто' : '');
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
    sw: (m.x / m.ppi) * 25.4 * k,
    sh: (m.y / m.ppi) * 25.4 * k,
    round: (m.pad ? 10 : m.shape === 'classic' ? Math.min(10, m.w * 0.14) : Math.min(13.2, m.w * 0.185)) * k,
    unit: k,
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
  scroller.classList.toggle(
    'pannable',
    scroller.scrollWidth > scroller.clientWidth || scroller.scrollHeight > scroller.clientHeight,
  );
}
// Larger iPads can extend beyond both axes. Preserve native touch scrolling.
let drag;
scroller.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0 || !scroller.classList.contains('pannable')) return;
  scroller.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop };
  scroller.classList.add('panning');
});
scroller.addEventListener('pointermove', (e) => {
  if (drag?.id !== e.pointerId) return;
  scroller.scrollLeft = drag.left + drag.x - e.clientX;
  scroller.scrollTop = drag.top + drag.y - e.clientY;
});
scroller.addEventListener('lostpointercapture', () => {
  drag = null;
  scroller.classList.remove('panning');
});

function selectModel(next) {
  if (!next) return;
  model = next;
  history.replaceState(null, '', '#' + model.slug);
  render();
}
function group(id, action) {
  Array.from($(id).children).forEach((button, i) => (button.onclick = () => action(i)));
}
function drawPicker(m) {
  previousModel[m.family] = m.slug;
  pressed('family', m.pad ? 1 : 0);
  if ($('series').dataset.family !== m.family) {
    $('series').replaceChildren(
      ...seriesNames[m.family].map((s) => new Option(s === 'iPhone 3' ? 'iPhone 3G / 3GS' : s, s)),
    );
    $('series').dataset.family = m.family;
  }
  $('series').value = m.series;
  const variants = seriesModels(m.series);
  const multiple = variants.length > 1;
  $('versionField').hidden = !multiple;
  $('versionLabel').textContent =
    m.series === 'iPhone Duo'
      ? 'Положение'
      : m.pad
        ? 'Модель и год выпуска'
        : m.series === 'iPhone SE'
          ? 'Год выпуска'
          : 'Модель';
  $('variant').hidden = m.pad;
  $('edition').hidden = !m.pad;
  if (m.pad) {
    $('edition').replaceChildren(...variants.map((v) => new Option(v.edition, v.slug)));
    $('edition').value = m.slug;
  } else if (multiple && $('variant').dataset.series !== m.series) {
    $('variant').dataset.series = m.series;
    $('variant').replaceChildren(
      ...variants.map((v) => {
        const btn = document.createElement('button');
        btn.textContent = ['c', 's', 'e', 'G', 'GS'].includes(v.edition) ? v.name.slice(7) : v.edition;
        btn.setAttribute('aria-label', v.series === 'iPhone Duo' ? v.edition : v.name);
        btn.onclick = () => selectModel(v);
        return btn;
      }),
    );
  }
  pressed('variant', variants.indexOf(m));
  $('missing').hidden = m.series !== 'iPhone 18';
  $('name').classList.toggle('long', m.name.length > 17);
  $('weightTitle').textContent = m.pad ? 'Вес (Wi-Fi)' : 'Вес';
  $('release').textContent = m.year + ' г.';
}
group('family', (i) => selectModel(findModel(previousModel[i ? 'iPad' : 'iPhone'])));
$('series').onchange = () => {
  const variants = seriesModels($('series').value);
  selectModel(
    variants.find((v) => v.edition === model.edition) ||
      variants.find((v) => v.edition === 'База') ||
      variants[0],
  );
};
$('edition').onchange = () => selectModel(findModel($('edition').value));
const queryText = (s) =>
  s
    .toLowerCase()
    .replace(/айфон/g, 'iphone')
    .replace(/айп[аэе]д/g, 'ipad')
    .replace(/про/g, 'pro')
    .replace(/мини/g, 'mini')
    .replace(/макс/g, 'max')
    .replace(/плюс/g, 'plus')
    .replace(/эйр/g, 'air')
    .replace(/(\d)[,.](\d)/g, '$1$2');
function searchModels() {
  const parts = queryText($('modelQuery').value).split(/\s+/).map(normalize).filter(Boolean);
  const score = (m) => {
    const alias =
      {
        original: 'первый 2g iphone1',
        'ipad-a16': 'ipad 11',
        'ipad-mini-a20-pro': 'ipad mini 8',
        'ipad-mini-a17-pro': 'ipad mini 7',
        'se-2022': 'se3',
        'se-2020': 'se2',
        'se-2016': 'se1',
      }[m.slug] || '';
    const title = normalize(queryText(m.name));
    const alt = normalize(queryText(alias));
    const key = parts.join('');
    if (!key) return m.family === model.family ? 1 : 0;
    if (title === key || alt === key) return 4;
    const search = normalize(queryText([m.name, m.slug, alias].join(' ')));
    const found = parts.every((q) =>
      /^\d+$/.test(q) ? q === String(m.year) || search.match(/\d+/g)?.includes(q) : search.includes(q),
    );
    if (!found) return -1;
    return title.startsWith(key) ? 3 : title.includes(key) ? 2 : 1;
  };
  const result = models
    .map((m) => ({ m, score: score(m) }))
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score || b.m.year - a.m.year)
    .map((r) => r.m);
  const list = $('matches');
  list.replaceChildren(
    ...result.map((m) => {
      const button = document.createElement('button');
      const title = document.createElement('strong');
      const size = document.createElement('span');
      const year = document.createElement('span');
      title.textContent = m.name + (m.series === 'iPhone Duo' ? ' · ' + m.edition : '');
      size.textContent = fmt(m.w) + ' × ' + fmt(m.h) + ' мм';
      year.textContent = m.year;
      button.append(title, size, year);
      button.setAttribute('aria-pressed', String(m === model));
      button.onclick = () => {
        $('library').close();
        selectModel(m);
        if (mobile.matches) picker(false);
      };
      return button;
    }),
  );
  if (!result.length) list.textContent = 'Моделей не найдено. Попробуйте другое название или год.';
  list.scrollTop = 0;
}
$('modelQuery').oninput = searchModels;
$('modelQuery').onkeydown = (e) => {
  if (e.key === 'Enter') $('matches').querySelector('button')?.click();
};
$('browse').onclick = () => {
  $('modelQuery').value = '';
  searchModels();
  $('library').showModal();
  $('modelQuery').focus();
};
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
  url.searchParams.delete('screen');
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
function displayLabel(c) {
  const v = devices[c.device];
  if (c.mode === 'auto' && c.shared) return v.group + ' · ' + v.x + ' × ' + v.y;
  return v?.name || '';
}
function populateDevices(selected) {
  const query = searchBox.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const matches = matchingDevices();
  const groups = new Map();
  let count = 0,
    last;
  const add = (group, label, value) => {
    if (!groups.has(group)) {
      const section = document.createElement('optgroup');
      section.label = group;
      groups.set(group, section);
    }
    groups.get(group).append(new Option(label, value));
  };
  const common = calibration.shared && !query.length;
  if (common) add('Определён экран', displayLabel(calibration), 'shared');
  const candidates = devices
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => {
      const tokens = [d.name, d.keywords || '', ...(d.codes || []), d.alias || ''].map(normalize);
      return query.every((q) => tokens.some((s) => s.includes(q)));
    });
  if (query.length) candidates.sort((a, b) => Number(matches.includes(b.i)) - Number(matches.includes(a.i)));
  if (matches.length)
    groups.set(
      'Подходящие модели',
      Object.assign(document.createElement('optgroup'), { label: 'Подходящие модели' }),
    );
  for (const { d, i } of candidates) {
    add(matches.includes(i) ? 'Подходящие модели' : d.group, d.name, i);
    count++;
    last = i;
  }
  deviceSelect.replaceChildren(
    new Option(count ? 'Выберите модель' : 'Совпадений нет', ''),
    ...[...groups.values()].filter((g) => g.childElementCount),
  );
  deviceSelect.value = common ? 'shared' : String(selected ?? (count === 1 ? last : ''));
  if (deviceSelect.selectedIndex < 0) deviceSelect.selectedIndex = 0;
  const results = $('results');
  results.replaceChildren();
  results.hidden = !query.length || !count;
  if (query.length)
    for (const { d, i } of candidates.slice(0, 5)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = d.name;
      const density = document.createElement('span');
      density.textContent = d.ppi + ' PPI';
      button.append(density);
      button.onclick = () => {
        searchBox.value = '';
        populateDevices(i);
        deviceSelect.value = String(i);
        updateProfile();
      };
      results.append(button);
    }
}
function updateProfile() {
  const shared = deviceSelect.value === 'shared';
  const v = shared
    ? devices[calibration.device]
    : deviceSelect.value === ''
      ? null
      : devices[+deviceSelect.value];
  $('profile').textContent = v
    ? v.x + ' × ' + v.y + ' пикселей · ' + v.ppi + ' PPI'
    : deviceSelect.options.length === 1
      ? 'Попробуйте другое название или настройте экран по карте.'
      : 'Выберите устройство, на котором открыт сайт.';
  $('detected').textContent =
    calibration.mode === 'auto'
      ? 'Автоматически определён экран · ' + displayLabel(calibration) + ' · ' + calibration.ppi + ' PPI'
      : calibration.mode === 'link'
        ? 'Профиль по ссылке · ' + displayLabel(calibration)
        : calibration.ambiguous
          ? 'Уточните модель. Подходящие устройства показаны в начале списка.'
          : 'Для точного размера установите масштаб страницы 100%.';
}
deviceSelect.onchange = () => {
  $('results').hidden = true;
  updateProfile();
};
searchBox.oninput = () => {
  populateDevices();
  updateProfile();
};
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
      searchBox.value = '';
      populateDevices(c.device);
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
      chooseMode(c.mode === 'ppi' ? 2 : c.mode === 'card' ? 0 : 1);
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
    if (deviceSelect.value === 'shared') {
      $('setup').close();
      return;
    }
    if (!deviceSelect.value) return;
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

requestAndroidModel();
