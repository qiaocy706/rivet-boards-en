/* RIVET · Control Boards & Embedded Modules
   Static, dependency-free hash-routed catalogue.
   Shared data and interactions for the four independent RIVET pages. */
(function () {
  'use strict';

  const CATEGORIES = {
    industrial: { name: 'Industrial Control', short: 'Industrial Control' },
    drive: { name: 'Drivers & Expansion', short: 'Drivers & Expansion' },
    embedded: { name: 'Embedded & Connectivity', short: 'Embedded & Connectivity' }
  };

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /*
   * Every product maps to one distinct supplied photograph.
   * Only model names, silkscreen labels and visibly identifiable structures from
   * the material are stated. Unknown electrical values are deliberately omitted.
   */
  const PRODUCTS = [
    {
      id: 'interra-blue',
      code: 'IC—01',
      category: 'industrial',
      featured: true,
      name: 'INTERRA Blue Industrial Mainboard',
      series: 'INTERRA',
      modelCode: 'IC—01 / INTERRA',
      image: 'assets/img/interra-blue.webp',
      imageAlt: 'INTERRA blue industrial mainboard photographed on white: a white finned heatsink and two Samsung memory chips sit at the centre, surrounded by HDMI, RJ45, USB, audio and multiple white expansion sockets.',
      summary: 'A blue control mainboard with a white finned heatsink, two Samsung memory chips and a broad set of display, network and expansion interfaces.',
      description: 'An INTERRA industrial mainboard in blue solder mask. The board combines a white finned heatsink, two Samsung memory chips and a broad interface set including HDMI, RJ45, USB, audio, a coin-cell holder and multiple wire-to-board connectors.',
      highlights: ['White finned heatsink', '2× Samsung memory', 'Display & expansion I/O'],
      specs: [
        ['Product series', 'INTERRA'],
        ['Board format', 'Blue PCB industrial mainboard'],
        ['Cooling', 'On-board white finned heatsink (pictured)'],
        ['Memory', '2× Samsung memory chips (board silkscreen)'],
        ['Display & network', 'On-board HDMI and RJ45 (pictured)'],
        ['Expansion', 'Multiple white wire-to-board connectors; green pluggable terminal blocks'],
        ['Other I/O', 'USB, audio jacks and coin-cell holder (pictured)'],
        ['Note', 'Processor under the heatsink and electrical ratings are not stated in the supplied material']
      ],
      applications: ['Industrial displays & system control', 'Control and interface carrier boards', 'Multi-interface expansion designs']
    },
    {
      id: 'ti-am3359-sim900a',
      code: 'IC—02',
      category: 'industrial',
      featured: false,
      name: 'TI-AM3359 + SIM900A Industrial Board',
      series: 'TI AM3359 / SIM900A',
      modelCode: 'IC—02 / AM3359 + SIM900A',
      image: 'assets/img/ti-am3359-sim900a.webp',
      imageAlt: 'TI-AM3359 + SIM900A black industrial board photographed on white: the AM3359 processor and Link-PP network transformer sit on the left, with the SIM900A module, MicroSD slot, audio jacks and pin headers on the right.',
      summary: 'Built around the TI AM3359 application processor and SIM900A cellular module, with an on-board network transformer, memory card slot and expansion headers.',
      description: 'A black industrial communication board built around the TI AM3359 application processor and SIM900A cellular module. It integrates a network transformer, MicroSD slot, audio jacks and multiple expansion headers.',
      highlights: ['AM3359 application processing', 'SIM900A cellular communication', 'Network & memory expansion'],
      specs: [
        ['Main processor', 'TI AM3359 (board silkscreen)'],
        ['Cellular module', 'SIMCom SIM900A (board silkscreen)'],
        ['Network device', 'Link-PP network transformer (board silkscreen)'],
        ['Storage', 'MicroSD card slot (silkscreen)'],
        ['Audio', 'On-board audio jacks (pictured)'],
        ['Expansion', 'Multiple pin headers and reserved footprints (silkscreen includes SMC and BLUETOOTH)'],
        ['Board format', 'Black PCB industrial communication board'],
        ['Note', 'Supply voltage, frequency bands and pin definitions should be confirmed in the official datasheet']
      ],
      applications: ['Industrial communication gateways', 'Remote data acquisition', 'Networked control carrier boards']
    },
    {
      id: 'an87c196ca18',
      code: 'IC—03',
      category: 'industrial',
      featured: true,
      name: 'AN87C196CA18 Industrial Control Board',
      series: 'AN87C196CA18',
      modelCode: 'IC—03 / AN87C196CA18',
      image: 'assets/img/an87c196ca18.webp',
      imageAlt: 'AN87C196CA18 green industrial control board at an angle: a square surface-mount processor, peripheral logic ICs, crystal oscillator, electrolytic capacitors and through-hole headers are visible.',
      summary: 'A classic industrial control board built around the AN87C196CA18 microcontroller, with green solder mask and through-hole header expansion.',
      description: 'A green industrial control board centred on the AN87C196CA18 microcontroller. The board carries a square surface-mount processor, peripheral logic, a crystal oscillator and electrolytic capacitors, with through-hole headers and jumper links for expansion.',
      highlights: ['AN87C196CA18 processor', 'Surface-mount package', 'Through-hole header expansion'],
      specs: [
        ['Main device', 'AN87C196CA18 (as labelled in the supplied material; surface-mount package)'],
        ['Board format', 'Green PCB industrial control board'],
        ['Expansion', 'Through-hole pin headers and jumper links (pictured)'],
        ['Supporting devices', 'Logic ICs, crystal oscillator, electrolytic capacitors and passives (pictured)'],
        ['Mounting', 'Corner mounting holes (pictured)'],
        ['Note', 'Board model, supply voltage and dimensions are not stated in the supplied material']
      ],
      applications: ['Legacy industrial control maintenance', 'Embedded control designs', 'Microcontroller teaching reference']
    },
    {
      id: 'rudy-pic18f97j94',
      code: 'IC—04',
      category: 'industrial',
      featured: false,
      name: 'RUDY Control Board · PIC18F97J94',
      series: 'RUDY / PIC18F97J94',
      modelCode: 'IC—04 / PIC18F97J94',
      image: 'assets/img/rudy-pic18f97j94.webp',
      imageAlt: 'Complete front view of the RUDY control board mounted in a transparent test fixture: the Microchip PIC18F97J94 sits at the centre, with a Micro-USB port on the left and test points around the green board.',
      summary: 'A RUDY control board built around the Microchip PIC18F97J94, with a Micro-USB port and a clearly laid-out set of test points.',
      description: 'The RUDY control board is centred on the Microchip PIC18F97J94 and carries a Micro-USB port, supporting circuitry and numerous test points. The supplied photograph shows the complete front side mounted in a transparent test fixture.',
      highlights: ['PIC18F97J94 processor', 'Micro-USB port', 'Multiple test points'],
      specs: [
        ['Main device', 'Microchip PIC18F97J94 (board silkscreen)'],
        ['Board designation', 'RUDY control board (as labelled in the supplied material)'],
        ['On-board I/O', 'Micro-USB, tactile switch and white wire-to-board connectors (pictured)'],
        ['Test access', 'Multiple test points (TP) and surrounding interfaces'],
        ['Photo state', 'Board mounted in a transparent test fixture'],
        ['Note', 'Confirm the exact revision, electrical ratings and pin definitions in the official documentation']
      ],
      applications: ['Control-board development & validation', 'Data acquisition and control', 'Interface expansion and debugging']
    },
    {
      id: 'st-mainboard',
      code: 'IC—05',
      category: 'industrial',
      featured: false,
      name: 'ST Control Board',
      series: 'ST CONTROL PLATFORM',
      modelCode: 'IC—05 / ST CONTROL BOARD',
      image: 'assets/img/st-mainboard.webp',
      imageAlt: 'STMicroelectronics control board photographed on white: a green square PCB with an ST control chip, several peripheral ICs, inductors and passives, and a black expansion socket along the top edge.',
      summary: 'A green control board built around an STMicroelectronics control solution, with multiple peripheral ICs, inductors and an expansion header.',
      description: 'A green circuit board centred on an STMicroelectronics control device, with peripheral ICs, inductors, capacitors and resistors plus a black expansion socket. It is a useful reference for embedded control and equipment-control board designs.',
      highlights: ['ST control solution', 'Multiple peripheral ICs', 'On-board expansion socket'],
      specs: [
        ['Control platform', 'STMicroelectronics (as labelled in the supplied material; exact part number not stated)'],
        ['Board format', 'Green PCB control board'],
        ['Expansion', 'Multi-pin black expansion socket (pictured)'],
        ['Supporting devices', 'Multiple ICs, inductors, electrolytic capacitors and passives (pictured)'],
        ['Mounting', 'Board-edge mounting holes (pictured)'],
        ['Note', 'The standalone board model, supply range and pin definitions are not stated in the supplied material']
      ],
      applications: ['Embedded control development', 'Equipment-control board reference', 'Legacy industrial equipment maintenance']
    },
    {
      id: 'iota-forte',
      code: 'DX—01',
      category: 'drive',
      featured: true,
      name: 'IOTA-Forte Industrial Control Board Rev1.5',
      series: 'IOTA-FORTE / REV1.5',
      modelCode: 'DX—01 / IOTA-FORTE REV1.5',
      image: 'assets/img/iota-forte.webp',
      imageAlt: 'IOTA-Forte Rev1.5 industrial control board photographed diagonally on white: a white PCB with black pluggable terminals along two edges, a square controller at the centre and DIn/DOut silkscreen labels.',
      summary: 'An industrial control board in white solder mask, silkscreened IOTA-Forte and Rev1.5, with two banks of black pluggable terminals.',
      description: 'The IOTA-Forte industrial control board, marked Rev1.5. White solder mask is paired with two banks of black pluggable terminals, while the board silkscreen shows DIn and DOut channel labels, a main controller and a dense array of supporting components.',
      highlights: ['White solder mask', 'Rev1.5 board marking', 'Pluggable terminal banks'],
      specs: [
        ['Silkscreen', 'IOTA-Forte / revision marked Rev1.5'],
        ['Board format', 'White solder-mask industrial control PCB'],
        ['Input / output', 'DIn and DOut channel labels visible on the board (pictured)'],
        ['Connections', 'Two banks of black pluggable terminal blocks (pictured)'],
        ['Supporting devices', 'Main controller, diodes, resistors, capacitors and other passives (pictured)'],
        ['Mounting', 'Corner mounting holes (pictured)'],
        ['Note', 'Supply range, channel ratings and terminal pitch are not stated in the supplied material']
      ],
      applications: ['Industrial control and automation', 'Distributed I/O expansion', 'Control-board design reference']
    },
    {
      id: 'iota-extender-24di-4do',
      code: 'DX—02',
      category: 'drive',
      featured: true,
      name: 'IoTA Extender 24DI-4DO Expansion Module',
      series: 'IOTA EXTENDER / REV1.1',
      modelCode: 'DX—02 / 24DI-4DO REV1.1',
      image: 'assets/img/iota-extender-24di-4do.webp',
      imageAlt: 'IoTA Extender 24DI-4DO Rev1.1 expansion module photographed on white: a white PCB with banks of black pluggable terminals at both ends and silkscreen reading 24DI-4DO and Rev1.1.',
      summary: 'An IoTA digital I/O expansion module marked 24DI-4DO and Rev1.1, with banks of black pluggable terminals.',
      description: 'The IoTA Extender 24DI-4DO digital expansion module, Rev1.1, provides 24 digital inputs and 4 digital outputs. Its white board carries multiple black pluggable terminal blocks and four corner fixing holes.',
      highlights: ['24 digital inputs', '4 digital outputs', 'Pluggable terminals'],
      specs: [
        ['Silkscreen', 'IoTA Extender 24DI-4DO / Rev1.1'],
        ['Digital inputs', '24 DI channels (from model name and board silkscreen)'],
        ['Digital outputs', '4 DO channels (from model name and board silkscreen)'],
        ['Connections', 'Multiple black pluggable terminal blocks (pictured)'],
        ['Board format', 'White solder-mask expansion module'],
        ['Mounting', 'Four corner plated fixing holes (pictured)'],
        ['Note', 'I/O voltage levels, isolation and load ratings should be confirmed in the official datasheet']
      ],
      applications: ['Industrial PC I/O expansion', 'PLC companion modules', 'Digital data acquisition and control']
    },
    {
      id: 'robotican-tcr2',
      code: 'DX—03',
      category: 'drive',
      featured: false,
      name: 'RoboTiCan TCR2 Motor Driver Board',
      series: 'ROBOTICAN TCR2',
      modelCode: 'DX—03 / TCR2.1100.00',
      image: 'assets/img/robotican-tcr2.webp',
      imageFull: 'assets/img/robotican-tcr2-full.webp',
      imageFullWidth: 900,
      imageFullHeight: 1320,
      imageAlt: 'RoboTiCan TCR2 motor driver board: four ST VNH2SP30 driver ICs occupy the lower half of the green PCB, with a ring inductor, electrolytic capacitors and terminal footprints above.',
      dialogCaption: 'The catalogue card shows a close-up of the power-driver section; this sheet shows the complete RoboTiCan TCR2 board.',
      summary: 'A power driver board for robotic motion control, with four ST VNH2SP30 driver ICs and a ring inductor, electrolytic capacitors and other power components.',
      description: 'RoboTiCan TCR2 series motor driver board, board silkscreen TCR2.1100.00. It carries four ST VNH2SP30 driver ICs together with a ring inductor, an electrolytic capacitor bank and power diodes.',
      highlights: ['4 × VNH2SP30', 'Power-stage components', 'Robotic motion control'],
      specs: [
        ['Board silkscreen', 'RoboTiCan TCR2.1100.00'],
        ['Manufacturer silkscreen', 'RoboTiCan LTD'],
        ['Driver ICs', '4 × ST VNH2SP30 (board silkscreen)'],
        ['Power components', 'Ring inductor, electrolytic capacitor bank and power diodes (pictured)'],
        ['Layout', 'Portrait-format multi-channel power driver board'],
        ['Mounting', 'Corner mounting holes and multiple header footprints (pictured)'],
        ['Note', 'Operating voltage, continuous current and control logic are not stated in the supplied material']
      ],
      applications: ['Mobile robot drives', 'Motor control and actuators', 'Motion-control systems']
    },
    {
      id: 'note-board-8ch-24v',
      code: 'DX—04',
      category: 'drive',
      featured: false,
      name: 'NOTE-Board 8-Channel Distribution Board (24V)',
      series: 'NOTE-BOARD / 24V',
      modelCode: 'DX—04 / NOTE-BOARD 24V',
      image: 'assets/img/note-board-8ch-24v.webp',
      imageAlt: 'NOTE-Board eight-channel 24V distribution board: a long green PCB divided into channel sections with 24V, S and GND markings, plated through-hole termination pads and a NOTE-Board marking at bottom right.',
      summary: 'An eight-channel distribution board for 24V field wiring, with each channel laid out separately and 24V, S and GND termination pads reserved.',
      description: 'The NOTE-Board eight-channel 24V distribution board reserves separate areas for eight channels, with through-hole pads for 24V, S and GND connections. The photographed board is supplied without pluggable terminals installed and is suited to control-cabinet and field-wiring projects.',
      highlights: ['8-channel distribution', '24V marking', 'Channel-by-channel layout'],
      specs: [
        ['Silkscreen', 'NOTE-Board'],
        ['Distribution channels', '8 channels (as labelled in the supplied material)'],
        ['Voltage marking', '24V (as labelled in the supplied material)'],
        ['Channel labels', 'Each channel shows 24V / S / GND markings (pictured)'],
        ['Termination state', 'Terminal positions are through-hole pads; terminal blocks are not fitted in the supplied photo'],
        ['Board format', 'Long green PCB with channel-by-channel partitioning'],
        ['Note', 'Per-channel current, wire gauge and terminal model should be confirmed in the official documentation']
      ],
      applications: ['24V field distribution', 'Control-cabinet wiring', 'Multi-channel signal routing']
    },
    {
      id: 'pci-expansion-card',
      code: 'DX—05',
      category: 'drive',
      featured: false,
      name: 'PCI Gold-Finger Industrial Expansion Card',
      series: 'PCI EXPANSION CARD',
      modelCode: 'DX—05 / PCI GOLD FINGERS',
      image: 'assets/img/pci-expansion-card.webp',
      imageAlt: 'PCI gold-finger industrial expansion card: a green PCB with a metal bracket, PCI edge connector, controller chip, orderly arrays of logic and driver devices, a black box header and multiple pin headers.',
      summary: 'A green expansion card with a metal bracket and PCI gold fingers, carrying a controller, logic-driver arrays, a box header and multiple pin headers.',
      description: 'A green industrial expansion card with PCI gold fingers, a metal bracket, an on-board controller and multiple logic and driver devices. Expansion options include a black box header, a shrouded pin header and several rows of pin headers.',
      highlights: ['PCI gold fingers', 'Metal-bracket interface', 'Multiple board-level connections'],
      specs: [
        ['Host interface', 'PCI gold fingers (as labelled in the supplied material)'],
        ['Bracket interface', 'Front-panel connector on the metal bracket (pictured)'],
        ['On-board expansion', 'Black box header, shrouded pin header and multiple pin headers (pictured)'],
        ['Key devices', 'On-board controller and multiple logic and driver ICs (pictured)'],
        ['Board format', 'Green PCB expansion card'],
        ['Note', 'Confirm the exact function, channel count and bus specification in the official documentation']
      ],
      applications: ['Industrial PC functional expansion', 'Data acquisition and I/O expansion', 'Legacy industrial equipment maintenance']
    },
    {
      id: 'gsm-a6-stm32',
      code: 'EM—01',
      category: 'embedded',
      featured: true,
      name: 'GSM-A6 + STM32 IoT Communication Board',
      series: 'GSM-A6 / STM32',
      modelCode: 'EM—01 / GSM-A6 + STM32',
      image: 'assets/img/gsm-a6-stm32.webp',
      imageAlt: 'GSM-A6 + STM32 IoT communication board: a shaped green PCB with an A6 GSM/GPRS module at left, STM32 controller at centre and TG621S-BD module, RF connector and leads at right.',
      summary: 'An IoT communication board that combines an STM32 controller and a GSM-A6 cellular module on a shaped green PCB.',
      description: 'The GSM-A6 + STM32 IoT communication board combines an MCU and a GSM/GPRS cellular module on a shaped green board, with a TG621S-BD module, an RF coaxial connector and an antenna lead also visible.',
      highlights: ['GSM-A6 cellular module', 'STM32 controller', 'Shaped-board layout'],
      specs: [
        ['Controller', 'STM32 (as labelled in the supplied material; STM32 series marking on the board)'],
        ['Cellular', 'A6 GSM/GPRS module (board silkscreen)'],
        ['Additional module', 'TG621S-BD (board silkscreen)'],
        ['RF connection', 'On-board RF coaxial connector and antenna lead (pictured)'],
        ['Board format', 'Shaped green PCB communication board'],
        ['Power & wiring', 'On-board lead harness and connectors (pictured)'],
        ['Note', 'Supported bands, data rates and supply voltage should be confirmed in the official datasheet']
      ],
      applications: ['Cellular communication terminals', 'Remote data backhaul', 'IoT device development']
    },
    {
      id: 'sim900a-smc',
      code: 'EM—02',
      category: 'embedded',
      featured: true,
      name: 'SIM900A-SMC IoT Development Board',
      series: 'SIM900A-SMC',
      modelCode: 'EM—02 / SIM900A-SMC',
      image: 'assets/img/sim900a-smc.webp',
      imageAlt: 'SIM900A-SMC IoT development board photographed diagonally on white: the black PCB carries a SIM900A module, gold RF connector, metal card socket, coin-cell holder, multiple USB ports and dual-row expansion pads.',
      summary: 'A black SIM900A development board in a diagonal layout, integrating the cellular module, multiple USB ports and dual-row expansion pads.',
      description: 'The SIM900A-SMC IoT development board uses a black board in a diagonal layout around the SIMCom SIM900A module. It integrates an RF connector, metal card socket, coin-cell holder and dual-row expansion pads.',
      highlights: ['SIM900A module', 'Black diagonal layout', 'Dual-row expansion pads'],
      specs: [
        ['Cellular module', 'SIMCom SIM900A (board silkscreen)'],
        ['Board format', 'Black PCB development board, diagonal layout'],
        ['Expansion', 'Dual-row header footprints and multiple pin headers (pictured)'],
        ['On-board I/O', 'Multiple USB ports, metal card socket and coin-cell holder (pictured)'],
        ['RF connection', 'Gold RF coaxial connector (pictured)'],
        ['Other devices', 'Power inductors, crystal oscillator and multiple supporting ICs (pictured)'],
        ['Note', 'Confirm frequency bands, supply requirements and pin definitions in the official datasheet']
      ],
      applications: ['GSM / GPRS development', 'Remote monitoring terminals', 'IoT proof-of-concept work']
    },
    {
      id: 'gps-sd-module',
      code: 'EM—03',
      category: 'embedded',
      featured: false,
      name: 'GPS + SD Card Communication Module',
      series: 'GPS / SD COMMUNICATION',
      modelCode: 'EM—03 / GPS + SD',
      image: 'assets/img/gps-sd-module.webp',
      imageAlt: 'GPS + SD card communication module: a small green PCB with a large square metal shield at its centre, a metal card socket below, and white wire-to-board sockets, headers and side-facing connectors around it.',
      summary: 'A compact green communication module for positioning and data storage, with a metal shield, SD card slot and multiple wire-to-board sockets.',
      description: 'A compact green communication module labelled for GPS and an SD card slot. The board integrates a metal shield, memory card socket, multiple wire-to-board connectors and side-facing interfaces for positioning and data-logging terminal designs.',
      highlights: ['GPS positioning', 'SD card expansion', 'Metal EMI shield'],
      specs: [
        ['Function labels', 'GPS and SD card slot (as labelled in the supplied material)'],
        ['Core area', 'On-board metal shield (pictured)'],
        ['Storage expansion', 'SD card slot (as labelled in the supplied material)'],
        ['Connectors', 'Multiple white wire-to-board sockets, a 4-pin header and side-facing interfaces (pictured)'],
        ['Board format', 'Compact green PCB module with high-density placement'],
        ['Note', 'Positioning accuracy, supported card types and supply range are not stated in the supplied material']
      ],
      applications: ['Positioning terminals', 'Remote data terminals', 'Vehicle or asset tracking']
    },
    {
      id: 'winbond-toshiba-storage',
      code: 'EM—04',
      category: 'embedded',
      featured: false,
      name: 'Winbond / Toshiba Gold-Finger Memory Module',
      series: 'WINBOND / TOSHIBA',
      modelCode: 'EM—04 / WINBOND + TOSHIBA',
      image: 'assets/img/winbond-toshiba-storage.webp',
      imageAlt: 'Winbond / Toshiba gold-finger memory module: a green high-density PCB with Winbond and Toshiba memory chips, gold-finger edge connector, keying notch and surrounding passives.',
      summary: 'An embedded memory module with a gold-finger edge connector, carrying Winbond and Toshiba memory chips and supporting components.',
      description: 'A gold-finger module for embedded memory expansion, fitted with Winbond and Toshiba memory devices plus passive components and test points. It is suited to modular equipment designs such as industrial data logging.',
      highlights: ['Winbond + Toshiba chips', 'Gold-finger edge connector', 'High-density assembly'],
      specs: [
        ['Memory devices', 'Winbond and Toshiba chips (as labelled in the supplied material)'],
        ['Interface', 'Gold-finger edge connector (pictured)'],
        ['Board format', 'Green PCB with high-density placement'],
        ['Edge features', 'Keying notch and locating holes (pictured)'],
        ['Supporting parts', 'Passives, test points and small ICs (pictured)'],
        ['Note', 'Memory capacity, interface protocol and read/write speed are not stated in the supplied material']
      ],
      applications: ['Embedded memory expansion', 'Industrial data logging', 'Modular equipment']
    },
    {
      id: 'microstrip-antenna-array',
      code: 'EM—05',
      category: 'embedded',
      featured: false,
      name: 'Four-Element Microstrip Patch Antenna Array',
      series: 'MICROSTRIP ARRAY',
      modelCode: 'EM—05 / 4-ELEMENT ARRAY',
      image: 'assets/img/microstrip-antenna-array.webp',
      imageAlt: 'Four-element microstrip patch antenna array: four square copper patches on a dark dielectric board, linked by microstrip feed lines, with an arrow mark at the lower right.',
      summary: 'A microstrip antenna board with four square patches arranged as an array and microstrip feed lines visible on the board.',
      description: 'A four-element microstrip patch antenna array. Four square copper patches are distributed across a dark dielectric substrate and linked by microstrip feed lines on the board, making it a useful reference for RF and wireless-communication teaching and concept evaluation.',
      highlights: ['Four-element array', 'Microstrip feed structure', 'RF & antenna evaluation'],
      specs: [
        ['Board type', 'Four-element microstrip patch antenna array (as labelled in the supplied material)'],
        ['Radiating elements', 'Four square copper patches (pictured)'],
        ['Feed structure', 'Microstrip feed lines on the board surface (pictured)'],
        ['Substrate appearance', 'Dark dielectric substrate with exposed copper pattern'],
        ['Orientation mark', 'Arrow-shaped silkscreen at the lower right (pictured)'],
        ['Note', 'Operating band, gain and VSWR are not stated in the supplied material; no standalone model number is given']
      ],
      applications: ['RF front-end experiments', 'Wireless communication concept evaluation', 'Antenna and electromagnetics teaching']
    }
  ];

  const FILTER_NAMES = ['all', 'industrial', 'drive', 'embedded'];
  const state = {
    filter: 'all',
    query: '',
    rfq: null
  };

  const $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  const $$ = function (selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function normalize(value) {
    return String(value).toLocaleLowerCase('en-US').replace(/\s+/g, '');
  }

  function productWord(count) {
    return count === 1 ? 'product' : 'products';
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  PRODUCTS.forEach(function (product) {
    product.searchText = normalize([
      product.code,
      product.name,
      product.series,
      product.modelCode,
      CATEGORIES[product.category].name,
      product.summary,
      product.description,
      product.highlights.join(' '),
      product.applications.join(' '),
      product.specs.map(function (row) { return row.join(' '); }).join(' ')
    ].join(' '));
  });

  /* ── Shared DOM ───────────────────────────────────────────────────── */
  const mainContent = $('#main-content');
  const productDialog = $('#productDialog');
  const productDialogContent = $('#productDialogContent');
  const mobileMenu = $('#mobileMenu');
  const menuToggle = $('#menuToggle');
  const featuredGrid = $('#featuredGrid');
  const productGrid = $('#productGrid');
  const seriesGrid = $('#seriesGrid');
  const filterTabs = $('#filterTabs');
  const productSearch = $('#productSearch');
  const resultCount = $('#resultCount');
  const emptyState = $('#emptyState');
  const clearFilters = $('#clearFilters');
  const toast = $('#toast');
  let toastTimer = 0;

  function syncBodyLock() {
    document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]')));
  }

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function setupDialogFocusTrap(dialog) {
    if (!dialog) {
      return;
    }
    dialog.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab' || !dialog.hasAttribute('open')) {
        return;
      }
      const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter(function (element) {
          return !element.hasAttribute('hidden') && element.getClientRects().length > 0;
        });
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (active === dialog || !dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ── Ambient effects: progress line, reveals, counters, pointer light ── */
  function formatCounter(value, element) {
    const rounded = Math.round(value);
    return element.hasAttribute('data-comma') ? rounded.toLocaleString('en-US') : String(rounded);
  }

  function animateCounter(element) {
    if (element.dataset.counted === '1') {
      return;
    }
    element.dataset.counted = '1';
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target) || prefersReducedMotion()) {
      element.textContent = formatCounter(target, element);
      return;
    }
    const duration = Number(element.dataset.duration) || 1150;
    const started = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatCounter(target * eased, element);
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        element.textContent = formatCounter(target, element);
      }
    }
    window.requestAnimationFrame(frame);
  }

  function initCounters() {
    const counters = $$('[data-count]');
    if (!counters.length) {
      return;
    }
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.55 });
    counters.forEach(function (counter) { observer.observe(counter); });
  }

  function initPointerEffects() {
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) {
      return;
    }
    $$('[data-pointer-zone]').forEach(function (zone) {
      const tilt = zone.querySelector('[data-tilt]');
      let px = 50;
      let py = 50;
      zone.addEventListener('pointermove', function (event) {
        const rect = zone.getBoundingClientRect();
        const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        px = nx * 100;
        py = ny * 100;
        zone.style.setProperty('--mx', px.toFixed(1) + '%');
        zone.style.setProperty('--my', py.toFixed(1) + '%');
        zone.style.setProperty('--shift-x', ((nx - 0.5) * 10).toFixed(1) + 'px');
        zone.style.setProperty('--shift-y', ((ny - 0.5) * 8).toFixed(1) + 'px');
        if (tilt) {
          tilt.style.setProperty('--rx', ((0.5 - ny) * 4).toFixed(2) + 'deg');
          tilt.style.setProperty('--ry', ((nx - 0.5) * 5).toFixed(2) + 'deg');
          tilt.style.setProperty('--gx', px.toFixed(1) + '%');
          tilt.style.setProperty('--gy', py.toFixed(1) + '%');
        }
      });
      zone.addEventListener('pointerleave', function () {
        zone.style.setProperty('--mx', '50%');
        zone.style.setProperty('--my', '50%');
        zone.style.setProperty('--shift-x', '0px');
        zone.style.setProperty('--shift-y', '0px');
        if (tilt) {
          tilt.style.setProperty('--rx', '0deg');
          tilt.style.setProperty('--ry', '0deg');
          tilt.style.setProperty('--gx', '50%');
          tilt.style.setProperty('--gy', '50%');
        }
      });
    });
  }

  function initAmbientEffects() {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('span');
    progress.appendChild(bar);
    document.body.prepend(progress);

    const header = $('#siteHeader');
    let ticking = false;
    function updateScrollUi() {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio + ')';
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
      }
    }
    function requestScrollUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUi);
      }
    }
    updateScrollUi();
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate);

    const reveals = $$('[data-reveal]');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach(function (element) { element.classList.add('is-visible'); });
    } else {
      const observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(function (element) { observer.observe(element); });
    }

    initCounters();
    initPointerEffects();
  }

  /* ── Product cards, filters and search ───────────────────────────── */
  function animateCards(grid) {
    $$('.product-card', grid).forEach(function (card, index) {
      card.style.setProperty('--i', String(Math.min(index, 11)));
    });
  }

  function productCardHTML(product) {
    return [
      '<article class="product-card" data-product-card="' + product.id + '">',
      '  <div class="product-media">',
      '    <div class="product-media-top">',
      '      <span class="product-code">' + escapeHTML(product.code) + '</span>',
      '      <span class="product-cat">' + escapeHTML(CATEGORIES[product.category].name) + '</span>',
      '    </div>',
      '    <img src="' + product.image + '" width="1000" height="700" decoding="async" alt="' + escapeHTML(product.imageAlt) + '">',
      '  </div>',
      '  <div class="product-body">',
      '    <p class="product-series">' + escapeHTML(product.series) + '</p>',
      '    <h3 class="product-title">' + escapeHTML(product.name) + '</h3>',
      '    <p class="product-summary">' + escapeHTML(product.summary) + '</p>',
      '    <ul class="product-highlights" aria-label="Product highlights">' + product.highlights.map(function (item) {
        return '<li>' + escapeHTML(item) + '</li>';
      }).join('') + '</ul>',
      '    <div class="product-footer">',
      '      <span class="product-model">' + escapeHTML(product.modelCode) + '</span>',
      '      <button class="product-open" type="button" data-open-product="' + product.id + '">View specs<span class="sr-only">: ' + escapeHTML(product.name) + '</span> <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></button>',
      '    </div>',
      '  </div>',
      '</article>'
    ].join('\n');
  }

  function renderFeatured() {
    if (!featuredGrid) {
      return;
    }
    featuredGrid.innerHTML = PRODUCTS.filter(function (product) {
      return product.featured;
    }).map(productCardHTML).join('\n');
    animateCards(featuredGrid);
  }

  function renderSeriesGrid() {
    if (!seriesGrid) {
      return;
    }
    const category = seriesGrid.dataset.category;
    const members = PRODUCTS.filter(function (product) {
      return product.category === category;
    });
    seriesGrid.innerHTML = members.map(productCardHTML).join('\n');
    animateCards(seriesGrid);
  }

  function syncFilterButtons() {
    if (!filterTabs) {
      return;
    }
    $$('.filter-tab', filterTabs).forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter));
    });
  }

  function applyFilters() {
    if (!productGrid) {
      return;
    }
    const tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    const visible = PRODUCTS.filter(function (product) {
      const categoryMatches = state.filter === 'all' || product.category === state.filter;
      const queryMatches = tokens.every(function (token) {
        return product.searchText.indexOf(token) !== -1;
      });
      return categoryMatches && queryMatches;
    });

    productGrid.innerHTML = visible.map(productCardHTML).join('\n');
    animateCards(productGrid);
    syncFilterButtons();
    if (emptyState) {
      emptyState.hidden = visible.length !== 0;
    }
    productGrid.hidden = visible.length === 0;

    if (resultCount) {
      const word = productWord(visible.length);
      if (tokens.length && state.filter !== 'all') {
        resultCount.textContent = CATEGORIES[state.filter].name + ' · ' + visible.length + ' ' + word + ' found';
      } else if (tokens.length) {
        resultCount.textContent = visible.length + ' ' + word + ' found';
      } else if (state.filter !== 'all') {
        resultCount.textContent = CATEGORIES[state.filter].name + ' · ' + visible.length + ' ' + word;
      } else {
        resultCount.textContent = 'All ' + visible.length + ' ' + word;
      }
    }
  }

  function initProductFilters() {
    if (!productGrid || !filterTabs) {
      return;
    }
    const requested = new URLSearchParams(location.search).get('category');
    state.filter = requested && FILTER_NAMES.indexOf(requested) !== -1 ? requested : 'all';
    state.query = '';
    if (productSearch) {
      productSearch.value = '';
      productSearch.addEventListener('input', function () {
        state.query = productSearch.value;
        applyFilters();
      });
    }
    filterTabs.addEventListener('click', function (event) {
      const button = event.target.closest('[data-filter]');
      if (!button) {
        return;
      }
      state.filter = FILTER_NAMES.indexOf(button.dataset.filter) !== -1 ? button.dataset.filter : 'all';
      history.replaceState(null, '', state.filter === 'all' ? 'products.html' : 'products.html?category=' + encodeURIComponent(state.filter));
      applyFilters();
    });
    if (clearFilters) {
      clearFilters.addEventListener('click', function () {
        state.filter = 'all';
        state.query = '';
        if (productSearch) {
          productSearch.value = '';
        }
        history.replaceState(null, '', 'products.html');
        applyFilters();
        const allButton = $('[data-filter="all"]', filterTabs);
        if (allButton) {
          allButton.focus();
        }
      });
    }
    applyFilters();
  }

  /* ── Specification dialog ─────────────────────────────────────────── */
  function openProductDialog(productId) {
    if (!productDialog || !productDialogContent) {
      return;
    }
    const product = PRODUCTS.find(function (item) { return item.id === productId; });
    if (!product) {
      return;
    }
    const fullImage = product.imageFull || product.image;
    const fullWidth = product.imageFullWidth || 1000;
    const fullHeight = product.imageFullHeight || 700;

    productDialogContent.innerHTML = [
      '<div class="dialog-shell">',
      '  <figure class="dialog-media">',
      '    <div class="dialog-media-frame"><img src="' + fullImage + '" width="' + fullWidth + '" height="' + fullHeight + '" alt="' + escapeHTML(product.imageAlt) + '"></div>',
      '    <figcaption>' + escapeHTML(product.dialogCaption || 'Product photo · prepared from the supplied image') + '</figcaption>',
      '  </figure>',
      '  <div class="dialog-content">',
      '    <div class="dialog-toolbar">',
      '      <span class="dialog-toolbar-label">SPEC SHEET / PRODUCT DETAILS</span>',
      '      <button class="dialog-close" type="button" data-close-dialog aria-label="Close specifications for ' + escapeHTML(product.name) + '"><svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button>',
      '    </div>',
      '    <p class="dialog-meta"><span>' + escapeHTML(product.code) + '</span><span>' + escapeHTML(CATEGORIES[product.category].name) + '</span></p>',
      '    <h2 id="productDialogTitle">' + escapeHTML(product.name) + '</h2>',
      '    <p class="dialog-lead">' + escapeHTML(product.description) + '</p>',
      '    <ul class="dialog-points" aria-label="Key highlights">' + product.highlights.map(function (item) {
        return '<li>' + escapeHTML(item) + '</li>';
      }).join('') + '</ul>',
      '    <div class="dialog-section-title"><h3>Key specifications</h3><span>Compiled from verifiable material details</span></div>',
      '    <table class="spec-table">',
      '      <caption class="sr-only">Key specifications for ' + escapeHTML(product.name) + '</caption>',
      '      <tbody>',
      product.specs.map(function (row) {
        return '<tr><th scope="row">' + escapeHTML(row[0]) + '</th><td>' + escapeHTML(row[1]) + '</td></tr>';
      }).join('\n'),
      '      </tbody>',
      '    </table>',
      '    <div class="dialog-apps"><h3>Application fit</h3><p>' + escapeHTML(product.applications.join(' · ')) + '</p></div>',
      '    <div class="dialog-note"><svg class="icon" aria-hidden="true"><use href="#i-info"></use></svg><p>Processor models, electrical ratings and performance figures not listed here should be confirmed in the official selection datasheet.</p></div>',
      '    <div class="dialog-actions">',
      '      <a class="btn btn--primary" href="contact.html?product=' + encodeURIComponent(product.id) + '">Ask about this model <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></a>',
      '      <button class="btn btn--secondary" type="button" data-close-dialog>Back to the boards</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');

    productDialog.scrollTop = 0;
    if (typeof productDialog.showModal === 'function') {
      productDialog.showModal();
    } else {
      productDialog.setAttribute('open', '');
    }
    productDialog.scrollTop = 0;
    const dialogClose = $('.dialog-close', productDialog);
    if (dialogClose) {
      dialogClose.focus({ preventScroll: true });
    }
    syncBodyLock();
  }

  function closeProductDialog() {
    if (productDialog && productDialog.hasAttribute('open')) {
      if (typeof productDialog.close === 'function') {
        productDialog.close();
      } else {
        productDialog.removeAttribute('open');
        syncBodyLock();
      }
    }
  }

  function closeMobileMenu() {
    if (mobileMenu && mobileMenu.hasAttribute('open') && typeof mobileMenu.close === 'function') {
      mobileMenu.close();
    }
  }

  function initDialogsAndMenus() {
    document.addEventListener('click', function (event) {
      const opener = event.target.closest('[data-open-product]');
      if (opener) {
        event.preventDefault();
        openProductDialog(opener.dataset.openProduct);
        return;
      }
      if (event.target.closest('[data-close-dialog]')) {
        closeProductDialog();
      }
    });

    if (productDialog) {
      productDialog.addEventListener('click', function (event) {
        if (event.target === productDialog) {
          closeProductDialog();
        }
      });
      productDialog.addEventListener('close', syncBodyLock);
      productDialog.addEventListener('cancel', function () {
        window.setTimeout(syncBodyLock, 0);
      });
      setupDialogFocusTrap(productDialog);
    }

    if (mobileMenu && menuToggle) {
      menuToggle.addEventListener('click', function () {
        if (typeof mobileMenu.showModal === 'function') {
          mobileMenu.showModal();
        } else {
          mobileMenu.setAttribute('open', '');
        }
        menuToggle.setAttribute('aria-expanded', 'true');
        syncBodyLock();
        const closeButton = $('[data-close-menu]', mobileMenu);
        if (closeButton) {
          closeButton.focus();
        }
      });
      mobileMenu.addEventListener('click', function (event) {
        if (event.target === mobileMenu || event.target.closest('[data-close-menu]') || event.target.closest('a')) {
          closeMobileMenu();
        }
      });
      mobileMenu.addEventListener('close', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        syncBodyLock();
      });
      mobileMenu.addEventListener('cancel', function () {
        window.setTimeout(function () {
          menuToggle.setAttribute('aria-expanded', 'false');
          syncBodyLock();
        }, 0);
      });
      const desktopQuery = window.matchMedia('(min-width: 1081px)');
      const handleDesktopChange = function (event) {
        if (event.matches) {
          closeMobileMenu();
        }
      };
      if (typeof desktopQuery.addEventListener === 'function') {
        desktopQuery.addEventListener('change', handleDesktopChange);
      } else if (typeof desktopQuery.addListener === 'function') {
        desktopQuery.addListener(handleDesktopChange);
      }
      setupDialogFocusTrap(mobileMenu);
    }

    const skipLink = $('.skip-link');
    if (skipLink && mainContent) {
      skipLink.addEventListener('click', function (event) {
        event.preventDefault();
        mainContent.focus({ preventScroll: true });
        mainContent.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      });
    }
  }

  /* ── Inquiry form: QQ inbox email + sxd25 class inquiry system ───────── */
  function initInquiryForm() {
    const rfqForm = $('#inquiry-form');
    if (!rfqForm) {
      return;
    }

    // The updated sxd25 guide keys the class system by the student's name only.
    // FormSubmit still requires a one-time inbox activation.
    const SOURCE = '肖淇';
    const MY_EMAIL = '891406263@qq.com';
    const ENDPOINT = 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry';
    const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/' + encodeURIComponent(MY_EMAIL);
    const SUCCESS_TEXT = 'Thank you — your inquiry has been received.';
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const inquiryGuide = $('#inquiryGuide');
    const inquirySuccess = $('#inquirySuccess');
    const sendAnother = $('#sendAnother');
    const statusEl = $('#inq-status');
    const submitButton = $('button[type="submit"]', rfqForm);
    const submitLabel = $('.submit-label', submitButton);
    const submitLabelDefault = submitLabel ? submitLabel.textContent : 'Send inquiry';
    const errorSummary = $('#formErrorSummary');
    const errorSummaryList = $('#errorSummaryList');
    const fieldName = $('#rfqName');
    const fieldEmail = $('#rfqEmail');
    const fieldCompany = $('#rfqCompany');
    const fieldType = $('#rfqType');
    const fieldProduct = $('#rfqProduct');
    const fieldQuantity = $('#rfqQuantity');
    const fieldMessage = $('#rfqMessage');
    const fieldConsent = $('#rfqConsent');
    const fieldHoney = $('[name="_honey"]', rfqForm);
    const messageCount = $('#messageCount');
    let submitting = false;

    const validationConfigs = [
      {
        el: fieldName,
        errorEl: $('#rfqName-error'),
        label: 'Name',
        validate: function (value) {
          const trimmed = value.trim();
          if (trimmed.length < 2) return 'Enter your name (at least 2 characters).';
          if (trimmed.length > 40) return 'Please keep your name within 40 characters.';
          return '';
        }
      },
      {
        el: fieldEmail,
        errorEl: $('#rfqEmail-error'),
        label: 'Email',
        validate: function (value) {
          const trimmed = value.trim();
          if (!trimmed) return 'Enter your email address.';
          if (!EMAIL_PATTERN.test(trimmed) || trimmed.length > 120) return 'Enter a valid email address, for example name@company.com.';
          return '';
        }
      },
      {
        el: fieldType,
        errorEl: $('#rfqType-error'),
        label: 'Enquiry type',
        validate: function (value) {
          return value ? '' : 'Choose an enquiry type.';
        }
      },
      {
        el: fieldMessage,
        errorEl: $('#rfqMessage-error'),
        label: 'Requirements',
        validate: function (value) {
          const trimmed = value.trim();
          if (trimmed.length < 10) return 'Describe your requirements in at least 10 characters.';
          if (trimmed.length > 2000) return 'Please keep the requirements within 2,000 characters.';
          return '';
        }
      },
      {
        el: fieldConsent,
        errorEl: $('#rfqConsent-error'),
        label: 'Sending confirmation',
        validate: function (value, el) {
          return el.checked ? '' : 'Please confirm that your details may be sent to RIVET’s QQ inbox and recorded in the class inquiry system.';
        }
      }
    ];

    function getFieldValue(config) {
      return config.el.type === 'checkbox' ? (config.el.checked ? 'true' : '') : config.el.value;
    }

    function validateConfig(config) {
      return config.validate(getFieldValue(config), config.el);
    }

    function setFieldError(config, message) {
      config.errorEl.textContent = message;
      config.errorEl.hidden = !message;
      config.el.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function updateMessageCount() {
      messageCount.textContent = fieldMessage.value.length + ' / 2000';
    }

    function showErrorSummary(errors) {
      errorSummaryList.innerHTML = errors.map(function (entry) {
        return '<li><a href="#' + entry.config.el.id + '">' + escapeHTML(entry.config.label + ': ' + entry.message) + '</a></li>';
      }).join('');
      errorSummary.hidden = false;
      errorSummary.focus({ preventScroll: true });
      errorSummary.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }

    function hideErrorSummary() {
      errorSummary.hidden = true;
      errorSummaryList.innerHTML = '';
    }

    function setStatus(message, state) {
      statusEl.textContent = message;
      if (state) {
        statusEl.dataset.state = state;
      } else {
        delete statusEl.dataset.state;
      }
    }

    function setSubmitting(isSubmitting) {
      submitting = isSubmitting;
      submitButton.disabled = isSubmitting;
      rfqForm.setAttribute('aria-busy', isSubmitting ? 'true' : 'false');
      if (submitLabel) {
        submitLabel.textContent = isSubmitting ? 'Sending…' : submitLabelDefault;
      }
    }

    function collectFormData() {
      return {
        name: fieldName.value.trim(),
        email: fieldEmail.value.trim(),
        company: fieldCompany.value.trim(),
        type: fieldType.value,
        productId: fieldProduct.value,
        quantity: fieldQuantity.value,
        message: fieldMessage.value.trim()
      };
    }

    function buildEmailMessage(data) {
      const product = PRODUCTS.find(function (item) { return item.id === data.productId; });
      return [
        'Product of interest: ' + (product ? product.name + ' (' + product.code + ')' : 'Not sure yet — help me choose'),
        'Enquiry type: ' + data.type,
        'Estimated quantity: ' + (data.quantity || 'Not decided yet'),
        '',
        'Requirements:',
        data.message
      ].join('\n');
    }

    function fetchWithTimeout(url, options, timeoutMs) {
      const controller = new AbortController();
      const timer = window.setTimeout(function () { controller.abort(); }, timeoutMs);
      return fetch(url, Object.assign({}, options, { signal: controller.signal }))
        .finally(function () { window.clearTimeout(timer); });
    }

    function parseJsonSafely(response) {
      return response.text().then(function (text) {
        if (!text) {
          return null;
        }
        try {
          return JSON.parse(text);
        } catch (error) {
          return null;
        }
      });
    }

    function isSuccessFlag(value) {
      return value === true || value === 'true';
    }

    function sendInquiry(data) {
      const message = buildEmailMessage(data);
      const common = {
        name: data.name,
        email: data.email,
        company: data.company,
        message: message
      };

      // ① One email to the RIVET QQ inbox through FormSubmit's AJAX endpoint.
      const emailRequest = fetchWithTimeout(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({}, common, {
          _subject: '网站询盘 · ' + data.name,
          _honey: fieldHoney ? fieldHoney.value : ''
        }))
      }, 25000).then(function (response) {
        return parseJsonSafely(response).then(function (json) {
          return { ok: response.ok, status: response.status, data: json };
        });
      }).catch(function () {
        return { ok: false, status: 0, data: null };
      });

      // ② One record in the unified class inquiry system, keyed by SOURCE = the student's name.
      const systemRequest = fetchWithTimeout(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: SOURCE,
          name: common.name,
          email: common.email,
          company: common.company,
          message: common.message,
          site_url: location.origin,
          page: location.pathname,
          _honey: fieldHoney ? fieldHoney.value : ''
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

    fieldProduct.innerHTML = '<option value="">Not sure yet — help me choose</option>' + PRODUCTS.map(function (product) {
      return '<option value="' + product.id + '">' + escapeHTML(product.name) + ' (' + escapeHTML(product.code) + ')</option>';
    }).join('');
    const requestedProduct = new URLSearchParams(location.search).get('product');
    if (requestedProduct && PRODUCTS.some(function (product) { return product.id === requestedProduct; })) {
      fieldProduct.value = requestedProduct;
    }

    rfqForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (submitting) {
        return;
      }
      const errors = [];
      validationConfigs.forEach(function (config) {
        const message = validateConfig(config);
        setFieldError(config, message);
        if (message) {
          errors.push({ config: config, message: message });
        }
      });
      if (errors.length) {
        showErrorSummary(errors);
        return;
      }
      hideErrorSummary();

      // Bots that fill the hidden field are quietly ignored.
      if (fieldHoney && fieldHoney.value.trim()) {
        rfqForm.reset();
        updateMessageCount();
        return;
      }

      const data = collectFormData();
      if (inquirySuccess) {
        inquirySuccess.hidden = true;
      }
      if (inquiryGuide) {
        inquiryGuide.hidden = false;
      }
      setStatus('Sending...', 'sending');
      setSubmitting(true);

      const [emailResult, systemResult] = await sendInquiry(data);
      setSubmitting(false);

      if (systemResult.ok && systemResult.data && isSuccessFlag(systemResult.data.success)) {
        setStatus(SUCCESS_TEXT, 'success');
        rfqForm.reset();
        updateMessageCount();
        if (inquiryGuide) {
          inquiryGuide.hidden = true;
        }
        if (inquirySuccess) {
          inquirySuccess.hidden = false;
          inquirySuccess.focus({ preventScroll: false });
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
    });

    validationConfigs.forEach(function (config) {
      config.el.addEventListener('blur', function () {
        if (config.el.type !== 'checkbox') {
          setFieldError(config, validateConfig(config));
        }
      });
      config.el.addEventListener('input', function () {
        if (config.el.getAttribute('aria-invalid') === 'true') {
          setFieldError(config, validateConfig(config));
        }
      });
      config.el.addEventListener('change', function () {
        if (config.el.type === 'checkbox' || config.el.getAttribute('aria-invalid') === 'true') {
          setFieldError(config, validateConfig(config));
        }
      });
    });
    fieldMessage.addEventListener('input', updateMessageCount);
    errorSummaryList.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) {
        return;
      }
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        event.preventDefault();
        target.focus({ preventScroll: false });
      }
    });
    rfqForm.addEventListener('input', function () {
      if (statusEl.dataset.state === 'success') {
        setStatus('', '');
        if (inquirySuccess) {
          inquirySuccess.hidden = true;
        }
        if (inquiryGuide) {
          inquiryGuide.hidden = false;
        }
      }
    });
    if (sendAnother) {
      sendAnother.addEventListener('click', function () {
        setStatus('', '');
        if (inquirySuccess) {
          inquirySuccess.hidden = true;
        }
        if (inquiryGuide) {
          inquiryGuide.hidden = false;
        }
        fieldName.focus({ preventScroll: true });
      });
    }
    updateMessageCount();
  }

  /* ── Init ─────────────────────────────────────────────────────────── */
  function init() {
    initAmbientEffects();
    initDialogsAndMenus();
    renderFeatured();
    renderSeriesGrid();
    initProductFilters();
    initInquiryForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
