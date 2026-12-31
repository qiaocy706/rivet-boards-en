/* RIVET — bring an estimate from /price/ into the contact inquiry form.
   Loaded only on contact.html, after app.js. Reads the URL parameters, fills
   visible form fields (never submits), and lets the visitor review first. */
(function () {
  'use strict';

  const form = document.getElementById('inquiry-form');
  if (!form) return;
  const params = new URLSearchParams(window.location.search);
  if (params.get('from') !== 'price') return;

  const finishOptions = ['HASL', 'Lead-free HASL', 'ENIG (gold)', 'Bare copper'];
  const width = Number(params.get('width'));
  const height = Number(params.get('height'));
  const layers = Number(params.get('layers'));
  const thickness = Number(params.get('thickness'));
  const qty = Number(params.get('qty'));
  const finish = params.get('finish');
  const price = Number(params.get('price'));
  const unit = Number(params.get('unit'));
  const lead = Number(params.get('lead'));
  if (!Number.isInteger(width) || width < 20 || width > 400) return;
  if (!Number.isInteger(height) || height < 20 || height > 400) return;
  if (!Number.isInteger(layers) || [2, 4, 6, 8].indexOf(layers) === -1) return;
  if ([0.8, 1.0, 1.2, 1.6, 2.0].indexOf(thickness) === -1) return;
  if (!Number.isInteger(qty) || qty < 1 || qty > 5000) return;
  if (finishOptions.indexOf(finish) === -1) return;
  if (!Number.isFinite(price) || price < 1 || price > 100000000) return;
  if (!Number.isFinite(unit) || unit < 0 || unit > 100000000) return;
  if (!Number.isInteger(lead) || lead < 1 || lead > 60) return;

  const type = document.getElementById('rfqType');
  const quantity = document.getElementById('rfqQuantity');
  const message = document.getElementById('rfqMessage');
  if (!type || !quantity || !message) return;
  const notice = document.getElementById('priceHandoffNote');

  const priceText = Math.round(price).toLocaleString('en-US');
  const unitText = unit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const qtyRange = qty <= 10 ? '1–10 units (sample / evaluation)'
    : qty <= 100 ? '11–100 units'
      : qty <= 1000 ? '101–1,000 units' : '1,000+ units';

  const text = [
    'RIVET instant estimate — reference configuration for this inquiry',
    '',
    'Configuration: ' + layers + '-layer bare PCB, ' + width + ' × ' + height + ' mm, ' + thickness.toFixed(1) + ' mm thick, ' + qty + ' pcs, ' + finish + ' surface finish.',
    'Reference estimate: $' + priceText + ' total; about $' + unitText + ' per board.',
    'Estimated production: about ' + lead + ' business days (excludes shipping).',
    '',
    'I would like to confirm this specification and receive a written quotation. Please let me know if anything needs adjusting.',
    '',
    'Sent from the RIVET Price calculator. Reference only; final pricing follows a written quotation.'
  ].join('\n');

  type.value = 'Custom or volume production';
  type.dispatchEvent(new Event('change', { bubbles: true }));
  quantity.value = qtyRange;
  quantity.dispatchEvent(new Event('change', { bubbles: true }));
  message.value = text;
  message.dispatchEvent(new Event('input', { bubbles: true }));

  if (notice) {
    notice.textContent = 'Your estimate is ready in the Requirements box below. Review the specification, add your contact details and consent, then press Send inquiry. Nothing has been sent yet.';
    notice.hidden = false;
  }
})();
