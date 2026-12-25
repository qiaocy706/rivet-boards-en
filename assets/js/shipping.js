/* RIVET — Shipping & Delivery destination rate finder.
   Country list: public country-by-continent dataset, normalised and trimmed of
   duplicate UK home-nation rows and uninhabited Antarctic entries.
   Ranges are planning estimates only; the written quotation is final. */
(function () {
  'use strict';
  const ZONES = {
    asia: { label: 'Asia', price: 'US$18–45', days: '2–8 business days' },
    europe: { label: 'Europe', price: 'US$32–69', days: '5–12 business days' },
    'north-america': { label: 'North America', price: 'US$28–65', days: '5–12 business days' },
    'south-america': { label: 'South America', price: 'US$42–89', days: '8–18 business days' },
    africa: { label: 'Africa', price: 'US$38–85', days: '7–18 business days' },
    oceania: { label: 'Oceania', price: 'US$30–75', days: '5–14 business days' }
  };
  const COUNTRIES = [{"name":"Afghanistan","region":"asia"},{"name":"Albania","region":"europe"},{"name":"Algeria","region":"africa"},{"name":"American Samoa","region":"oceania"},{"name":"Andorra","region":"europe"},{"name":"Angola","region":"africa"},{"name":"Anguilla","region":"north-america"},{"name":"Antigua and Barbuda","region":"north-america"},{"name":"Argentina","region":"south-america"},{"name":"Armenia","region":"asia"},{"name":"Aruba","region":"north-america"},{"name":"Australia","region":"oceania"},{"name":"Austria","region":"europe"},{"name":"Azerbaijan","region":"asia"},{"name":"Bahamas","region":"north-america"},{"name":"Bahrain","region":"asia"},{"name":"Bangladesh","region":"asia"},{"name":"Barbados","region":"north-america"},{"name":"Belarus","region":"europe"},{"name":"Belgium","region":"europe"},{"name":"Belize","region":"north-america"},{"name":"Benin","region":"africa"},{"name":"Bermuda","region":"north-america"},{"name":"Bhutan","region":"asia"},{"name":"Bolivia","region":"south-america"},{"name":"Bosnia and Herzegovina","region":"europe"},{"name":"Botswana","region":"africa"},{"name":"Brazil","region":"south-america"},{"name":"British Virgin Islands","region":"north-america"},{"name":"Brunei","region":"asia"},{"name":"Bulgaria","region":"europe"},{"name":"Burkina Faso","region":"africa"},{"name":"Burundi","region":"africa"},{"name":"Cabo Verde","region":"africa"},{"name":"Cambodia","region":"asia"},{"name":"Cameroon","region":"africa"},{"name":"Canada","region":"north-america"},{"name":"Cayman Islands","region":"north-america"},{"name":"Central African Republic","region":"africa"},{"name":"Chad","region":"africa"},{"name":"Chile","region":"south-america"},{"name":"China","region":"asia"},{"name":"Christmas Island","region":"oceania"},{"name":"Cocos (Keeling) Islands","region":"oceania"},{"name":"Colombia","region":"south-america"},{"name":"Comoros","region":"africa"},{"name":"Congo (Republic)","region":"africa"},{"name":"Cook Islands","region":"oceania"},{"name":"Costa Rica","region":"north-america"},{"name":"Croatia","region":"europe"},{"name":"Cuba","region":"north-america"},{"name":"Cyprus","region":"asia"},{"name":"Czech Republic","region":"europe"},{"name":"Denmark","region":"europe"},{"name":"Djibouti","region":"africa"},{"name":"Dominica","region":"north-america"},{"name":"Dominican Republic","region":"north-america"},{"name":"DR Congo","region":"africa"},{"name":"Ecuador","region":"south-america"},{"name":"Egypt","region":"africa"},{"name":"El Salvador","region":"north-america"},{"name":"Equatorial Guinea","region":"africa"},{"name":"Eritrea","region":"africa"},{"name":"Estonia","region":"europe"},{"name":"Eswatini","region":"africa"},{"name":"Ethiopia","region":"africa"},{"name":"Falkland Islands","region":"south-america"},{"name":"Faroe Islands","region":"europe"},{"name":"Fiji Islands","region":"oceania"},{"name":"Finland","region":"europe"},{"name":"France","region":"europe"},{"name":"French Guiana","region":"south-america"},{"name":"French Polynesia","region":"oceania"},{"name":"Gabon","region":"africa"},{"name":"Gambia","region":"africa"},{"name":"Georgia","region":"asia"},{"name":"Germany","region":"europe"},{"name":"Ghana","region":"africa"},{"name":"Gibraltar","region":"europe"},{"name":"Greece","region":"europe"},{"name":"Greenland","region":"north-america"},{"name":"Grenada","region":"north-america"},{"name":"Guadeloupe","region":"north-america"},{"name":"Guam","region":"oceania"},{"name":"Guatemala","region":"north-america"},{"name":"Guinea","region":"africa"},{"name":"Guinea-Bissau","region":"africa"},{"name":"Guyana","region":"south-america"},{"name":"Haiti","region":"north-america"},{"name":"Holy See (Vatican City State)","region":"europe"},{"name":"Honduras","region":"north-america"},{"name":"Hong Kong SAR","region":"asia"},{"name":"Hungary","region":"europe"},{"name":"Iceland","region":"europe"},{"name":"India","region":"asia"},{"name":"Indonesia","region":"asia"},{"name":"Iran","region":"asia"},{"name":"Iraq","region":"asia"},{"name":"Ireland","region":"europe"},{"name":"Israel","region":"asia"},{"name":"Italy","region":"europe"},{"name":"Ivory Coast","region":"africa"},{"name":"Jamaica","region":"north-america"},{"name":"Japan","region":"asia"},{"name":"Jordan","region":"asia"},{"name":"Kazakhstan","region":"asia"},{"name":"Kenya","region":"africa"},{"name":"Kiribati","region":"oceania"},{"name":"Kuwait","region":"asia"},{"name":"Kyrgyzstan","region":"asia"},{"name":"Laos","region":"asia"},{"name":"Latvia","region":"europe"},{"name":"Lebanon","region":"asia"},{"name":"Lesotho","region":"africa"},{"name":"Liberia","region":"africa"},{"name":"Libya","region":"africa"},{"name":"Liechtenstein","region":"europe"},{"name":"Lithuania","region":"europe"},{"name":"Luxembourg","region":"europe"},{"name":"Macao SAR","region":"asia"},{"name":"Madagascar","region":"africa"},{"name":"Malawi","region":"africa"},{"name":"Malaysia","region":"asia"},{"name":"Maldives","region":"asia"},{"name":"Mali","region":"africa"},{"name":"Malta","region":"europe"},{"name":"Marshall Islands","region":"oceania"},{"name":"Martinique","region":"north-america"},{"name":"Mauritania","region":"africa"},{"name":"Mauritius","region":"africa"},{"name":"Mexico","region":"north-america"},{"name":"Micronesia (Federated States)","region":"oceania"},{"name":"Moldova","region":"europe"},{"name":"Monaco","region":"europe"},{"name":"Mongolia","region":"asia"},{"name":"Montenegro","region":"europe"},{"name":"Montserrat","region":"north-america"},{"name":"Morocco","region":"africa"},{"name":"Mozambique","region":"africa"},{"name":"Myanmar","region":"asia"},{"name":"Namibia","region":"africa"},{"name":"Nauru","region":"oceania"},{"name":"Nepal","region":"asia"},{"name":"Netherlands","region":"europe"},{"name":"New Caledonia","region":"oceania"},{"name":"New Zealand","region":"oceania"},{"name":"Nicaragua","region":"north-america"},{"name":"Niger","region":"africa"},{"name":"Nigeria","region":"africa"},{"name":"Niue","region":"oceania"},{"name":"Norfolk Island","region":"oceania"},{"name":"North Korea","region":"asia"},{"name":"North Macedonia","region":"europe"},{"name":"Northern Mariana Islands","region":"oceania"},{"name":"Norway","region":"europe"},{"name":"Oman","region":"asia"},{"name":"Pakistan","region":"asia"},{"name":"Palau","region":"oceania"},{"name":"Palestine","region":"asia"},{"name":"Panama","region":"north-america"},{"name":"Papua New Guinea","region":"oceania"},{"name":"Paraguay","region":"south-america"},{"name":"Peru","region":"south-america"},{"name":"Philippines","region":"asia"},{"name":"Pitcairn","region":"oceania"},{"name":"Poland","region":"europe"},{"name":"Portugal","region":"europe"},{"name":"Puerto Rico","region":"north-america"},{"name":"Qatar","region":"asia"},{"name":"Romania","region":"europe"},{"name":"Russia","region":"europe"},{"name":"Rwanda","region":"africa"},{"name":"Saint Kitts and Nevis","region":"north-america"},{"name":"Saint Lucia","region":"north-america"},{"name":"Saint Pierre and Miquelon","region":"north-america"},{"name":"Saint Vincent and the Grenadines","region":"north-america"},{"name":"Samoa","region":"oceania"},{"name":"San Marino","region":"europe"},{"name":"Sao Tome and Principe","region":"africa"},{"name":"Saudi Arabia","region":"asia"},{"name":"Senegal","region":"africa"},{"name":"Serbia","region":"europe"},{"name":"Seychelles","region":"africa"},{"name":"Sierra Leone","region":"africa"},{"name":"Singapore","region":"asia"},{"name":"Slovakia","region":"europe"},{"name":"Slovenia","region":"europe"},{"name":"Solomon Islands","region":"oceania"},{"name":"Somalia","region":"africa"},{"name":"South Africa","region":"africa"},{"name":"South Korea","region":"asia"},{"name":"South Sudan","region":"africa"},{"name":"Spain","region":"europe"},{"name":"Sri Lanka","region":"asia"},{"name":"Sudan","region":"africa"},{"name":"Suriname","region":"south-america"},{"name":"Svalbard and Jan Mayen","region":"europe"},{"name":"Sweden","region":"europe"},{"name":"Switzerland","region":"europe"},{"name":"Syria","region":"asia"},{"name":"Taiwan, China","region":"asia"},{"name":"Tajikistan","region":"asia"},{"name":"Tanzania","region":"africa"},{"name":"Thailand","region":"asia"},{"name":"Timor-Leste","region":"asia"},{"name":"Togo","region":"africa"},{"name":"Tokelau","region":"oceania"},{"name":"Tonga","region":"oceania"},{"name":"Trinidad and Tobago","region":"north-america"},{"name":"Tunisia","region":"africa"},{"name":"Turkey","region":"asia"},{"name":"Turkmenistan","region":"asia"},{"name":"Turks and Caicos Islands","region":"north-america"},{"name":"Tuvalu","region":"oceania"},{"name":"U.S. Virgin Islands","region":"north-america"},{"name":"Uganda","region":"africa"},{"name":"Ukraine","region":"europe"},{"name":"United Arab Emirates","region":"asia"},{"name":"United Kingdom","region":"europe"},{"name":"United States","region":"north-america"},{"name":"United States Minor Outlying Islands","region":"oceania"},{"name":"Uruguay","region":"south-america"},{"name":"Uzbekistan","region":"asia"},{"name":"Vanuatu","region":"oceania"},{"name":"Venezuela","region":"south-america"},{"name":"Vietnam","region":"asia"},{"name":"Wallis and Futuna","region":"oceania"},{"name":"Yemen","region":"asia"},{"name":"Zambia","region":"africa"},{"name":"Zimbabwe","region":"africa"}];
  const OVERRIDES = {
    'China': { price: 'US$8–18', days: '1–3 business days' },
    'Hong Kong SAR': { price: 'US$16–30', days: '2–5 business days' },
    'Macao SAR': { price: 'US$16–30', days: '2–5 business days' },
    'Taiwan, China': { price: 'US$16–30', days: '2–5 business days' }
  };
  const ORDER = ['all', 'asia', 'europe', 'north-america', 'south-america', 'africa', 'oceania'];

  window.RIVET_SHIPPING_DATA = { zones: ZONES, countries: COUNTRIES };
  const root = document.querySelector('[data-shipping-finder]');
  if (!root) return;
  const grid = root.querySelector('[data-rate-grid]');
  const summary = root.querySelector('[data-rate-summary]');
  const search = root.querySelector('[data-rate-search]');
  const tabs = Array.prototype.slice.call(root.querySelectorAll('[data-rate-region]'));
  const emptyText = root.querySelector('[data-rate-empty]');
  let activeRegion = 'all';

  function regionLabel(id) {
    return id === 'all' ? 'all regions' : ZONES[id].label;
  }

  function render() {
    const query = (search && search.value ? search.value.trim().toLowerCase() : '');
    const matches = COUNTRIES.filter(function (country) {
      if (query) return country.name.toLowerCase().indexOf(query) !== -1;
      return activeRegion === 'all' || country.region === activeRegion;
    });
    grid.innerHTML = matches.map(function (country) {
      const zone = ZONES[country.region];
      const override = OVERRIDES[country.name];
      const price = override ? override.price : zone.price;
      const days = override ? override.days : zone.days;
      return '<article class="rate-row">' +
        '<div class="rate-row-main"><h4>' + escapeHTML(country.name) + '</h4><span class="rate-region">' + escapeHTML(zone.label) + '</span></div>' +
        '<div class="rate-row-figures"><span class="rate-price">' + escapeHTML(price) + '</span><span class="rate-days">' + escapeHTML(days) + '</span></div>' +
        '</article>';
    }).join('');
    if (!matches.length) {
      grid.innerHTML = '<p class="rate-empty">No destination matches “' + escapeHTML(search.value.trim()) + '”. Try a shorter country name or choose another region.</p>';
    }
    if (summary) {
      summary.textContent = query
        ? matches.length + (matches.length === 1 ? ' destination matches ' : ' destinations match ') + '“' + search.value.trim() + '” across all regions.'
        : 'Showing ' + matches.length + ' destinations in ' + regionLabel(activeRegion) + '.';
    }
    if (emptyText) emptyText.hidden = matches.length !== 0;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeRegion = tab.getAttribute('data-rate-region');
      tabs.forEach(function (other) { other.setAttribute('aria-pressed', other === tab ? 'true' : 'false'); });
      if (search) search.value = '';
      render();
    });
  });
  if (search) search.addEventListener('input', render);
  render();
})();
