/* RIVET — /price/ live bare-PCB reference estimate.
   All arithmetic happens in this browser. Nothing is transmitted until the
   visitor follows the inquiry link and submits the contact form. */
(function () {
  'use strict';

  const form = document.getElementById('price-form');
  if (!form) return;

  const MODEL = {
    layerRate: { 2: 0.052, 4: 0.088, 6: 0.128, 8: 0.172 },
    layerSetup: { 2: 36, 4: 52, 6: 68, 8: 84 },
    thickness: { 0.8: 0.96, 1: 0.98, 1.2: 1.0, 1.6: 1.0, 2: 1.08 },
    finish: {
      'HASL': { factor: 1, setup: 0 },
      'Lead-free HASL': { factor: 1.05, setup: 4 },
      'ENIG (gold)': { factor: 1.18, setup: 14 },
      'Bare copper': { factor: 0.94, setup: 0 }
    },
    volume: [
      { min: 1000, factor: 0.78 },
      { min: 500, factor: 0.82 },
      { min: 100, factor: 0.87 },
      { min: 50, factor: 0.91 },
      { min: 10, factor: 0.95 },
      { min: 1, factor: 1 }
    ],
    lensQuantities: [10, 100, 500],
    bounds: { width: [20, 400], height: [20, 400], qty: [1, 5000] }
  };

  const $ = function (id) { return document.getElementById(id); };
  const fields = {
    width: $('price-width'),
    height: $('price-height'),
    layers: $('price-layers'),
    thickness: $('price-thickness'),
    qty: $('price-qty'),
    finish: Array.prototype.slice.call(form.querySelectorAll('input[name="finish"]'))
  };
  if (!fields.width || !fields.height || !fields.layers || !fields.thickness || !fields.qty || !fields.finish.length) return;

  const out = {
    total: $('price-total'), unit: $('price-unit'), lead: $('price-lead'),
    area: $('price-area'), size: $('price-size-label'), fab: $('price-fab'),
    setup: $('price-setup'), volume: $('price-volume-factor'), lens: {}
  };
  MODEL.lensQuantities.forEach(function (q) {
    out.lens[q] = $('price-lens-' + q);
  });
  const chips = Array.prototype.slice.call(form.querySelectorAll('[data-qty]'));
  const go = $('price-go');
  const copyButton = $('price-copy');
  const copyStatus = $('price-copy-status');
  const resetButton = $('price-reset');
  let lastValidState = null;
  let lastResult = null;

  function volumeFor(qty) {
    for (let i = 0; i < MODEL.volume.length; i++) {
      if (qty >= MODEL.volume[i].min) return MODEL.volume[i];
    }
    return MODEL.volume[MODEL.volume.length - 1];
  }

  function leadDays(state) {
    let days = 3;
    if (state.layers === 4) days += 1;
    else if (state.layers === 6) days += 2;
    else if (state.layers === 8) days += 3;
    if (state.thickness >= 2.0) days += 1;
    if (state.finish === 'ENIG (gold)') days += 1;
    if (state.qty >= 100) days += 1;
    if (state.qty >= 500) days += 1;
    if (state.qty >= 2000) days += 1;
    return days;
  }

  function calculate(state) {
    const area = state.width * state.height / 100;
    const rate = MODEL.layerRate[state.layers];
    const thickFactor = MODEL.thickness[state.thickness];
    const finish = MODEL.finish[state.finish];
    const volume = volumeFor(state.qty);
    const fabPerBoard = area * rate * thickFactor * finish.factor * volume.factor;
    const fabTotal = fabPerBoard * state.qty;
    const setup = MODEL.layerSetup[state.layers] + finish.setup;
    const total = Math.round(fabTotal + setup);
    return {
      area: area, volume: volume.factor, fabPerBoard: fabPerBoard,
      fabTotal: fabTotal, setup: setup, total: total, unit: total / state.qty,
      days: leadDays(state)
    };
  }

  function fmtMoney(number) {
    return Number(number).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtArea(number) {
    return (Math.round(number * 10) / 10).toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  function showError(input, errorEl, message) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function readWhole(input, errorEl, label, min, max) {
    const raw = input.value.trim();
    if (!raw) {
      showError(input, errorEl, 'Enter ' + label.toLowerCase() + '.');
      return null;
    }
    const value = Number(raw);
    if (!Number.isFinite(value) || !Number.isInteger(value)) {
      showError(input, errorEl, 'Use a whole number for ' + label.toLowerCase() + '.');
      return null;
    }
    if (value < min || value > max) {
      showError(input, errorEl, 'Enter ' + label.toLowerCase() + ' from ' + min.toLocaleString('en-US') + ' to ' + max.toLocaleString('en-US') + '.');
      return null;
    }
    showError(input, errorEl, '');
    return value;
  }

  function readState() {
    const width = readWhole(fields.width, $('price-width-error'), 'Width (mm)', MODEL.bounds.width[0], MODEL.bounds.width[1]);
    const height = readWhole(fields.height, $('price-height-error'), 'Height (mm)', MODEL.bounds.height[0], MODEL.bounds.height[1]);
    const qty = readWhole(fields.qty, $('price-qty-error'), 'Quantity', MODEL.bounds.qty[0], MODEL.bounds.qty[1]);
    const layers = Number(fields.layers.value);
    const thicknessValue = Number(fields.thickness.value);
    const thicknessKey = fields.thickness.value;
    const checked = fields.finish.find(function (radio) { return radio.checked; });
    const finishName = checked ? checked.value : '';
    if (width === null || height === null || qty === null || !MODEL.layerRate[layers] || !Number.isFinite(thicknessValue) || !Object.prototype.hasOwnProperty.call(MODEL.thickness, thicknessValue) || !MODEL.finish[finishName]) {
      return null;
    }
    return { width: width, height: height, qty: qty, layers: layers, thickness: thicknessValue, finish: finishName };
  }

  function paramsFor(state) {
    const params = new URLSearchParams();
    params.set('width', String(state.width));
    params.set('height', String(state.height));
    params.set('layers', String(state.layers));
    params.set('thickness', state.thickness.toFixed(1));
    params.set('qty', String(state.qty));
    params.set('finish', state.finish);
    return params;
  }

  function shareUrl(state) {
    const url = new URL(window.location.href);
    url.search = paramsFor(state).toString();
    url.hash = '';
    return url.href;
  }

  function syncShareUrl(state) {
    try { window.history.replaceState(null, '', shareUrl(state)); } catch (error) { /* file:// or restricted iframe */ }
  }

  function handoffUrl(state, result) {
    const params = paramsFor(state);
    params.set('from', 'price');
    params.set('price', String(result.total));
    params.set('unit', result.unit.toFixed(2));
    params.set('lead', String(result.days));
    return '../contact.html?' + params.toString() + '#inquiry-form';
  }

  function render(state, result) {
    out.total.textContent = result.total.toLocaleString('en-US');
    out.unit.textContent = '$' + fmtMoney(result.unit);
    out.lead.textContent = 'About ' + result.days + ' business ' + (result.days === 1 ? 'day' : 'days');
    out.size.textContent = state.width + ' × ' + state.height + ' mm';
    out.area.textContent = fmtArea(result.area) + ' cm² / board';
    out.volume.textContent = '× ' + result.volume.toFixed(2) + ' volume';
    out.fab.textContent = '$' + fmtMoney(result.fabTotal);
    out.setup.textContent = '$' + fmtMoney(result.setup);
    MODEL.lensQuantities.forEach(function (q) {
      const lensResult = calculate(Object.assign({}, state, { qty: q }));
      if (out.lens[q]) out.lens[q].textContent = '$' + fmtMoney(lensResult.unit);
      const box = document.querySelector('.price-lens-grid [data-lens="' + q + '"]');
      if (box) box.classList.toggle('is-current', q === state.qty);
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', Number(chip.getAttribute('data-qty')) === state.qty ? 'true' : 'false');
    });
    go.setAttribute('href', handoffUrl(state, result));
    go.removeAttribute('aria-disabled');
    go.removeAttribute('tabindex');
    lastValidState = state;
    lastResult = result;
    syncShareUrl(state);
    if (copyStatus) copyStatus.textContent = '';
  }

  function update() {
    const state = readState();
    if (!state) {
      go.setAttribute('aria-disabled', 'true');
      go.setAttribute('tabindex', '-1');
      return;
    }
    render(state, calculate(state));
  }

  function restoreFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (!Array.from(params.keys()).some(function (key) {
      return ['width', 'height', 'layers', 'thickness', 'qty', 'finish'].indexOf(key) !== -1;
    })) return;
    const values = {
      width: Number(params.get('width')), height: Number(params.get('height')),
      layers: Number(params.get('layers')), thickness: Number(params.get('thickness')),
      qty: Number(params.get('qty')), finish: params.get('finish')
    };
    if (Number.isInteger(values.width) && values.width >= MODEL.bounds.width[0] && values.width <= MODEL.bounds.width[1]) fields.width.value = String(values.width);
    if (Number.isInteger(values.height) && values.height >= MODEL.bounds.height[0] && values.height <= MODEL.bounds.height[1]) fields.height.value = String(values.height);
    if (Number.isInteger(values.qty) && values.qty >= MODEL.bounds.qty[0] && values.qty <= MODEL.bounds.qty[1]) fields.qty.value = String(values.qty);
    if (MODEL.layerRate[values.layers]) fields.layers.value = String(values.layers);
    const thicknessOption = Array.prototype.slice.call(fields.thickness.options).find(function (option) { return Number(option.value) === values.thickness; });
    if (thicknessOption) fields.thickness.value = thicknessOption.value;
    const finishRadio = fields.finish.find(function (radio) { return radio.value === values.finish; });
    if (finishRadio) finishRadio.checked = true;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      fields.qty.value = chip.getAttribute('data-qty');
      fields.qty.dispatchEvent(new Event('input', { bubbles: true }));
      fields.qty.focus({ preventScroll: true });
    });
  });
  resetButton.addEventListener('click', function () {
    fields.width.value = '100';
    fields.height.value = '80';
    fields.layers.value = '4';
    fields.thickness.value = '1.6';
    fields.qty.value = '10';
    fields.finish.forEach(function (radio) { radio.checked = radio.value === 'ENIG (gold)'; });
    lastValidState = null;
    lastResult = null;
    update();
  });
  go.addEventListener('click', function (event) {
    if (go.getAttribute('aria-disabled') === 'true' || !lastValidState || !lastResult) event.preventDefault();
  });
  copyButton.addEventListener('click', function () {
    if (!lastValidState) return;
    const url = shareUrl(lastValidState);
    function confirm() { copyStatus.textContent = 'Estimate link copied. It contains the specs, not your details.'; }
    function fallback() { copyStatus.textContent = 'Copy the address bar to share this estimate.'; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(confirm).catch(fallback);
    } else {
      fallback();
    }
  });

  restoreFromUrl();
  update();
})();
