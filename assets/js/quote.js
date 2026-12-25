/* RIVET — Get a Quote: one-page PCB quote request. */
(function () {
  'use strict';

  const form = document.getElementById('quote-form');
  if (!form) return;

  const SOURCE = '肖淇';
  const MY_EMAIL = '891406263@qq.com';
  const ENDPOINT = 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry';
  const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/' + encodeURIComponent(MY_EMAIL);
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const SUCCESS_TEXT = 'Thank you — your quote request has been received.';

  const formCard = document.getElementById('quoteFormCard');
  const successPanel = document.getElementById('quoteSuccess');
  const anotherButton = document.getElementById('quoteAnother');
  const statusEl = document.getElementById('quote-status');
  const errorSummary = document.getElementById('quoteErrorSummary');
  const errorList = document.getElementById('quoteErrorList');
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton ? submitButton.querySelector('.submit-label') : null;
  const submitLabelDefault = submitLabel ? submitLabel.textContent : 'Get my quote';
  const honey = form.querySelector('[name="_honey"]');
  let submitting = false;

  const quantity = document.getElementById('quoteQuantity');
  const layers = document.getElementById('quoteLayers');
  const dimensions = document.getElementById('quoteDimensions');
  const thickness = document.getElementById('quoteThickness');
  const finish = document.getElementById('quoteFinish');
  const delivery = document.getElementById('quoteDelivery');
  const gerber = document.getElementById('quoteGerber');
  const email = document.getElementById('quoteEmail');
  const name = document.getElementById('quoteName');
  const notes = document.getElementById('quoteNotes');
  const consent = document.getElementById('quoteConsent');

  function localDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }
  const todayString = localDateString(new Date());
  if (delivery) delivery.min = todayString;

  const configs = [
    {
      el: quantity, errorEl: document.getElementById('quoteQuantity-error'), label: 'Quantity',
      validate: function (value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Enter the quantity you need.';
        if (!/^\d+$/.test(trimmed) || Number(trimmed) < 1) return 'Enter a whole number of 1 or more.';
        if (Number(trimmed) > 1000000) return 'For very large quantities, enter 1,000,000 or less and tell us more in the notes.';
        return '';
      }
    },
    {
      el: layers, errorEl: document.getElementById('quoteLayers-error'), label: 'Layers',
      validate: function (value) { return value ? '' : 'Choose the number of layers, or “Not sure yet”.'; }
    },
    {
      el: dimensions, errorEl: document.getElementById('quoteDimensions-error'), label: 'Dimensions',
      validate: function (value) {
        const trimmed = value.trim();
        if (trimmed.length < 2) return 'Enter the board dimensions, even as an estimate.';
        return '';
      }
    },
    {
      el: thickness, errorEl: document.getElementById('quoteThickness-error'), label: 'Board thickness',
      validate: function (value) { return value ? '' : 'Choose a board thickness, or “Not sure yet”.'; }
    },
    {
      el: finish, errorEl: document.getElementById('quoteFinish-error'), label: 'Surface finish',
      validate: function (value) { return value ? '' : 'Choose a surface finish, or “Not sure yet”.'; }
    },
    {
      el: delivery, errorEl: document.getElementById('quoteDelivery-error'), label: 'Target delivery date',
      validate: function (value) {
        if (!value) return 'Choose a target delivery date. Pick an approximate date if you are not sure.';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Enter a valid target delivery date.';
        if (value < todayString) return 'Choose today or a later date.';
        return '';
      }
    },
    {
      el: gerber, errorEl: document.getElementById('quoteGerber-error'), label: 'Gerber files',
      validate: function (value) { return value ? '' : 'Tell us whether you have Gerber files, or choose “Not sure yet”.'; }
    },
    {
      el: email, errorEl: document.getElementById('quoteEmail-error'), label: 'Email',
      validate: function (value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Enter your email address.';
        if (!EMAIL_PATTERN.test(trimmed) || trimmed.length > 120) return 'Enter a valid email address, for example name@company.com.';
        return '';
      }
    },
    {
      el: consent, errorEl: document.getElementById('quoteConsent-error'), label: 'Sending confirmation',
      validate: function (value, el) { return el.checked ? '' : 'Please confirm that your details may be sent so we can reply with a quote.'; }
    }
  ];

  function fieldValue(config) {
    return config.el.type === 'checkbox' ? (config.el.checked ? 'true' : '') : config.el.value;
  }

  function validate(config) {
    return config.validate(fieldValue(config), config.el);
  }

  function setFieldError(config, message) {
    config.errorEl.textContent = message;
    config.errorEl.hidden = !message;
    config.el.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function clearFieldErrors() {
    configs.forEach(function (config) { setFieldError(config, ''); });
    if (errorSummary) errorSummary.hidden = true;
    if (errorList) errorList.innerHTML = '';
  }

  function showErrorSummary(errors) {
    if (!errorSummary || !errorList) return;
    errorList.innerHTML = '';
    errors.forEach(function (entry) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + entry.config.el.id;
      a.textContent = entry.config.label + ': ' + entry.message;
      li.appendChild(a);
      errorList.appendChild(li);
    });
    errorSummary.hidden = false;
    errorSummary.focus({ preventScroll: true });
    errorSummary.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }

  function setStatus(message, state) {
    if (!statusEl) return;
    statusEl.textContent = message;
    if (state) statusEl.dataset.state = state;
    else delete statusEl.dataset.state;
  }

  function setSubmitting(isSubmitting) {
    submitting = isSubmitting;
    form.setAttribute('aria-busy', isSubmitting ? 'true' : 'false');
    if (submitButton) submitButton.disabled = isSubmitting;
    if (submitLabel) submitLabel.textContent = isSubmitting ? 'Sending…' : submitLabelDefault;
  }

  function collectData() {
    return {
      quantity: quantity.value.trim(),
      layers: layers.value,
      dimensions: dimensions.value.trim(),
      thickness: thickness.value,
      finish: finish.value,
      delivery: delivery.value,
      gerber: gerber.value,
      email: email.value.trim(),
      name: name ? name.value.trim() : '',
      notes: notes ? notes.value.trim() : ''
    };
  }

  function buildMessage(data) {
    return [
      'RIVET — PCB quote request',
      '',
      'Quantity: ' + data.quantity + ' pcs',
      'Layers: ' + data.layers,
      'Dimensions: ' + data.dimensions,
      'Board thickness: ' + data.thickness,
      'Surface finish: ' + data.finish,
      'Target delivery date: ' + data.delivery + ' (YYYY-MM-DD)',
      'Gerber files: ' + data.gerber,
      'Email: ' + data.email,
      'Name / company: ' + (data.name || 'Not provided'),
      '',
      'Anything else:',
      data.notes || '(none)'
    ].join('\n');
  }

  function fetchWithTimeout(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = window.setTimeout(function () { controller.abort(); }, timeoutMs);
    return fetch(url, Object.assign({}, options, { signal: controller.signal })).finally(function () {
      window.clearTimeout(timer);
    });
  }

  function parseJsonSafely(response) {
    return response.text().then(function (text) {
      if (!text) return null;
      try { return JSON.parse(text); } catch (error) { return null; }
    });
  }

  function isSuccessFlag(value) {
    return value === true || value === 'true';
  }

  function sendQuote(data) {
    const message = buildMessage(data);
    const displayName = data.name || 'Quote request';
    const common = { name: displayName, email: data.email, company: '', message: message };

    const emailRequest = fetchWithTimeout(FORMSUBMIT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.assign({}, common, {
        _subject: '网站询价 · ' + data.quantity + ' pcs · ' + data.layers,
        _honey: honey ? honey.value : ''
      }))
    }, 25000).then(function (response) {
      return parseJsonSafely(response).then(function (json) {
        return { ok: response.ok, status: response.status, data: json };
      });
    }).catch(function () {
      return { ok: false, status: 0, data: null };
    });

    const systemRequest = fetchWithTimeout(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: SOURCE,
        name: displayName,
        email: common.email,
        company: '',
        message: message,
        site_url: location.origin,
        page: location.pathname,
        _honey: honey ? honey.value : ''
      })
    }, 25000).then(function (response) {
      return parseJsonSafely(response).then(function (json) {
        return { ok: response.ok, status: response.status, data: json };
      });
    }).catch(function () {
      return { ok: false, status: 0, data: null };
    });

    return Promise.all([emailRequest, systemRequest]);
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (submitting) return;

    const errors = [];
    configs.forEach(function (config) {
      const message = validate(config);
      setFieldError(config, message);
      if (message) errors.push({ config: config, message: message });
    });
    if (errors.length) {
      showErrorSummary(errors);
      return;
    }
    if (errorSummary) errorSummary.hidden = true;
    if (errorList) errorList.innerHTML = '';

    // Bots that fill the hidden field are quietly ignored.
    if (honey && honey.value.trim()) {
      form.reset();
      clearFieldErrors();
      return;
    }

    setStatus('Sending your quote request…', 'sending');
    setSubmitting(true);
    const result = await sendQuote(collectData());
    setSubmitting(false);
    const systemResult = result[1];

    if (systemResult.ok && systemResult.data && isSuccessFlag(systemResult.data.success)) {
      setStatus(SUCCESS_TEXT, 'success');
      form.reset();
      clearFieldErrors();
      if (formCard) formCard.hidden = true;
      if (successPanel) {
        successPanel.hidden = false;
        successPanel.focus({ preventScroll: false });
      }
      return;
    }

    let errorMessage = 'Network error — please try again.';
    if (systemResult.data && typeof systemResult.data.message === 'string' && systemResult.data.message.trim()) {
      errorMessage = systemResult.data.message;
    } else if (systemResult.status && systemResult.status !== 0) {
      errorMessage = 'The inquiry system returned an error (HTTP ' + systemResult.status + '). Please try again.';
    }
    setStatus(errorMessage, 'error');
    if (statusEl) statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  configs.forEach(function (config) {
    if (config.el.type !== 'checkbox') {
      config.el.addEventListener('blur', function () {
        setFieldError(config, validate(config));
      });
    }
    config.el.addEventListener('input', function () {
      if (config.el.getAttribute('aria-invalid') === 'true') setFieldError(config, validate(config));
      if (statusEl && statusEl.dataset.state === 'error') setStatus('', '');
    });
    config.el.addEventListener('change', function () {
      if (config.el.type === 'checkbox' || config.el.getAttribute('aria-invalid') === 'true') {
        setFieldError(config, validate(config));
      }
      if (statusEl && statusEl.dataset.state === 'error') setStatus('', '');
    });
  });

  if (errorList) {
    errorList.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        event.preventDefault();
        target.focus({ preventScroll: false });
      }
    });
  }

  if (anotherButton) {
    anotherButton.addEventListener('click', function () {
      if (successPanel) successPanel.hidden = true;
      if (formCard) formCard.hidden = false;
      setStatus('', '');
      clearFieldErrors();
      form.reset();
      if (quantity) quantity.focus({ preventScroll: true });
    });
  }
})();
