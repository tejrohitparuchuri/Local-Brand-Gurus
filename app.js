/* ==========================================================================
   Local Brand Gurus (LBG) — Pure Vanilla JS Role-Based Three-Portal App
   Credentials:
     user@guru.com   → Client Portal (Rohan Sharma / Set Gym)
     team@guru.com   → Team Portal (Arjun Kulkarni)
     admin@guru.com  → Admin & Operations Portal (Neeraj)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'lbg_portal_data_v3';
  const AUTH_KEY = 'lbg_auth_session_v2';

  const PRESET_EMPLOYEES = [
    ...Array.from({ length: 5 }, (_, i) => {
      const n = i + 1;
      return { id: `tm-${n}`, name: `e${n}`, email: `e${n}@lbg.com`, phone: `+91 90000 ${String(10000 + n)}`, role: 'On-Set Camera / DOP', initials: `E${n}`, status: 'On Set', tasksOpen: 0, utilization: 0, type: 'Employee', workMode: 'On Set' };
    }),
    ...Array.from({ length: 5 }, (_, i) => {
      const n = i + 6;
      return { id: `tm-${n}`, name: `e${n}`, email: `e${n}@lbg.com`, phone: `+91 90000 ${String(10000 + n)}`, role: 'Editor', initials: `E${n}`, status: 'Available', tasksOpen: 0, utilization: 0, type: 'Employee', workMode: 'Office' };
    }),
    ...Array.from({ length: 5 }, (_, i) => {
      const n = i + 11;
      return { id: `tm-${n}`, name: `e${n}`, email: `e${n}@lbg.com`, phone: `+91 90000 ${String(10000 + n)}`, role: 'Script Writer / Scheduler', initials: `E${n}`, status: 'Available', tasksOpen: 0, utilization: 0, type: 'Employee', workMode: 'Hybrid' };
    }),
  ];

  const PRESET_CLIENTS = Array.from({ length: 7 }, (_, i) => {
    const n = i + 1;
    return { id: `c-${n}`, name: `c${n}`, contact: `c${n}`, email: `c${n}@lbg.com`, phone: `+91 91000 ${String(20000 + n)}`, city: 'Hyderabad', plan: 'Standard', mrr: 0, status: 'Active' };
  });

  const ACCOUNTS = {
    'admin@lbg.com': { portal: 'admin', roleLabel: 'Admin & Operations', name: 'Neeraj', initials: 'N', phone: '+91 98490 00001', password: '123456' },
  };
  PRESET_EMPLOYEES.forEach((emp) => {
    ACCOUNTS[emp.email] = { portal: 'team', roleLabel: 'Team Portal', name: emp.name, initials: emp.initials, phone: emp.phone, workMode: emp.workMode, password: '123456' };
  });
  PRESET_CLIENTS.forEach((cl) => {
    ACCOUNTS[cl.email] = { portal: 'client', roleLabel: 'Client Portal', name: cl.name, company: cl.name, initials: `C${cl.name.slice(1)}`, phone: cl.phone, password: '123456' };
  });

  /* ---------- Crisp Inline SVG Icons ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    checkSquare: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 9h8M8 13h6"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-3"/>',
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    trendUp: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h4"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  };

  const ico = (name, cls = '') =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const REVENUE_SERIES = {
    'This Month': [
      { label: 'Week 1', value: 1.5 },
      { label: 'Week 2', value: 2.7 },
      { label: 'Week 3', value: 3.9 },
      { label: 'Week 4', value: 4.8 },
    ],
    'Last Quarter': [
      { label: 'Oct', value: 3.2 },
      { label: 'Nov', value: 4.1 },
      { label: 'Dec', value: 4.8 },
    ],
    'This Year': [
      { label: 'Q1', value: 8.4 },
      { label: 'Q2', value: 10.2 },
      { label: 'Q3', value: 12.6 },
      { label: 'Q4', value: 14.8 },
    ],
  };

  const EDIT_TYPES = ['Reel Cut', 'Color Grade', 'Captions & Hook', 'Audio Mix', 'Thumbnail'];

  /* Comprehensive Brand-Wise & Cost-Wise Real-World Camera Catalog (Videography & Photography) */
  const FULL_CAMERA_CATALOG = [
    // ARRI (Cinema Flagships)
    { id: 'arri-mini', brand: 'ARRI', name: 'ARRI Alexa Mini', type: 'Videography', price: 3200000, useFor: 'Commercials, feature films & music videos.', svg: 'cameras/arri-alexa-mini-lf.svg' },
    { id: 'arri-mini-lf', brand: 'ARRI', name: 'ARRI Alexa Mini LF', type: 'Videography', price: 5400000, useFor: 'Flagship brand ads, theatrical cinema & luxury campaigns.', svg: 'cameras/arri-alexa-mini-lf.svg' },
    { id: 'arri-35', brand: 'ARRI', name: 'ARRI Alexa 35', type: 'Videography', price: 7200000, useFor: 'Ultra-high dynamic range cinema & global TV commercials.', svg: 'cameras/arri-alexa-mini-lf.svg' },
    { id: 'arri-65', brand: 'ARRI', name: 'ARRI Alexa 65', type: 'Videography', price: 11000000, useFor: 'Rental-only large-format blockbuster & mega campaigns.', svg: 'cameras/arri-alexa-mini-lf.svg' },

    // RED Digital Cinema
    { id: 'red-komodo', brand: 'RED', name: 'RED Komodo 6K', type: 'Videography', price: 550000, useFor: 'Action, car shoots, gimbals & compact cinema.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'red-komodo-x', brand: 'RED', name: 'RED Komodo-X 6K', type: 'Videography', price: 920000, useFor: 'High-speed commercials, sports & drone rigs.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'red-vraptor', brand: 'RED', name: 'RED V-Raptor 8K VV', type: 'Videography', price: 2250000, useFor: '8K hero product shots, slow-motion & fashion films.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'red-vraptor-xl', brand: 'RED', name: 'RED V-Raptor XL 8K', type: 'Videography', price: 3600000, useFor: 'Studio cinema sets, VFX plates & luxury ads.', svg: 'cameras/red-v-raptor-8k.svg' },

    // Sony (Video + Photo)
    { id: 'sony-zve10', brand: 'Sony', name: 'Sony ZV-E10 II', type: 'Videography', price: 82000, useFor: 'YouTube vlogs, creator reels & talking-head videos.', svg: 'cameras/sony-fx3.svg' },
    { id: 'sony-a6700', brand: 'Sony', name: 'Sony Alpha a6700', type: 'Photography', price: 135000, useFor: 'Travel stills, hybrid social content & product photos.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'sony-fx30', brand: 'Sony', name: 'Sony FX30', type: 'Videography', price: 165000, useFor: 'Super35 reels, podcasts & indie brand films.', svg: 'cameras/sony-fx3.svg' },
    { id: 'sony-a7iv', brand: 'Sony', name: 'Sony A7 IV', type: 'Photography', price: 225000, useFor: 'Events, weddings, lifestyle stills & hybrid video.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'sony-a7siii', brand: 'Sony', name: 'Sony A7S III', type: 'Videography', price: 325000, useFor: 'Low-light events, night shoots & fast 4K120 reels.', svg: 'cameras/sony-fx3.svg' },
    { id: 'sony-fx3', brand: 'Sony', name: 'Sony FX3', type: 'Videography', price: 355000, useFor: 'Instagram reels, music videos, gimbal & run-and-gun.', svg: 'cameras/sony-fx3.svg' },
    { id: 'sony-a7rv', brand: 'Sony', name: 'Sony A7R V', type: 'Photography', price: 365000, useFor: 'Ultra-sharp commercial stills, billboards & studio portraits.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'sony-fx6', brand: 'Sony', name: 'Sony FX6', type: 'Videography', price: 540000, useFor: 'Commercials, documentaries & corporate brand films.', svg: 'cameras/sony-fx6.svg' },
    { id: 'sony-a1', brand: 'Sony', name: 'Sony Alpha 1 II', type: 'Photography', price: 615000, useFor: 'High-speed sports, luxury editorials & 8K hybrid.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'sony-fx9', brand: 'Sony', name: 'Sony FX9', type: 'Videography', price: 980000, useFor: 'Broadcast docs, multi-cam shows & commercial series.', svg: 'cameras/sony-fx6.svg' },
    { id: 'sony-burano', brand: 'Sony', name: 'Sony Burano 8K', type: 'Videography', price: 2400000, useFor: 'Solo-op large-format cinema & high-end ad films.', svg: 'cameras/sony-fx6.svg' },
    { id: 'sony-venice2', brand: 'Sony', name: 'Sony Venice 2 8K', type: 'Videography', price: 5200000, useFor: 'Feature films, theatrical commercials & anamorphic cinema.', svg: 'cameras/arri-alexa-mini-lf.svg' },

    // Canon (Video + Photo)
    { id: 'canon-r10', brand: 'Canon', name: 'Canon EOS R10', type: 'Photography', price: 78000, useFor: 'Beginner social stills, food & product content.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'canon-r7', brand: 'Canon', name: 'Canon EOS R7', type: 'Photography', price: 132000, useFor: 'Wildlife, sports & crisp action photography.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'canon-r6ii', brand: 'Canon', name: 'Canon EOS R6 Mark II', type: 'Photography', price: 215000, useFor: 'Weddings, events & fast candid portraits.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'canon-c70', brand: 'Canon', name: 'Canon EOS C70', type: 'Videography', price: 420000, useFor: 'Docs, branded interviews & corporate films.', svg: 'cameras/sony-fx3.svg' },
    { id: 'canon-r5ii', brand: 'Canon', name: 'Canon EOS R5 Mark II', type: 'Photography', price: 395000, useFor: 'Fashion, portraits, studio stills & 8K video.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'canon-c80', brand: 'Canon', name: 'Canon EOS C80', type: 'Videography', price: 520000, useFor: 'Full-frame commercial shoots, live streams & cinema.', svg: 'cameras/sony-fx6.svg' },
    { id: 'canon-r1', brand: 'Canon', name: 'Canon EOS R1', type: 'Photography', price: 610000, useFor: 'Pro sports, journalism & flagship campaign stills.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'canon-c400', brand: 'Canon', name: 'Canon EOS C400', type: 'Videography', price: 760000, useFor: 'Cinema commercials, multi-cam & broadcast studio.', svg: 'cameras/sony-fx6.svg' },
    { id: 'canon-c500ii', brand: 'Canon', name: 'Canon EOS C500 Mark II', type: 'Videography', price: 1050000, useFor: 'Large-format cinema commercials & narrative films.', svg: 'cameras/arri-alexa-mini-lf.svg' },

    // Nikon
    { id: 'nikon-zfc', brand: 'Nikon', name: 'Nikon Z fc', type: 'Photography', price: 88000, useFor: 'Retro lifestyle shoots, cafes & fashion stills.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'nikon-z6iii', brand: 'Nikon', name: 'Nikon Z6 III', type: 'Photography', price: 220000, useFor: 'Hybrid events, weddings & crisp 6K RAW video.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'nikon-z8', brand: 'Nikon', name: 'Nikon Z8', type: 'Photography', price: 345000, useFor: 'High-res fashion, product & 8K commercial hybrid.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'nikon-z9', brand: 'Nikon', name: 'Nikon Z9', type: 'Photography', price: 475000, useFor: 'Sports, luxury studio campaigns & cinema hybrids.', svg: 'cameras/canon-eos-r5.svg' },

    // Panasonic Lumix
    { id: 'pan-s5ii', brand: 'Panasonic', name: 'Lumix S5 II', type: 'Videography', price: 175000, useFor: 'Open-gate reels, podcasts & YouTube production.', svg: 'cameras/sony-fx3.svg' },
    { id: 'pan-s5iix', brand: 'Panasonic', name: 'Lumix S5 IIX', type: 'Videography', price: 198000, useFor: 'ProRes SSD shooting, commercials & brand videos.', svg: 'cameras/sony-fx3.svg' },
    { id: 'pan-gh7', brand: 'Panasonic', name: 'Lumix GH7', type: 'Videography', price: 205000, useFor: 'ProRes RAW, 32-bit float audio & creator shoots.', svg: 'cameras/sony-fx3.svg' },
    { id: 'pan-bgh1', brand: 'Panasonic', name: 'Lumix BS1H', type: 'Videography', price: 310000, useFor: 'Box cinema rigs, live broadcasts & studio setups.', svg: 'cameras/red-v-raptor-8k.svg' },

    // Blackmagic Design
    { id: 'bm-p4k', brand: 'Blackmagic', name: 'Pocket Cinema 4K', type: 'Videography', price: 118000, useFor: 'Indie short films, YouTube & budget studio sets.', svg: 'cameras/sony-fx3.svg' },
    { id: 'bm-p6kpro', brand: 'Blackmagic', name: 'Pocket Cinema 6K Pro', type: 'Videography', price: 225000, useFor: 'Commercial shoots, built-in NDs & BRAW grading.', svg: 'cameras/sony-fx3.svg' },
    { id: 'bm-pyxis', brand: 'Blackmagic', name: 'PYXIS 6K', type: 'Videography', price: 295000, useFor: 'Modular box cinema rig & gimbal commercials.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'bm-ursa12k', brand: 'Blackmagic', name: 'URSA Cine 12K LF', type: 'Videography', price: 1450000, useFor: '12K large-format hero ads, VFX & studio cinema.', svg: 'cameras/arri-alexa-mini-lf.svg' },

    // Fujifilm
    { id: 'fuji-xs20', brand: 'Fujifilm', name: 'Fujifilm X-S20', type: 'Photography', price: 122000, useFor: 'Lifestyle brand stills, travel & film-sim reels.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'fuji-xh2s', brand: 'Fujifilm', name: 'Fujifilm X-H2S', type: 'Videography', price: 225000, useFor: 'High-speed 6.2K open-gate brand videos.', svg: 'cameras/sony-fx3.svg' },
    { id: 'fuji-xt5', brand: 'Fujifilm', name: 'Fujifilm X-T5', type: 'Photography', price: 162000, useFor: 'Editorial fashion, food & tactile product stills.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'fuji-gfx100ii', brand: 'Fujifilm', name: 'Fujifilm GFX 100 II', type: 'Photography', price: 695000, useFor: 'Medium-format 102MP luxury ads & billboards.', svg: 'cameras/canon-eos-r5.svg' },

    // Leica
    { id: 'leica-q3', brand: 'Leica', name: 'Leica Q3', type: 'Photography', price: 590000, useFor: 'Luxury street, boutique hospitality & editorial stills.', svg: 'cameras/sony-a7-iv.svg' },
    { id: 'leica-sl3', brand: 'Leica', name: 'Leica SL3', type: 'Photography', price: 645000, useFor: 'Flagship fashion, architecture & brand campaigns.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'leica-m11', brand: 'Leica', name: 'Leica M11', type: 'Photography', price: 820000, useFor: 'Iconic rangefinder portrait & gallery photography.', svg: 'cameras/sony-a7-iv.svg' },

    // Hasselblad & Phase One (Medium Format)
    { id: 'hass-x2d', brand: 'Hasselblad', name: 'Hasselblad X2D 100C', type: 'Photography', price: 760000, useFor: 'Ultra-luxury product, jewelry & fine-art studio stills.', svg: 'cameras/canon-eos-r5.svg' },
    { id: 'p1-iq4', brand: 'Phase One', name: 'Phase One IQ4 150MP', type: 'Photography', price: 4800000, useFor: '150MP commercial print, automotive & museum billboards.', svg: 'cameras/canon-eos-r5.svg' },

    // OM System
    { id: 'om-1ii', brand: 'OM System', name: 'OM-1 Mark II', type: 'Photography', price: 210000, useFor: 'Outdoor adventure, macro & weather-sealed shoots.', svg: 'cameras/sony-a7-iv.svg' },

    // DJI / GoPro / Insta360 (Aerial, Action & 360)
    { id: 'gopro-13', brand: 'GoPro', name: 'GoPro HERO13 Black', type: 'Videography', price: 39000, useFor: 'POV action, fitness, extreme sports & BTS.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'insta-x4', brand: 'Insta360', name: 'Insta360 X4', type: 'Videography', price: 48000, useFor: '8K 360° real estate tours & creative whip-pan reels.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'dji-pocket3', brand: 'DJI', name: 'DJI Osmo Pocket 3', type: 'Videography', price: 52000, useFor: 'Smooth handheld reels, vlogs & quick BTS clips.', svg: 'cameras/sony-fx3.svg' },
    { id: 'dji-air3s', brand: 'DJI', name: 'DJI Air 3S Drone', type: 'Videography', price: 118000, useFor: 'Aerial establishing shots, resorts & real estate.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'dji-mavic3pro', brand: 'DJI', name: 'DJI Mavic 3 Pro Cine', type: 'Videography', price: 410000, useFor: 'ProRes aerial cinema for commercials & brand films.', svg: 'cameras/red-v-raptor-8k.svg' },
    { id: 'dji-ronin4d', brand: 'DJI', name: 'DJI Ronin 4D-8K', type: 'Videography', price: 1150000, useFor: '4-axis stabilized cinema tracking & car/action ads.', svg: 'cameras/arri-alexa-mini-lf.svg' },
  ];

  const formatInrShort = (amt) =>
    amt >= 100000 ? `₹${(amt / 100000).toFixed(amt % 100000 === 0 ? 0 : 1)}L` : `₹${Math.round(amt / 1000)}K`;

  const getDefaultState = () => ({
    clientProfile: {
      name: 'c1',
      company: 'c1',
      email: 'c1@lbg.com',
      phone: '+91 91000 20001',
      packageName: 'LBG Client Account',
      packageDetails: 'Contact admin to configure package details.',
      renewalDate: '—',
    },
    projects: [],
    projectRequests: [],
    shoots: [],
    briefs: [],
    deliverables: [],
    tasks: [],
    chat: [],
    clientUpdates: [],
    clients: PRESET_CLIENTS.map((c) => ({ ...c })),
    leads: [],
    team: PRESET_EMPLOYEES.map((m) => ({ ...m })),
    onSetAttendance: {},
    setLocations: [],
    scriptNotes: [],
    leaveRequests: [],
    equipment: [],
    invoices: [],
    expenses: [],
    documents: [],
    notifications: [],
    dailyReports: [],
    teamGroups: [],
    chatEnded: false,
    endedGroupName: '',
    exitedMembers: [],
    extraAccounts: {},
  });

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = { ...getDefaultState(), ...JSON.parse(raw) };
      if (!parsed.onSetAttendance) parsed.onSetAttendance = {};
      if (!Array.isArray(parsed.setLocations)) parsed.setLocations = [];
      if (!Array.isArray(parsed.scriptNotes)) parsed.scriptNotes = [];
      if (Array.isArray(parsed.team)) {
        parsed.team = parsed.team.map((m) => {
          if (m.workMode) return m;
          const r = String(m.role || '').toLowerCase();
          const isOnSet = m.status === 'On Set' || r.includes('cinemat') || r.includes('camera') || r.includes('dop') || r.includes('gaffer') || r.includes('sound');
          return { ...m, workMode: isOnSet ? 'On Set' : 'Office' };
        });
      }
      if (parsed.extraAccounts) Object.assign(ACCOUNTS, parsed.extraAccounts);
      return parsed;
    } catch {
      return getDefaultState();
    }
  };

  const loadSession = () => {
    try {
      const email = localStorage.getItem(AUTH_KEY);
      return email && ACCOUNTS[email] ? email : null;
    } catch {
      return null;
    }
  };

  let state = loadState();
  let sessionEmail = loadSession();
  const activePages = { client: 'home', team: 'home', admin: 'dashboard' };
  let taskView = 'board';
  let revenueTimeframe = 'This Month';
  let checkedIn = true;
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let mappingShootId = null;
  let selectedTeamCalProjectId = null;
  let mappingTargetDays = 1;
  let mappingDraftDates = [];
  let calSlideDir = '';

  const getMinSelectableDate = () => {
    const d = new Date(Date.now() + 48 * 60 * 60 * 1000);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  function postRedDateMessage(sender, author, text) {
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    state.chat.push({
      id: 'm-red-' + Date.now(),
      sender,
      author,
      text,
      time,
      isRed: true,
    });
  }

  function getAssignedTeamForClient(clientName) {
    return (state.teamGroups || []).find((g) => (g.clients || []).includes(clientName)) || null;
  }

  function getBusyTeamMembersOnDate(dayNum, monthShort, targetClient, excludeShootId = null) {
    const dInt = parseInt(dayNum, 10);
    const mLow = String(monthShort || '').toLowerCase();
    const targetGroup = targetClient ? getAssignedTeamForClient(targetClient) : null;
    const targetMembers = new Set(targetGroup && Array.isArray(targetGroup.members) ? targetGroup.members : []);
    const conflicts = [];

    (state.shoots || []).forEach((ev) => {
      if (excludeShootId && ev.id === excludeShootId) return;
      const matchesConfirmed =
        (parseInt(ev.dayNum, 10) === dInt && String(ev.monthShort || '').toLowerCase() === mLow) ||
        (ev.confirmedDates || []).some((cd) => parseInt(cd.dayNum, 10) === dInt && String(cd.monthShort || '').toLowerCase() === mLow);
      const matchesRequested =
        (ev.requestedDay && parseInt(ev.requestedDay, 10) === dInt && String(ev.requestedMonthShort || '').toLowerCase() === mLow) ||
        (ev.requestedDates || []).some((rd) => parseInt(rd.dayNum, 10) === dInt && String(rd.monthShort || '').toLowerCase() === mLow);
      if (!matchesConfirmed && !matchesRequested) return;

      const evGroup = getAssignedTeamForClient(ev.client);
      const evMembers = new Set([
        ...(evGroup && Array.isArray(evGroup.members) ? evGroup.members : []),
        ...(Array.isArray(ev.crew) ? ev.crew : []),
      ]);
      if (targetMembers.size > 0) {
        targetMembers.forEach((memberName) => {
          if (evMembers.has(memberName)) {
            conflicts.push({ member: memberName, shootTitle: ev.title, client: ev.client, status: matchesConfirmed ? 'Confirmed' : 'Pending' });
          }
        });
      } else if (evMembers.size > 0) {
        evMembers.forEach((memberName) => {
          conflicts.push({ member: memberName, shootTitle: ev.title, client: ev.client, status: matchesConfirmed ? 'Confirmed' : 'Pending' });
        });
      }
    });
    return conflicts;
  }

  function openBusyConflictPopup(dateLabel, conflicts) {
    openModal({
      title: `Schedule Conflict — ${dateLabel}`,
      subtitle: 'This date cannot be selected because team member(s) are already booked on another project.',
      body: `
        <div class="list-stack">
          <div class="divider-list">
            ${conflicts
              .map(
                (c) => `
              <div class="divider-row" style="flex-wrap:wrap;gap:8px">
                <div>
                  <strong style="font-size:14px;color:#B91C1C">${esc(c.member)}</strong>
                  <div style="font-size:12px;color:#586D64">Busy on <strong>${esc(c.shootTitle)}</strong> (${esc(c.client)})</div>
                </div>
                <span class="badge ${c.status === 'Confirmed' ? 'badge-red' : 'badge-amber'}">${esc(c.status)}</span>
              </div>`
              )
              .join('')}
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cream btn-sm" data-close-modal>Pick Another Date</button>
          </div>
        </div>`,
    });
  }

  function renderMiniCalendar(events = []) {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dows = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const monthShort = monthNames[calMonth].slice(0, 3);
    const isMapping = Boolean(mappingShootId);
    const todayNow = new Date();
    const minDate = getMinSelectableDate();

    const confirmedDays = new Set();
    events.forEach((ev) => {
      if ((ev.monthShort || '').toLowerCase() === monthShort.toLowerCase()) {
        confirmedDays.add(parseInt(ev.dayNum, 10));
      }
      (ev.confirmedDates || []).forEach((cd) => {
        if ((cd.monthShort || '').toLowerCase() === monthShort.toLowerCase()) {
          confirmedDays.add(parseInt(cd.dayNum, 10));
        }
      });
    });

    const requestedDays = new Set();
    events.forEach((ev) => {
      if (ev.requestedDay && (ev.requestedMonthShort || '').toLowerCase() === monthShort.toLowerCase()) {
        requestedDays.add(parseInt(ev.requestedDay, 10));
      }
      (ev.requestedDates || []).forEach((rd) => {
        if ((rd.monthShort || '').toLowerCase() === monthShort.toLowerCase()) {
          requestedDays.add(parseInt(rd.dayNum, 10));
        }
      });
    });
    mappingDraftDates.forEach((rd) => {
      if (rd.monthShort.toLowerCase() === monthShort.toLowerCase() && rd.year === calYear) {
        requestedDays.add(parseInt(rd.dayNum, 10));
      }
    });

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push('<div class="mini-cal-day empty"></div>');
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = calYear === todayNow.getFullYear() && calMonth === todayNow.getMonth() && d === todayNow.getDate();
      const isReq = requestedDays.has(d);
      const hasEv = confirmedDays.has(d);
      const evLabel = isReq ? `${d} ${monthShort} (Requested — Pending Approval)` : hasEv ? `${d} ${monthShort} (Confirmed Shoot)` : `${d} ${monthShort} ${calYear}`;
      const cls = isReq ? 'requested' : hasEv ? 'has-event' : '';

      if (isMapping) {
        const cellDate = new Date(calYear, calMonth, d);
        cellDate.setHours(0, 0, 0, 0);
        const blocked = cellDate < minDate;
        const activeShoot = state.shoots.find((x) => x.id === mappingShootId);
        const conflicts = getBusyTeamMembersOnDate(d, monthShort, activeShoot ? activeShoot.client : null, mappingShootId);
        if (blocked) {
          cells.push(
            `<button type="button" class="mini-cal-day ${isToday ? 'today' : ''} ${cls} past-disabled" disabled title="Must be at least 48 hours after current time">${d}</button>`
          );
        } else if (conflicts.length) {
          cells.push(
            `<button type="button" class="mini-cal-day ${cls} busy-conflict" data-busy-day="${d}" title="Conflict: ${esc(conflicts.map((c) => c.member).join(', '))} busy">${d}</button>`
          );
        } else {
          cells.push(
            `<button type="button" class="mini-cal-day ${cls}" data-map-day="${d}" title="Map to ${d} ${monthShort} ${calYear}">${d}</button>`
          );
        }
      } else {
        cells.push(
          `<button type="button" class="mini-cal-day ${isToday ? 'today' : ''} ${cls}" title="${esc(evLabel)}" ${(hasEv || isReq) ? `data-toast="${isReq ? 'Pending Approval' : 'Scheduled'} (${d} ${monthShort})|${esc(evLabel)}"` : ''}>${d}</button>`
        );
      }
    }

    const bottomBar = isMapping
      ? `<div class="mini-cal-prompt">Map the requested date here (${mappingDraftDates.length} / ${mappingTargetDays} selected · 48h+)</div>`
      : `<div class="mini-cal-legend">
          <span><i class="legend-dot"></i> Shoot</span>
          <span><i class="legend-dot yellow"></i> Pending</span>
          <span><i class="legend-ring"></i> Today</span>
        </div>`;

    const slideCls = calSlideDir === 'next' ? 'cal-slide-next' : calSlideDir === 'prev' ? 'cal-slide-prev' : '';
    const html = `
      <div class="card mini-cal ${isMapping ? 'mapping-mode' : ''}">
        <div class="mini-cal-head">
          <span class="mini-cal-title ${slideCls}">${monthNames[calMonth]} ${calYear}</span>
          <div class="mini-cal-nav">
            <button type="button" class="mini-cal-btn" data-cal-shift="-1" aria-label="Previous month">‹</button>
            <button type="button" class="mini-cal-btn" data-cal-shift="1" aria-label="Next month">›</button>
          </div>
        </div>
        <div class="mini-cal-grid ${slideCls}">
          ${dows.map((d) => `<div class="mini-cal-dow">${d}</div>`).join('')}
          ${cells.join('')}
        </div>
        ${bottomBar}
      </div>
    `;
    calSlideDir = '';
    return html;
  }

  let isApplyingRemoteState = false;

  const getTimeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    if (!isApplyingRemoteState && window.__LBG_CLOUD_SYNC) {
      window.__LBG_CLOUD_SYNC.push(state);
    }
  };

  const applyRemoteState = (remote) => {
    if (!remote || typeof remote !== 'object') return;
    isApplyingRemoteState = true;
    try {
      state = { ...getDefaultState(), ...remote };
      if (!state.onSetAttendance) state.onSetAttendance = {};
      if (!Array.isArray(state.setLocations)) state.setLocations = [];
      if (!Array.isArray(state.scriptNotes)) state.scriptNotes = [];
      if (state.extraAccounts) Object.assign(ACCOUNTS, state.extraAccounts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      render();
    } catch {} finally {
      isApplyingRemoteState = false;
    }
  };

  const bindFirebaseSync = () => {
    if (!window.__LBG_CLOUD_SYNC || bindFirebaseSync._done) return;
    bindFirebaseSync._done = true;
    window.__LBG_CLOUD_SYNC.subscribe(
      (remoteState) => applyRemoteState(remoteState),
      () => window.__LBG_CLOUD_SYNC.push(state)
    );
  };
  window.addEventListener('lbg-firebase-ready', bindFirebaseSync);
  setTimeout(bindFirebaseSync, 0);

  const getActivePortal = () => (sessionEmail ? ACCOUNTS[sessionEmail].portal : null);

  /* ---------- DOM Refs ---------- */
  const $ = (sel) => document.querySelector(sel);
  const loginScreen = $('#login-screen');
  const loginForm = $('#login-form');
  const loginEmail = $('#login-email');
  const loginPassword = $('#login-password');
  const loginError = $('#login-error');
  const appShell = $('#app-shell');

  const sidebar = $('#sidebar');
  const sidebarBackdrop = $('#sidebar-backdrop');
  const sidebarNav = $('#sidebar-nav');
  const mainContent = $('#main-content');
  const headerRoleLabel = $('#header-role-label');
  const headerAvatar = $('#header-avatar');
  const headerName = $('#header-name');
  const notifDot = $('#notif-dot');
  const notifList = $('#notif-list');
  const accountHub = $('#account-hub');
  const accountBtn = $('#account-btn');
  const accountPopover = $('#account-popover');
  const closeAccountHub = () => {
    if (accountHub) accountHub.classList.remove('open');
    if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
    if (accountPopover) accountPopover.setAttribute('aria-hidden', 'true');
  };
  const modalRoot = $('#modal-root');
  const modalDialog = $('#modal-dialog');
  const modalTitle = $('#modal-title');
  const modalSubtitle = $('#modal-subtitle');
  const modalBody = $('#modal-body');
  const toastStack = $('#toast-stack');
  const appBuffer = $('#app-buffer');
  const appBufferLabel = $('#app-buffer-label');
  let bufferTimer = null;

  function showBuffer(ms = 650, label = 'Loading...') {
    if (!appBuffer) return;
    if (appBufferLabel) appBufferLabel.textContent = label;
    clearTimeout(bufferTimer);
    appBuffer.classList.add('active');
    appBuffer.setAttribute('aria-hidden', 'false');
    bufferTimer = setTimeout(() => {
      appBuffer.classList.remove('active');
      appBuffer.setAttribute('aria-hidden', 'true');
    }, ms);
  }

  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = ico(el.getAttribute('data-icon'));
  });

  /* ---------- Login & Logout ---------- */
  document.querySelectorAll('[data-fill-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      loginEmail.value = btn.getAttribute('data-fill-email');
      loginPassword.value = '123456';
      loginError.classList.add('hidden');
      loginPassword.focus();
    });
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail.value.trim().toLowerCase();
    const pwd = loginPassword.value;
    const account = ACCOUNTS[email];
    if (!account) {
      loginError.textContent = 'Invalid email. Use admin@lbg.com, e1@lbg.com–e15@lbg.com, or c1@lbg.com–c7@lbg.com.';
      loginError.classList.remove('hidden');
      return;
    }
    if (account.password && pwd !== account.password) {
      loginError.textContent = 'Incorrect password. Preset password is 123456.';
      loginError.classList.remove('hidden');
      return;
    }
    loginError.classList.add('hidden');
    if (account.portal === 'client') {
      const clRec = state.clients.find((c) => c.email === email);
      state.clientProfile.name = account.name;
      state.clientProfile.company = account.company || account.name;
      state.clientProfile.email = email;
      if (clRec && clRec.phone) state.clientProfile.phone = clRec.phone;
      saveState();
    }
    sessionEmail = email;
    localStorage.setItem(AUTH_KEY, email);
    showBuffer(750, `Opening ${account.roleLabel}...`);
    setTimeout(() => {
      showToast(`Signed in to ${account.roleLabel}`, `Welcome, ${account.name}!`);
      render();
    }, 320);
  });

  $('#logout-btn').addEventListener('click', () => {
    closeAccountHub();
    closeDrawer();
    showBuffer(550, 'Signing out...');
    sessionEmail = null;
    localStorage.removeItem(AUTH_KEY);
    loginForm.reset();
    closeAccountHub();
    setTimeout(() => {
      showToast('Signed out', 'Log in with another account to switch portals.');
      render();
    }, 220);
  });

  /* ---------- Toast & Modal ---------- */
  function showToast() {
    // Toast popups disabled globally
  }

  function openModal({ title, subtitle = '', body = '', wide = false }) {
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalBody.innerHTML = body;
    modalDialog.classList.toggle('wide', wide);
    modalRoot.classList.remove('hidden');
    modalRoot.setAttribute('aria-hidden', 'false');
    enhanceSelects(modalBody);
  }

  function closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.setAttribute('aria-hidden', 'true');
    modalBody.innerHTML = '';
  }

  modalRoot.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-modal') || e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalRoot.classList.contains('hidden')) closeModal();
  });

  /* ---------- Mobile Drawer ---------- */
  const closeDrawer = () => {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
  };
  $('#mobile-menu-btn').addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('open');
  });
  $('#mobile-close-btn').addEventListener('click', closeDrawer);
  sidebarBackdrop.addEventListener('click', closeDrawer);

  const brandHomeBtn = $('#brand-home-btn');
  if (brandHomeBtn) {
    brandHomeBtn.addEventListener('click', () => {
      const portal = getActivePortal();
      if (!portal) return;
      const homeId = portal === 'admin' ? 'dashboard' : 'home';
      closeDrawer();
      if (activePages[portal] === homeId) return;
      activePages[portal] = homeId;
      showBuffer(420, 'Going home...');
      render();
    });
  }

  /* ---------- Desktop Threshold-Driven Tilt & Expand Sidebar ---------- */
  (function initCollapsibleSidebar() {
    const EXPAND_THRESHOLD_X = 92;  // px from left edge to trigger expand
    const COLLAPSE_THRESHOLD_X = 270; // px from left edge to collapse back
    const isDesktop = () => window.innerWidth >= 1025;

    let expanded = false;
    function setExpanded(next) {
      if (!isDesktop()) {
        sidebar.classList.remove('expanded');
        expanded = false;
        return;
      }
      if (next === expanded) return;
      expanded = next;
      sidebar.classList.toggle('expanded', expanded);
    }

    // Expand cleanly on direct hover/focus OR when pointer crosses the left threshold
    sidebar.addEventListener('mouseenter', () => setExpanded(true));
    sidebar.addEventListener('focusin', () => setExpanded(true));
    document.addEventListener('mousemove', (e) => {
      if (!isDesktop() || !sessionEmail) return;
      if (e.clientX <= EXPAND_THRESHOLD_X) {
        setExpanded(true);
      } else if (expanded && e.clientX > COLLAPSE_THRESHOLD_X && !sidebar.matches(':hover')) {
        setExpanded(false);
      }
    });
    sidebar.addEventListener('mouseleave', (e) => {
      if (e.clientX > COLLAPSE_THRESHOLD_X || e.clientX > 120) setExpanded(false);
    });
    window.addEventListener('resize', () => {
      if (!isDesktop()) setExpanded(false);
    });
  })();

  /* ---------- Notifications ---------- */
  function renderNotifications() {
    const portal = getActivePortal();
    const items = state.notifications.filter((n) => n.portal === portal || n.portal === 'all');
    const unread = items.filter((n) => !n.read).length;
    notifDot.classList.toggle('hidden', unread === 0);
    notifList.innerHTML = items.length
      ? items
          .map(
            (n) => `
          <div class="notif-item ${n.read ? '' : 'unread'}">
            <div class="notif-item-top">
              <span>${esc(n.title)}</span>
              <span class="notif-time">${esc(n.time)}</span>
            </div>
            <p class="notif-detail">${esc(n.detail)}</p>
          </div>`
          )
          .join('')
      : '<p style="padding:20px;text-align:center;font-size:12px;color:#586D64;margin:0">All caught up!</p>';
  }

  if (accountBtn && accountHub) {
    accountBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !accountHub.classList.contains('open');
      accountHub.classList.toggle('open', willOpen);
      accountBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (accountPopover) accountPopover.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
    });
    accountHub.addEventListener('click', (e) => {
      if (!accountHub.classList.contains('open')) {
        e.stopPropagation();
        accountHub.classList.add('open');
        accountBtn.setAttribute('aria-expanded', 'true');
        if (accountPopover) accountPopover.setAttribute('aria-hidden', 'false');
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && accountHub && accountHub.classList.contains('open')) closeAccountHub();
  });
  $('#mark-read-btn').addEventListener('click', () => {
    const portal = getActivePortal();
    const rows = Array.from(notifList.querySelectorAll('.notif-item'));
    if (!rows.length) {
      state.notifications = state.notifications.filter((n) => n.portal !== portal && n.portal !== 'all');
      saveState();
      renderNotifications();
      return;
    }
    rows.forEach((row, i) => {
      setTimeout(() => row.classList.add('slide-out-left'), i * 55);
    });
    const totalWait = Math.min(rows.length * 55 + 310, 900);
    setTimeout(() => {
      state.notifications = state.notifications.filter((n) => n.portal !== portal && n.portal !== 'all');
      saveState();
      renderNotifications();
    }, totalWait);
  });
  document.addEventListener('click', (e) => {
    if (accountHub && !e.target.closest('#account-hub')) closeAccountHub();
  });

  /* ---------- Settings / Profile Modal ---------- */
  $('#settings-btn').addEventListener('click', () => {
    closeAccountHub();
    closeDrawer();
    const portal = getActivePortal();
    if (portal === 'client') {
      const p = state.clientProfile;
      openModal({
        title: 'Profile & Package',
        subtitle: 'Manage your client profile details.',
        body: `
          <form id="profile-form" class="list-stack">
            <div class="field"><label>Full Name</label><input id="pf-name" class="input" value="${esc(p.name)}" required /></div>
            <div class="grid-2">
              <div class="field"><label>Brand / Company</label><input id="pf-company" class="input" value="${esc(p.company)}" required /></div>
              <div class="field"><label>Phone</label><input id="pf-phone" class="input" value="${esc(p.phone)}" /></div>
            </div>
            <div class="card" style="padding:14px;background:#F3F6F4;margin-top:4px">
              <strong style="font-size:13px;color:#00704A;display:block">${esc(p.packageName)}</strong>
              <span style="font-size:12px;color:#586D64">${esc(p.packageDetails)}</span>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
              <button type="submit" class="btn-cream btn-sm">Save Profile</button>
            </div>
          </form>
        `,
      });
      $('#profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.clientProfile.name = $('#pf-name').value.trim();
        state.clientProfile.company = $('#pf-company').value.trim();
        state.clientProfile.phone = $('#pf-phone').value.trim();
        ACCOUNTS['user@guru.com'].name = state.clientProfile.name;
        saveState();
        closeModal();
        showToast('Profile saved', 'Updated across your Client Portal.');
        render();
      });
      return;
    }

    openModal({
      title: 'Workspace Settings',
      subtitle: 'Local Brand Gurus · Brand & demo controls',
      body: `
        <div class="card" style="padding:16px;background:#F3F6F4;margin-bottom:14px">
          <p class="kpi-label" style="text-transform:uppercase;letter-spacing:.06em;font-size:11px">Signed In As</p>
          <p style="margin:6px 0 0;font-size:14px;font-weight:600;color:#1E3932">${esc(sessionEmail)} (${esc(ACCOUNTS[sessionEmail].roleLabel)})</p>
        </div>
        <div class="card" style="padding:16px;background:#F3F6F4;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <strong style="font-size:14px;display:block;color:#1E3932">Reset Demo Data</strong>
            <span style="font-size:12px;color:#586D64">Restore all records across Client, Team & Admin.</span>
          </div>
          <button id="reset-demo-btn" class="btn-outline btn-sm" type="button">${ico('rotate')} Reset</button>
        </div>
      `,
    });
    $('#reset-demo-btn').addEventListener('click', () => {
      state = getDefaultState();
      saveState();
      closeModal();
      showToast('Demo data reset', 'All portals restored to default state.');
      render();
    });
  });

  /* ---------- Cross-Portal Actions ---------- */
  function approveDeliverable(id) {
    const target = state.deliverables.find((d) => d.id === id);
    if (!target || target.status === 'approved') return;
    target.status = 'approved';
    target.feedback = '';
    const proj = state.projects.find((p) => p.name === target.project);
    if (proj) {
      proj.progress = Math.min(100, proj.progress + 10);
      proj.status = proj.progress >= 100 ? 'Completed' : 'On Track';
    }
    state.clientUpdates.unshift({
      id: 'u-' + Date.now(),
      client: target.client,
      message: `${target.client} approved "${target.title}".`,
      timeAgo: 'Just now',
    });
    state.notifications.unshift(
      { id: 'nt-' + Date.now(), portal: 'team', title: 'Content Approved', detail: `${target.client} approved ${target.title}.`, time: 'Just now', read: false },
      { id: 'na-' + (Date.now() + 1), portal: 'admin', title: 'Client Approval', detail: `${target.client} signed off on ${target.title}.`, time: 'Just now', read: false }
    );
    saveState();
    showToast('Approved & synced', 'Team & Admin have been notified.');
    render();
  }

  function openFeedbackModal(id) {
    const item = state.deliverables.find((d) => d.id === id);
    if (!item) return;
    let selectedEditType = EDIT_TYPES[0];
    openModal({
      title: 'Request Revision',
      subtitle: `Select edit type and leave notes for ${item.title}`,
      body: `
        <form id="feedback-form">
          <div class="edit-type-grid" id="edit-type-grid">
            ${EDIT_TYPES.map((t, i) => `<button type="button" class="edit-type-pill ${i === 0 ? 'active' : ''}" data-edit-type="${esc(t)}">${esc(t)}</button>`).join('')}
          </div>
          <textarea id="feedback-input" class="textarea" rows="4" required placeholder="Describe the revision (e.g. tighten opening hook, boost music)..."></textarea>
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="btn-cream btn-sm">Send Revision Request</button>
          </div>
        </form>
      `,
    });
    $('#edit-type-grid').querySelectorAll('[data-edit-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedEditType = btn.getAttribute('data-edit-type');
        $('#edit-type-grid').querySelectorAll('.edit-type-pill').forEach((p) => p.classList.toggle('active', p === btn));
      });
    });
    $('#feedback-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const note = $('#feedback-input').value.trim();
      if (!note) return;
      item.status = 'changes_requested';
      item.editType = selectedEditType;
      item.feedback = note;
      state.clientUpdates.unshift({
        id: 'u-' + Date.now(),
        client: item.client,
        message: `[${selectedEditType}] on "${item.title}": ${note}`,
        timeAgo: 'Just now',
      });
      state.notifications.unshift(
        { id: 'nt-' + Date.now(), portal: 'team', title: 'Revision Requested', detail: `${selectedEditType} on ${item.title}.`, time: 'Just now', read: false },
        { id: 'na-' + (Date.now() + 1), portal: 'admin', title: 'Client Feedback', detail: `${item.client} requested ${selectedEditType}.`, time: 'Just now', read: false }
      );
      saveState();
      closeModal();
      showToast('Revision request sent', `${selectedEditType} synced to Team Portal.`);
      render();
    });
  }

  function openPreviewModal(id) {
    const item = state.deliverables.find((d) => d.id === id);
    if (!item) return;
    openModal({
      title: item.title,
      subtitle: `${item.project} · ${item.version}`,
      wide: true,
      body: `
        <div class="video-thumb-abstract" style="position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;border:1px solid #CEE2D7">
          <div class="video-overlay" style="flex-direction:column;gap:12px">
            <div class="play-circle" style="width:56px;height:56px">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span style="background:rgba(30,57,50,.85);padding:5px 12px;border-radius:999px;font-size:12px;color:#FFF">
              Preview frame (${esc(item.duration || 'Stills')})
            </span>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-outline btn-sm" id="modal-changes-btn">Request Revision</button>
          <button type="button" class="btn-cream btn-sm" id="modal-approve-btn" ${item.status === 'approved' ? 'disabled' : ''}>
            ${item.status === 'approved' ? 'Approved' : 'Approve Deliverable'}
          </button>
        </div>
      `,
    });
    $('#modal-changes-btn').addEventListener('click', () => openFeedbackModal(id));
    $('#modal-approve-btn').addEventListener('click', () => {
      approveDeliverable(id);
      closeModal();
    });
  }

  function openUploadDeliverableModal() {
    openModal({
      title: 'Upload Edited Deliverable',
      subtitle: 'Pushes directly to the client’s Content & Approvals queue.',
      body: `
        <form id="upload-form" class="list-stack">
          <input id="up-title" class="input" required placeholder="Deliverable Title (e.g. Set Gym Reel – Draft 2)" />
          <div class="grid-2">
            <select id="up-client" class="select">
              ${state.clients.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}
            </select>
            <select id="up-type" class="select">
              <option>Reel</option><option>Commercial</option><option>Story Pack</option><option>Photography</option>
            </select>
          </div>
          <div class="grid-2">
            <input id="up-version" class="input" value="v1.1" placeholder="Version" />
            <input id="up-duration" class="input tabular-nums" type="text" inputmode="numeric" maxlength="5" value="00:40" placeholder="MM:SS" pattern="[0-9]{2}:[0-5][0-9]" title="Enter duration in MM:SS format (e.g. 01:30)" required />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="btn-cream btn-sm">${ico('upload')} Upload to Client</button>
          </div>
        </form>
      `,
    });
    const durInput = $('#up-duration');
    if (durInput) {
      durInput.addEventListener('input', () => {
        const digits = durInput.value.replace(/\D/g, '').slice(0, 4);
        if (digits.length >= 3) {
          const mins = digits.slice(0, 2);
          const secs = Math.min(59, parseInt(digits.slice(2), 10) || 0).toString().padStart(digits.slice(2).length, '0');
          durInput.value = `${mins}:${secs}`;
        } else {
          durInput.value = digits;
        }
      });
      durInput.addEventListener('blur', () => {
        const digits = durInput.value.replace(/\D/g, '');
        if (!digits) return;
        const padded = digits.padStart(4, '0').slice(-4);
        const mins = padded.slice(0, 2);
        const secs = String(Math.min(59, parseInt(padded.slice(2), 10) || 0)).padStart(2, '0');
        durInput.value = `${mins}:${secs}`;
      });
    }

    $('#upload-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#up-title').value.trim();
      const client = $('#up-client').value;
      if (!title) return;
      state.deliverables.unshift({
        id: 'd-' + Date.now(),
        title,
        project: `${client} Campaign`,
        client,
        type: $('#up-type').value,
        duration: $('#up-duration').value.trim(),
        submittedAt: 'Just now',
        status: 'pending',
        thumbnail: 'images/reel-thumb.jpg',
        version: $('#up-version').value.trim() || 'v1.0',
        feedback: '',
        editType: '',
      });
      state.notifications.unshift({
        id: 'nc-' + Date.now(),
        portal: 'client',
        title: 'New Deliverable Uploaded',
        detail: `${title} is ready for your review.`,
        time: 'Just now',
        read: false,
      });
      saveState();
      closeModal();
      showToast('Deliverable uploaded', `Now live in ${client}’s Client Portal.`);
      render();
    });
  }

  function openAddTaskModal() {
    openModal({
      title: 'Create Task',
      subtitle: 'Dispatch a task straight to the Team Portal board.',
      body: `
        <form id="add-task-form" class="list-stack">
          <input id="task-title-input" class="input" required placeholder="Task title (e.g. Color grade Set Gym teaser)" />
          <div class="grid-3">
            <select id="task-client-input" class="select">
              ${state.clients.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}
            </select>
            <select id="task-cat-input" class="select">
              <option>Edit</option><option>Script</option><option>Production</option><option>Delivery</option>
            </select>
            <select id="task-prio-input" class="select">
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="btn-cream btn-sm">Create Task</button>
          </div>
        </form>
      `,
    });
    $('#add-task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#task-title-input').value.trim();
      if (!title) return;
      state.tasks.unshift({
        id: 't-' + Date.now(),
        title,
        client: $('#task-client-input').value,
        assignee: 'Arjun K.',
        due: 'Tomorrow',
        priority: $('#task-prio-input').value,
        status: 'todo',
        category: $('#task-cat-input').value,
      });
      state.notifications.unshift({
        id: 'n-' + Date.now(),
        portal: 'team',
        title: 'New Task Assigned',
        detail: `${title} added to the board.`,
        time: 'Just now',
        read: false,
      });
      saveState();
      closeModal();
      showToast('Task created', `"${title}" added to Team Portal.`);
      render();
    });
  }

  function openAddClientModal() {
    openModal({
      title: 'Onboard New Client Account',
      subtitle: 'Only Admin can create client accounts.',
      body: `
        <form id="add-client-form" class="list-stack">
          <input id="client-name-input" class="input" required placeholder="Brand Name" />
          <div class="grid-2">
            <input id="client-contact-input" class="input" required placeholder="Primary Contact Name" />
            <input id="client-email-input" class="input" type="email" required placeholder="Login Email (e.g. brand@guru.com)" />
          </div>
          <div class="grid-2">
            <input id="client-city-input" class="input" value="Hyderabad" placeholder="City" />
            <select id="client-plan-input" class="select">
              <option>Growth Studio</option><option>Full Production</option><option>Content Retainer</option><option>Brand Sprint</option>
            </select>
          </div>
          <input id="client-mrr-input" class="input" type="number" value="100000" placeholder="Monthly Retainer (₹)" />
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="btn-cream btn-sm">Create Client Account</button>
          </div>
        </form>
      `,
    });
    $('#add-client-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#client-name-input').value.trim();
      const contact = $('#client-contact-input').value.trim() || 'Founder';
      const email = $('#client-email-input').value.trim().toLowerCase();
      if (!name || !email) return;
      state.clients.unshift({
        id: 'c-' + Date.now(),
        name,
        contact,
        email,
        city: $('#client-city-input').value.trim() || 'Hyderabad',
        plan: $('#client-plan-input').value,
        mrr: Number($('#client-mrr-input').value) || 100000,
        status: 'Onboarding',
      });
      const initials = contact.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || 'CL';
      const acc = { portal: 'client', roleLabel: 'Client Portal', name: contact, initials };
      ACCOUNTS[email] = acc;
      if (!state.extraAccounts) state.extraAccounts = {};
      state.extraAccounts[email] = acc;
      saveState();
      closeModal();
      showToast('Client account created', `${email} can now sign in to the Client Portal.`);
      render();
    });
  }

  const ADMIN_PERM_OPTIONS = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: 'dashboard' },
    { id: 'clients', label: 'Clients & Leads', icon: 'users' },
    { id: 'team', label: 'Team & Leave', icon: 'users' },
    { id: 'projects', label: 'Projects', icon: 'folder' },
    { id: 'mapping', label: 'Team Mapping', icon: 'grid' },
    { id: 'equipment', label: 'Equipment', icon: 'camera' },
    { id: 'invoices', label: 'Finance (Invoices & Payments)', icon: 'receipt' },
    { id: 'analytics', label: 'Analytics & Roles', icon: 'shield' },
  ];

  function openAddEmployeeModal() {
    openModal({
      title: 'Add Employee / Freelancer',
      subtitle: 'Only Admin can create employee & freelancer accounts.',
      body: `
        <form id="add-emp-form" class="list-stack">
          <div class="grid-2">
            <input id="emp-name-input" class="input" required placeholder="Full Name" />
            <input id="emp-email-input" class="input" type="email" required placeholder="Login Email (e.g. maya@lbg.com)" />
          </div>
          <div class="grid-2">
            <input id="emp-role-input" class="input" required placeholder="Role (e.g. DOP / Editor / Script Writer)" />
            <select id="emp-type-input" class="select">
              <option>Employee</option>
              <option>Freelancer</option>
            </select>
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;color:#586D64;margin-bottom:6px">Work Category / Mode</label>
            <select id="emp-workmode-input" class="select">
              <option value="On Set">On Set (Camera man, DOP, Crew — client marks attendance)</option>
              <option value="Office">Office (In-office)</option>
              <option value="Hybrid">Hybrid (On set / In office — e.g. Script writer)</option>
              <option value="Home">Home (Remote / WFH)</option>
              <option value="Custom">Custom (Choose exact Admin sections to allow)</option>
            </select>
          </div>
          <p id="emp-workmode-note" style="margin:0;font-size:12px;color:#00704A;font-weight:500">On-Set employees cannot self check in — their attendance is marked by the client only.</p>
          <div id="emp-custom-perms-wrap" class="custom-perms-wrap" aria-hidden="true">
            <div class="custom-perms-inner">
              <div class="custom-perms-box">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px">
                  <strong style="font-size:13px;color:#1E3932">Custom Admin Privileges</strong>
                  <span style="font-size:11.5px;color:#586D64">Toggle what this employee can see</span>
                </div>
                ${ADMIN_PERM_OPTIONS.map(
                  (opt) => `
                  <label class="perm-toggle-row">
                    <span>${esc(opt.label)}</span>
                    <span class="lbg-switch">
                      <input type="checkbox" data-custom-perm="${opt.id}" />
                      <span class="lbg-switch-track"></span>
                    </span>
                  </label>`
                ).join('')}
              </div>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="btn-cream btn-sm">Create Account</button>
          </div>
        </form>
      `,
    });
    const wmSelect = $('#emp-workmode-input');
    const wmNote = $('#emp-workmode-note');
    const permsWrap = $('#emp-custom-perms-wrap');
    const dlg = $('#modal-dialog');
    if (wmSelect) {
      wmSelect.addEventListener('change', () => {
        const val = wmSelect.value;
        if (wmNote) wmNote.style.display = val === 'On Set' ? 'block' : 'none';
        const isCustom = val === 'Custom';
        if (dlg) dlg.classList.toggle('perms-expanded', isCustom);
        if (permsWrap) {
          permsWrap.classList.toggle('open', isCustom);
          permsWrap.setAttribute('aria-hidden', String(!isCustom));
        }
      });
    }
    $('#add-emp-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#emp-name-input').value.trim();
      const email = $('#emp-email-input').value.trim().toLowerCase();
      const role = $('#emp-role-input').value.trim();
      const type = $('#emp-type-input').value;
      const workMode = $('#emp-workmode-input').value;
      if (!name || !email || !role) return;
      const customPermissions =
        workMode === 'Custom'
          ? Array.from(document.querySelectorAll('[data-custom-perm]:checked')).map((cb) => cb.getAttribute('data-custom-perm'))
          : [];
      const initials = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || 'TM';
      state.team.unshift({
        id: 'tm-' + Date.now(),
        name,
        email,
        role,
        initials,
        status: workMode === 'On Set' ? 'On Set' : 'Available',
        tasksOpen: 0,
        utilization: 0,
        type,
        workMode,
        customPermissions,
      });
      const acc = { portal: 'team', roleLabel: 'Team Portal', name, initials, workMode, customPermissions, password: '123456' };
      ACCOUNTS[email] = acc;
      if (!state.extraAccounts) state.extraAccounts = {};
      state.extraAccounts[email] = acc;
      saveState();
      if (dlg) dlg.classList.remove('perms-expanded');
      closeModal();
      showToast('Employee account created', `${email} (${workMode}) can now sign in with password 123456.`);
      render();
    });
  }

  function downloadMonthlyReportCSV() {
    const rows = [
      ['Metric', 'Value'],
      ['Total Clients', 20 + state.clients.length],
      ['Monthly Revenue (INR)', state.invoices.reduce((s, i) => s + i.amount, 0)],
      ['Monthly Expenses (INR)', state.expenses.reduce((s, e) => s + e.amount, 0)],
      ['Ongoing Projects', state.projects.filter((p) => p.status !== 'Completed').length],
      ['Open Tasks', state.tasks.filter((t) => t.status !== 'done').length],
      ['Pending Approvals', state.deliverables.filter((d) => d.status === 'pending').length],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'LBG_Monthly_Report_Dec_2026.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Report downloaded', 'LBG_Monthly_Report_Dec_2026.csv saved.');
  }

  /* ---------- Circular Progress Ring ---------- */
  function ringHTML(value, small = false) {
    const size = small ? 74 : 108;
    const stroke = small ? 7 : 10;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.max(0, Math.min(100, value)) / 100) * c;
    return `
      <div class="ring-box ${small ? 'sm' : ''}">
        <svg viewBox="0 0 ${size} ${size}">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#00704A" />
              <stop offset="100%" stop-color="#0B9E6B" />
            </linearGradient>
          </defs>
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="transparent" stroke="#E4ECE7" stroke-width="${stroke}" />
          <circle class="ring-arc" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="transparent" stroke="url(#ringGrad)" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}" />
        </svg>
        <div class="ring-value">${Math.round(value)}%</div>
      </div>
    `;
  }

  const extractMapDestination = (raw) => {
    const s = String(raw || '').trim();
    if (!s) return '';
    try {
      if (/^https?:\/\//i.test(s)) {
        const u = new URL(s);
        const q = u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('destination');
        if (q) return q;
        const atMatch = u.pathname.match(/@(-?\d+\.\d+,-?\d+\.\d+)/);
        if (atMatch) return atMatch[1];
        const placeMatch = u.pathname.match(/\/place\/([^/]+)/);
        if (placeMatch) return decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
      }
    } catch {}
    return s;
  };

  const mapsEmbedUrl = (addr) => {
    const dest = extractMapDestination(addr);
    return `https://maps.google.com/maps?q=${encodeURIComponent(dest)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };
  const mapsDirUrl = (addr) => {
    const s = String(addr || '').trim();
    if (/^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(s)) return s;
    const dest = extractMapDestination(s);
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
  };
  const renderSkinnedMap = (label, address, tall = false) => `
    <div class="gmap-skin ${tall ? 'tall' : ''}">
      <span class="gmap-skin-top"><i></i>${esc(label || 'Destination')}</span>
      <iframe src="${mapsEmbedUrl(address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map: ${esc(label || 'Set Location')}"></iframe>
      <div class="gmap-skin-bottom">
        <span class="gmap-skin-addr">${esc(address)}</span>
        <a class="gmap-skin-nav" href="${mapsDirUrl(address)}" target="_blank" rel="noopener noreferrer">Navigate ${ico('arrowRight')}</a>
      </div>
    </div>`;

  function getTeamMemberInfo() {
    const acc = (sessionEmail && ACCOUNTS[sessionEmail]) || {};
    const rec = state.team.find((m) => (m.email && m.email === sessionEmail) || m.name === acc.name);
    const role = String((rec && rec.role) || acc.role || '').toLowerCase();
    const workMode = (rec && rec.workMode) || acc.workMode || 'Office';
    const isScriptWriter = role.includes('script') || role.includes('writer') || role.includes('scheduler');
    const isOnSet = workMode === 'On Set';
    return { record: rec, role, workMode, isScriptWriter, isOnSet };
  }

  /* ---------- Sidebar Nav Config ---------- */
  function getNavConfig(portal) {
    const pendingCount = state.deliverables.filter((d) => d.status === 'pending' && d.client === state.clientProfile.company).length;
    const openTasks = state.tasks.filter((t) => t.status !== 'done').length;

    if (portal === 'client') {
      return [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'projects', label: 'My Projects', icon: 'folder' },
        { id: 'calendar', label: 'Shoot Calendar', icon: 'calendar' },
        { id: 'approvals', label: 'Content & Approvals', icon: 'checkCircle', badge: pendingCount },
        { id: 'documents', label: 'Documents & Briefs', icon: 'file' },
        { id: 'billing', label: 'Billing', icon: 'receipt' },
        { id: 'refer', label: 'Refer a Business', icon: 'userPlus' },
        { id: 'chat', label: 'Chat with Team', icon: 'message' },
      ];
    }

    if (portal === 'team') {
      const info = getTeamMemberInfo();
      const acc = (sessionEmail && ACCOUNTS[sessionEmail]) || {};
      const customPerms = (info.record && info.record.customPermissions) || acc.customPermissions || [];
      if (info.workMode === 'Custom') {
        const items = [
          { id: 'home', label: 'Home', icon: 'home' },
          { id: 'tasks', label: 'My Tasks', icon: 'checkSquare', badge: openTasks },
          { id: 'attendance', label: 'Attendance & Leave', icon: 'clock' },
        ];
        ADMIN_PERM_OPTIONS.forEach((opt) => {
          if (customPerms.includes(opt.id)) {
            items.push({ id: `adm:${opt.id}`, label: opt.label, icon: opt.icon });
          }
        });
        items.push({ id: 'reports', label: 'Daily Reports', icon: 'chart' });
        return items;
      }
      const items = [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'tasks', label: 'My Tasks', icon: 'checkSquare', badge: openTasks },
        { id: 'updates', label: 'Client Updates', icon: 'message' },
        { id: 'calendar', label: 'Shoots & Briefs', icon: 'calendar' },
        { id: 'attendance', label: 'Attendance & Leave', icon: 'clock' },
      ];
      if (info.isScriptWriter) {
        items.push({ id: 'notepad', label: 'Notepad', icon: 'file' });
      } else {
        items.push({ id: 'equipment', label: 'Equipment', icon: 'camera' });
      }
      items.push({ id: 'reports', label: 'Daily Reports', icon: 'chart' });
      return items;
    }

    return [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'clients', label: 'Clients & Leads', icon: 'users' },
      { id: 'team', label: 'Team & Leave', icon: 'users' },
      { id: 'projects', label: 'Projects', icon: 'folder' },
      { id: 'mapping', label: 'Mapping', icon: 'grid' },
      { id: 'equipment', label: 'Equipment', icon: 'camera' },
      { id: 'invoices', label: 'Finance', icon: 'receipt' },
      { id: 'analytics', label: 'Analytics & Roles', icon: 'shield' },
    ];
  }

  /* ---------- Render Client Portal (strictly scoped to client's own data!) ---------- */
  function renderClient() {
    const page = activePages.client;
    const p = state.clientProfile;
    const myProjects = state.projects.filter((x) => x.client === p.company);
    const primaryProject = myProjects[0] || state.projects[0];
    const myShoots = state.shoots.filter((s) => s.client === p.company);
    const nextShoot = myShoots[0] || state.shoots[0];
    const myDelivs = state.deliverables.filter((d) => d.client === p.company);
    const pending = myDelivs.filter((d) => d.status === 'pending');
    const featured = pending[0] || myDelivs[0];
    const latestMsg = state.chat[state.chat.length - 1];
    const myInvoices = state.invoices.filter((i) => i.client === p.company);
    const myBriefs = state.briefs.filter((b) => b.client === p.company);

    if (page === 'home') {
      return `
        <div class="stack-lg view-enter">
          <section class="hero">
            <div class="hero-glow"></div>
            <div class="hero-content">
              <div>
                <h1>${getTimeGreeting()},<br/>${esc(p.name)}!</h1>
                <p>Here's what's happening with ${esc(p.company)} this week.</p>
              </div>
            </div>
            <span class="hero-package-label">${esc(p.packageName)}</span>
          </section>

          <section class="grid-3">
            <button class="card card-hover kpi-card" data-nav="calendar">
              <div class="kpi-icon">${ico('calendar')}</div>
              <div>
                <p class="kpi-label">Next Shoot</p>
                <p class="kpi-value">${nextShoot ? esc(nextShoot.dateLabel) : 'No Shoot'}</p>
                <span class="kpi-link">View Details ${ico('arrowRight')}</span>
              </div>
            </button>
            <button class="card card-hover kpi-card" data-nav="projects">
              <div class="kpi-icon">${ico('folder')}</div>
              <div>
                <p class="kpi-label">Active Projects</p>
                <p class="kpi-value">${myProjects.length}</p>
                <span class="kpi-link">View Projects ${ico('arrowRight')}</span>
              </div>
            </button>
            <button class="card card-hover kpi-card" data-nav="approvals">
              <div class="kpi-icon">${ico('checkCircle')}</div>
              <div>
                <p class="kpi-label">Pending Approvals</p>
                <p class="kpi-value">${pending.length}</p>
                <span class="kpi-link emerald">${pending.length ? 'Review Now' : 'All Clear'} ${ico('arrowRight')}</span>
              </div>
            </button>
          </section>

          <section class="grid-12">
            <div class="card col-7">
              <div class="card-head">
                <h2 class="card-title">Upcoming Shoot</h2>
                <button class="text-link-emerald" data-nav="calendar">View Calendar ${ico('arrowRight')}</button>
              </div>
              ${
                nextShoot
                  ? `<div class="shoot-preview">
                      <div class="shoot-meta">
                        <h3>${esc(nextShoot.title)}</h3>
                        <div class="meta-line">${ico('calendar')} ${esc(nextShoot.dateLabel)} | 10:00 AM</div>
                        <div class="meta-line">${ico('pin')} ${esc(nextShoot.location)}</div>
                        <div style="margin-top:12px"><span class="badge badge-green">${esc(nextShoot.status)}</span></div>
                      </div>
                    </div>`
                  : `<p style="margin:0;font-size:13.5px;color:#788B83">No shoots scheduled yet.</p>`
              }
            </div>

            <div class="card col-5" style="display:flex;flex-direction:column">
              <div class="card-head">
                <h2 class="card-title">Project Progress</h2>
                <button class="text-link" data-nav="projects">View All ${ico('arrowRight')}</button>
              </div>
              ${
                primaryProject
                  ? `<div class="progress-wrap">
                      ${ringHTML(primaryProject.progress)}
                      <div>
                        <strong style="font-size:15px">${esc(primaryProject.name)}</strong>
                        <div class="meta-line" style="margin-top:6px"><i class="dot"></i> ${esc(primaryProject.status)}</div>
                        <div style="margin-top:6px;font-size:12px;color:#586D64">Next: ${esc(primaryProject.nextMilestone)}</div>
                      </div>
                    </div>`
                  : `<p style="margin:0;font-size:13.5px;color:#788B83">No projects assigned yet.</p>`
              }
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <h2 class="card-title">Content for Approval</h2>
              <button class="text-link" data-nav="approvals">View All ${ico('arrowRight')}</button>
            </div>
            ${
              featured
                ? `<div class="review-row">
                    <button class="video-thumb-btn video-thumb-abstract" data-preview="${esc(featured.id)}" aria-label="Preview ${esc(featured.title)}">
                      <div class="video-overlay"><div class="play-circle"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>
                      ${featured.duration ? `<span class="duration-tag">${esc(featured.duration)}</span>` : ''}
                    </button>
                    <div class="review-body">
                      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                        <h3>${esc(featured.title)}</h3>
                        ${featured.status === 'approved' ? '<span class="badge badge-green">Approved</span>' : ''}
                        ${featured.status === 'changes_requested' ? `<span class="badge badge-amber">${esc(featured.editType || 'Changes Sent')}</span>` : ''}
                      </div>
                      <p>
                        ${
                          featured.status === 'pending'
                            ? 'Let us know your feedback or request a specific edit type.'
                            : featured.status === 'approved'
                              ? 'Approved! Ready for final export and publishing.'
                              : `Notes logged: "${esc(featured.feedback)}"`
                        }
                      </p>
                      <div class="btn-row">
                        <button class="btn-cream" data-approve="${esc(featured.id)}" ${featured.status === 'approved' ? 'disabled' : ''}>
                          ${featured.status === 'approved' ? 'Approved' : 'Approve'}
                        </button>
                        <button class="btn-outline" data-feedback="${esc(featured.id)}">Request Revision</button>
                      </div>
                    </div>
                  </div>`
                : `<p style="margin:0;font-size:13.5px;color:#788B83">No deliverables pending review.</p>`
            }
          </section>

          <section class="card">
            <div class="card-head">
              <h2 class="card-title">${ico('message')} Contact Your Team</h2>
              <button class="text-link" data-nav="chat">View Chat ${ico('arrowRight')}</button>
            </div>
            <button class="inner-row" data-nav="chat">
              <div class="lbg-logo-circle sm"><span class="lbg-logo-text">L<span class="accent">B</span>G</span></div>
              <div style="flex:1;min-width:0">
                <div style="font-size:13.5px;color:#1E3932;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${latestMsg ? esc(latestMsg.text) : 'No messages yet. Start a conversation.'}</div>
                <div style="font-size:11px;color:#586D64;margin-top:3px">${latestMsg ? `${esc(latestMsg.author)} · ${esc(latestMsg.time)}` : 'Team Chat'}</div>
              </div>
              <span class="badge badge-green">Reply</span>
            </button>
          </section>
        </div>
      `;
    }

    if (page === 'projects') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">My Projects</h1>
          <div class="card" style="background:linear-gradient(135deg,#FFFFFF,#EDF5F0);border-color:#D6E7DE">
            <span class="badge badge-green">Active Package</span>
            <h2 style="margin:10px 0 4px;font-size:20px;color:#00704A">${esc(p.packageName)}</h2>
            <p style="margin:0;font-size:13.5px;color:#586D64">${esc(p.packageDetails)} · Renews ${esc(p.renewalDate)}</p>
          </div>
          <div class="grid-2">
            ${myProjects
              .map(
                (pr) => `
              <div class="card card-hover">
                <div style="display:flex;justify-content:space-between;gap:14px;align-items:flex-start">
                  <div>
                    <span class="badge badge-green"><i class="dot"></i> ${esc(pr.status)}</span>
                    <h3 style="margin:12px 0 4px;font-size:18px">${esc(pr.name)}</h3>
                    <p style="margin:0;font-size:12.5px;color:#586D64">Lead: ${esc(pr.lead)}</p>
                  </div>
                  ${ringHTML(pr.progress, true)}
                </div>
                <div class="grid-2" style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);font-size:12px">
                  <div><span style="color:#788B83;display:block">Next Milestone</span><strong style="color:#1E3932;margin-top:3px;display:block">${esc(pr.nextMilestone)}</strong></div>
                  <div><span style="color:#788B83;display:block">Due Date</span><strong style="color:#1E3932;margin-top:3px;display:block">${esc(pr.dueDate)}</strong></div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    if (page === 'calendar') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Shoot Calendar</h1>
          <div class="cal-layout">
            ${renderMiniCalendar(myShoots)}
            <div class="list-stack">
              <div class="card">
                <div class="card-head" style="margin-bottom:10px">
                  <h2 class="card-title">${ico('pin')} Set Location & Google Map</h2>
                  <span style="font-size:12px;color:#586D64">Reviewed by Admin before team sees it</span>
                </div>
                <form id="client-setloc-form" class="list-stack" style="margin-bottom:14px">
                  <div class="gmap-search-wrap">
                    <input id="setloc-address" class="input" required placeholder="Search places, landmarks, or paste Google Maps link..." autocomplete="off" />
                    <div id="setloc-suggest" class="gmap-suggest-list hidden"></div>
                  </div>
                  <div class="grid-2" style="gap:10px">
                    <input id="setloc-label" class="input" required placeholder="Destination name (e.g. Studio A)" />
                    <button type="submit" class="btn-cream btn-sm">Set Map Location</button>
                  </div>
                </form>
                <div id="setloc-live-preview" style="margin-bottom:14px">
                  ${renderSkinnedMap('Search or pick a place', 'Hyderabad, Telangana', false)}
                </div>
                <div class="list-stack">
                  ${(() => {
                    const mine = (state.setLocations || []).filter((l) => l.client === p.company);
                    if (!mine.length) return '';
                    return mine
                      .map(
                        (l) => `
                      <div class="card" style="padding:14px;background:#F7FAF8">
                        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
                          <strong style="font-size:14px">${esc(l.label)}</strong>
                          <span class="badge ${l.status === 'Approved' ? 'badge-green' : l.status === 'Rejected' ? 'badge-red' : 'badge-amber'}">${l.status === 'Pending' ? 'Pending Admin Review' : esc(l.status)}</span>
                        </div>
                        ${renderSkinnedMap(l.label, l.address, false)}
                      </div>`
                      )
                      .join('');
                  })()}
                </div>
              </div>
              ${myShoots
                .map(
                  (s) => `
                <div class="card card-hover" style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
                  <div class="date-chip"><strong>${esc(s.dayNum)}</strong><span>${esc(s.monthShort)}</span></div>
                  <div style="flex:1;min-width:200px">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                      <strong style="font-size:15.5px">${esc(s.title)}</strong>
                    </div>
                    <p style="margin:4px 0 0;font-size:12.5px;color:#586D64">${esc(s.timeRange)} · ${esc(s.location)}</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    ${
                      s.requestedDateLabel
                        ? `<button type="button" class="btn-outline btn-sm btn-hold-cancel" data-hold-cancel="${esc(s.id)}" title="Press and hold to cancel date request"><span>Date Requested</span></button>`
                        : `<button class="${mappingShootId === s.id ? 'btn-cream' : 'btn-outline'} btn-sm" data-reschedule="${esc(s.id)}">${mappingShootId === s.id ? 'Cancel Mapping' : 'Re schedule my dates'}</button>`
                    }
                    <button class="btn-outline btn-sm" data-toast="Call sheet downloaded|${esc(s.title)} saved.">${ico('download')} Call Sheet</button>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
          <div class="card">
            <div class="card-head" style="margin-bottom:10px">
              <h2 class="card-title">On-Set Crew Attendance</h2>
              <span style="font-size:12px;color:#586D64">Marked by client only</span>
            </div>
            <div class="divider-list">
              ${(() => {
                const onSetCrew = state.team.filter((m) => m.workMode === 'On Set');
                if (!onSetCrew.length) return '<p style="margin:0;font-size:13px;color:#788B83">No on-set crew assigned yet.</p>';
                return onSetCrew
                  .map((m) => {
                    const rec = (state.onSetAttendance || {})[m.name];
                    const attStatus = rec ? rec.status : 'Not Marked';
                    return `
                    <div class="divider-row" style="flex-wrap:wrap;gap:12px">
                      <div style="display:flex;align-items:center;gap:12px">
                        <div class="avatar" style="width:38px;height:38px;background:#E8F2ED;border-radius:10px">${esc(m.initials)}</div>
                        <div>
                          <strong style="font-size:14px">${esc(m.name)}</strong>
                          <div style="font-size:12px;color:#586D64">${esc(m.role)} · On Set${rec ? ` · Marked ${esc(rec.markedAt)}` : ''}</div>
                        </div>
                      </div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        <span class="badge ${attStatus === 'Present' ? 'badge-green' : attStatus === 'Absent' ? 'badge-red' : 'badge-muted'}">${esc(attStatus)}</span>
                        <button type="button" class="${attStatus === 'Present' ? 'btn-cream' : 'btn-outline'} btn-sm" data-client-mark-att="${esc(m.name)}|Present">Present</button>
                        <button type="button" class="btn-outline btn-sm" data-client-mark-att="${esc(m.name)}|Absent">Absent</button>
                      </div>
                    </div>`;
                  })
                  .join('');
              })()}
            </div>
          </div>
        </div>
      `;
    }

    if (page === 'approvals') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Content & Approvals</h1>
          <div class="grid-3">
            ${myDelivs
              .map(
                (d) => `
              <div class="card card-hover deliv-card">
                <button class="deliv-thumb video-thumb-abstract" data-preview="${esc(d.id)}" aria-label="Preview ${esc(d.title)}">
                  <div class="video-overlay"><div class="play-circle"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>
                </button>
                <div class="deliv-body">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                    <strong style="font-size:14px">${esc(d.title)}</strong>
                    <span class="badge ${d.status === 'approved' ? 'badge-green' : d.status === 'changes_requested' ? 'badge-amber' : 'badge-muted'}">
                      ${d.status === 'approved' ? 'Approved' : d.status === 'changes_requested' ? esc(d.editType || 'Revision') : 'Pending'}
                    </span>
                  </div>
                  <p style="margin:5px 0 0;font-size:12px;color:#788B83">${esc(d.type)} · ${esc(d.version)} · ${esc(d.submittedAt)}</p>
                  ${d.feedback ? `<p style="margin:10px 0 0;padding:8px 10px;border-radius:9px;background:#FEF3C7;color:#92400E;font-size:11.5px">"${esc(d.feedback)}"</p>` : ''}
                  <div class="btn-row" style="margin-top:auto;padding-top:16px">
                    <button class="btn-cream btn-sm" style="flex:1" data-approve="${esc(d.id)}" ${d.status === 'approved' ? 'disabled' : ''}>${d.status === 'approved' ? 'Approved' : 'Approve'}</button>
                    <button class="btn-outline btn-sm" style="flex:1" data-feedback="${esc(d.id)}">Revision</button>
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    if (page === 'documents') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Documents & Creative Briefs</h1>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Share a Reference or Note with Team</h2>
            <form id="share-ref-form" class="grid-3">
              <input id="ref-title-input" class="input" required placeholder="Title (e.g. Inspiration Reel)" />
              <input id="ref-notes-input" class="input" required placeholder="Paste link or short note" />
              <button type="submit" class="btn-cream btn-sm">Share with Team</button>
            </form>
          </div>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Scripts & Briefs</h2>
            <div class="list-stack">
              ${myBriefs
                .map(
                  (b) => `
                <div class="inner-row" style="flex-direction:column;align-items:flex-start;gap:4px">
                  <strong style="font-size:14px">${esc(b.title)}</strong>
                  <span style="font-size:12.5px;color:#586D64">${esc(b.notes)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>
          <div class="card divider-list">
            ${state.documents
              .map(
                (doc) => `
              <div class="divider-row">
                <div style="display:flex;align-items:center;gap:12px">
                  <div class="kpi-icon" style="width:40px;height:40px">${ico('file')}</div>
                  <div>
                    <strong style="font-size:14px">${esc(doc.title)}</strong>
                    <div style="font-size:12px;color:#788B83;margin-top:2px">${esc(doc.category)} · ${esc(doc.size)} · Updated ${esc(doc.updatedAt)}</div>
                  </div>
                </div>
                <button class="btn-outline btn-sm" data-toast="Downloading file|${esc(doc.title)}">${ico('download')} Download</button>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    const getInvoiceTotals = (inv) => {
      const payments = Array.isArray(inv.payments) ? inv.payments : [];
      const paid = payments.reduce((sum, x) => sum + Number(x.amount || 0), 0);
      const remaining = Math.max(0, Number(inv.amount || 0) - paid);
      return { payments, paid, remaining };
    };

    if (page === 'billing') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Billing & Payments</h1>
          <div class="list-stack">
            ${myInvoices
              .map((inv) => {
                const { remaining } = getInvoiceTotals(inv);
                return `
                <button type="button" class="card card-hover billing-tile" data-open-invoice="${esc(inv.id)}">
                  <div>
                    <strong style="font-size:15px;color:#1E3932">${esc(inv.id)} — ${esc(inv.description)}</strong>
                    <div style="font-size:12px;color:#788B83;margin-top:4px">Due ${esc(inv.dueDate)} · Click to view partial payments & pay</div>
                  </div>
                  <div style="text-align:right">
                    <span style="display:block;font-size:11px;color:#788B83;text-transform:uppercase;letter-spacing:.04em">${remaining > 0 ? 'To be paid' : 'Status'}</span>
                    <strong class="tabular-nums" style="font-size:18px;color:#00704A">${remaining > 0 ? `₹${remaining.toLocaleString('en-IN')}` : 'Paid'}</strong>
                  </div>
                </button>`;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    if (page === 'refer') {
      return `
        <div class="view-enter">
          <div class="card" style="padding:30px">
            <div style="display:flex;gap:16px;align-items:flex-start">
              <div class="kpi-icon" style="width:48px;height:48px">${ico('gift')}</div>
              <div>
                <h1 style="margin:0;font-size:24px">Refer a Business</h1>
                <p style="margin:6px 0 0;font-size:14px;color:#586D64;max-width:560px">
                  Earn <strong style="color:#00704A">₹10,000 credit</strong> on your next invoice for every brand you refer to Local Brand Gurus.
                </p>
              </div>
            </div>
            <form id="refer-form" class="grid-3" style="margin-top:22px">
              <input id="ref-name" class="input" required placeholder="Business / Founder Name" />
              <input id="ref-contact" class="input" placeholder="Email or Phone" />
              <button class="btn-cream" type="submit">Send Referral</button>
            </form>
          </div>
        </div>
      `;
    }

    return `
      <div class="card chat-card view-enter">
        <div class="chat-head" style="justify-content:space-between">
          <div style="display:flex;align-items:center;gap:12px">
            <div class="lbg-logo-circle sm"><span class="lbg-logo-text">L<span class="accent">B</span>G</span></div>
            <div>
              <strong style="font-size:14px;display:block">LBG Production Team</strong>
              <span style="font-size:12px;color:#00704A;font-weight:600"><i class="dot" style="margin-right:4px"></i> Online — replies in ~15 mins</span>
            </div>
          </div>
          <button type="button" class="btn-cream btn-sm" data-open-chat-members>${ico('users')} Members</button>
        </div>
        <div class="chat-messages" id="chat-messages">
          ${state.chat
            .map(
              (m) => `
            <div class="bubble-wrap ${m.sender}">
              <div class="bubble ${m.isRed ? 'red' : m.sender}">${esc(m.text)}</div>
              <span class="bubble-meta">${esc(m.author)} · ${esc(m.time)}</span>
            </div>`
            )
            .join('')}
        </div>
        ${
          state.chatEnded
            ? `<div style="padding:14px 18px;border-top:1px solid var(--border);text-align:center;font-size:13px;font-weight:600;color:#B91C1C;background:#FEF2F2;border-radius:0 0 18px 18px">This chat is ended here.</div>`
            : `<form id="chat-form" class="chat-form">
                 <input id="chat-input" class="input" placeholder="Write a message to your LBG team..." autocomplete="off" />
                 <button class="btn-cream" style="padding:0 16px" type="submit" aria-label="Send">${ico('arrowRight')}</button>
               </form>`
        }
      </div>
    `;
  }

  const TEAM_STATUS_OPTIONS = [
    { id: 'Available', color: '#00704A' },
    { id: 'Busy', color: '#DC2626' },
    { id: 'Home', color: '#0284C7' },
    { id: 'Holiday', color: '#D97706' },
  ];

  const getTeamStatusBadgeCls = (st) => {
    const s = String(st || '').toLowerCase();
    if (s === 'busy') return 'badge-red';
    if (s === 'holiday') return 'badge-amber';
    if (s === 'home') return 'badge-sky';
    return 'badge-green';
  };

  const renderMyStatusBar = () => {
    const me = (sessionEmail && ACCOUNTS[sessionEmail]) || {};
    const rec = state.team.find((m) => (m.email && m.email === sessionEmail) || m.name === me.name);
    const current = (rec && rec.status) || 'Available';
    return `
      <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px">
        <div style="display:flex;align-items:center;gap:8px">
          <strong style="font-size:13.5px;color:#1E3932">My Status</strong>
          <span class="badge ${getTeamStatusBadgeCls(current)}">${esc(current)}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${TEAM_STATUS_OPTIONS.map(
            (opt) => `
            <button type="button" class="${current === opt.id ? 'btn-cream' : 'btn-outline'} btn-sm" data-set-my-status="${opt.id}" style="display:inline-flex;align-items:center;gap:6px">
              <span style="width:7px;height:7px;border-radius:50%;background:${current === opt.id ? '#FFFFFF' : opt.color};display:inline-block"></span>
              ${opt.id}
            </button>`
          ).join('')}
        </div>
      </div>`;
  };

  function attachHoldCommit(el, onCommit, hintText = 'Press & hold to confirm') {
    if (!el || el._holdBound) return;
    el._holdBound = true;
    el.classList.add('hold-del-btn');
    let timer = null;
    let done = false;
    const start = (e) => {
      if (e.type === 'mousedown' && e.button !== 0) return;
      e.stopPropagation();
      done = false;
      el.classList.add('holding');
      clearTimeout(timer);
      timer = setTimeout(() => {
        done = true;
        el.classList.remove('holding');
        onCommit();
      }, 900);
    };
    const cancel = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
        if (!done && el.classList.contains('holding')) {
          showToast('Hold to confirm', hintText);
        }
      }
      el.classList.remove('holding');
    };
    el.addEventListener('mousedown', start);
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('mouseup', cancel);
    el.addEventListener('mouseleave', cancel);
    el.addEventListener('touchend', cancel);
    el.addEventListener('touchcancel', cancel);
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  }

  /* ---------- Render Team Portal ---------- */
  function renderTeam() {
    const page = activePages.team;
    if (page && page.startsWith('adm:')) {
      const targetAdmPage = page.slice(4);
      const prevAdm = activePages.admin;
      activePages.admin = targetAdmPage;
      const html = renderAdmin();
      activePages.admin = prevAdm;
      return html;
    }
    const activeClients = state.clients.filter((c) => c.status === 'Active').length;
    const nextShoot = state.shoots[0];
    const latestUpdate = state.clientUpdates[0];

    if (page === 'home') {
      return `
        <div class="stack-lg view-enter">
          <section class="hero">
            <div class="hero-glow"></div>
            <div class="hero-content">
              <div>
                <h1>${getTimeGreeting()}, ${esc((ACCOUNTS[sessionEmail] && ACCOUNTS[sessionEmail].name) || 'Team')}!</h1>
                <p>Let's make it happen.</p>
              </div>
              <div class="btn-row">
                <button class="btn-outline" data-open-upload>${ico('upload')} Upload Deliverable</button>
                <button class="btn-cream" data-open-task>${ico('plus')} New Task</button>
              </div>
            </div>
          </section>

          ${renderMyStatusBar()}

          <section class="grid-3">
            <button class="card card-hover kpi-card center" data-nav="tasks">
              <div class="kpi-icon">${ico('checkSquare')}</div>
              <div>
                <p class="kpi-label">My Tasks</p>
                <p class="kpi-value">${state.tasks.length}</p>
              </div>
            </button>
            <div class="card kpi-card center">
              <div class="kpi-icon">${ico('users')}</div>
              <div>
                <p class="kpi-label">Assigned Clients</p>
                <p class="kpi-value">${activeClients}</p>
              </div>
            </div>
            <button class="card card-hover kpi-card center" data-nav="calendar">
              <div class="kpi-icon">${ico('checkCircle')}</div>
              <div>
                <p class="kpi-label">This Week's Shoots</p>
                <p class="kpi-value">${state.shoots.length}</p>
              </div>
            </button>
          </section>

          <section class="grid-12">
            <div class="card col-7">
              <div class="card-head">
                <h2 class="card-title">Today's Tasks</h2>
                <button class="text-link" data-nav="tasks">View All ${ico('arrowRight')}</button>
              </div>
              <div class="list-stack">
                ${
                  state.tasks.length
                    ? state.tasks
                        .slice(0, 5)
                        .map((t) => {
                          const done = t.status === 'done';
                          return `
                          <button class="inner-row" data-toggle-task="${esc(t.id)}">
                            <span class="check-circle ${done ? 'done' : ''}">${done ? ico('check') : ''}</span>
                            <span class="task-title ${done ? 'done' : ''}">${esc(t.title)}</span>
                            <span class="badge ${t.priority === 'High' ? 'badge-green' : 'badge-muted'}">${esc(t.due)}</span>
                          </button>`;
                        })
                        .join('')
                    : `<p style="margin:0;font-size:13.5px;color:#788B83">No tasks assigned yet.</p>`
                }
              </div>
            </div>

            <div class="col-5" style="display:flex;flex-direction:column;gap:16px">
              <div class="card">
                <div class="card-head">
                  <h2 class="card-title">Shoot Calendar</h2>
                  <button class="text-link" data-nav="calendar">View All ${ico('arrowRight')}</button>
                </div>
                ${
                  nextShoot
                    ? `<div class="inner-row">
                        <div class="date-chip"><strong>${esc(nextShoot.dayNum)}</strong><span>${esc(nextShoot.monthShort)}</span></div>
                        <div style="flex:1;min-width:0">
                          <strong style="font-size:14px;display:block">${esc(nextShoot.client)} Shoot</strong>
                          <span style="font-size:11.5px;color:#586D64;display:inline-flex;align-items:center;gap:5px;margin-top:4px"><i class="dot"></i>${esc(nextShoot.timeRange)}</span>
                        </div>
                      </div>`
                    : `<p style="margin:0;font-size:13.5px;color:#788B83">No shoots scheduled yet.</p>`
                }
              </div>

              <div class="card" style="flex:1">
                <div class="card-head">
                  <h2 class="card-title" style="font-size:15px">Latest Client Update</h2>
                  <span style="font-size:11px;color:#788B83">${latestUpdate ? esc(latestUpdate.timeAgo) : ''}</span>
                </div>
                <button class="inner-row" data-nav="updates">
                  <div class="lbg-logo-circle sm"><span class="lbg-logo-text">L<span class="accent">B</span>G</span></div>
                  <span style="font-size:12.5px;color:#1E3932;line-height:1.45">${latestUpdate ? esc(latestUpdate.message) : 'No client updates yet.'}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    if (page === 'tasks') {
      const cols = [
        { id: 'todo', label: 'To Do', dot: 'muted' },
        { id: 'in_progress', label: 'In Progress', dot: 'amber' },
        { id: 'done', label: 'Done', dot: '' },
      ];
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
            <h1 style="margin:0;font-size:26px">My Tasks</h1>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <div class="seg-toggle">
                <button class="seg-btn ${taskView === 'board' ? 'active' : ''}" data-task-view="board">${ico('grid')} Board</button>
                <button class="seg-btn ${taskView === 'list' ? 'active' : ''}" data-task-view="list">${ico('list')} List</button>
              </div>
              <button class="btn-outline btn-sm" data-open-upload>${ico('upload')} Upload Cut</button>
              <button class="btn-cream btn-sm" data-open-task>${ico('plus')} Add Task</button>
            </div>
          </div>

          ${
            taskView === 'board'
              ? `<div class="grid-3">
                  ${cols
                    .map((col) => {
                      const items = state.tasks.filter((t) => t.status === col.id);
                      return `
                      <div class="card">
                        <div class="card-head" style="margin-bottom:12px">
                          <span style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600"><i class="dot ${col.dot}"></i>${col.label}</span>
                          <span style="font-size:12px;color:#788B83">${items.length}</span>
                        </div>
                        <div class="kanban-col">
                          ${items
                            .map(
                              (t) => `
                            <div class="kanban-card">
                              <div style="display:flex;justify-content:space-between;align-items:center">
                                <span class="badge badge-green" style="font-size:10px;padding:2px 8px">${esc(t.category)}</span>
                                <span style="font-size:11px;color:#788B83">${esc(t.due)}</span>
                              </div>
                              <p>${esc(t.title)}</p>
                              <span style="font-size:11.5px;color:#586D64">${esc(t.client)} · ${esc(t.assignee)}</span>
                              <div class="kanban-actions">
                                ${cols
                                  .filter((c) => c.id !== t.status)
                                  .map((c) => `<button class="chip-btn" data-move-task="${esc(t.id)}|${c.id}">→ ${c.label}</button>`)
                                  .join('')}
                              </div>
                            </div>`
                            )
                            .join('')}
                        </div>
                      </div>`;
                    })
                    .join('')}
                </div>`
              : `<div class="card divider-list">
                  ${state.tasks
                    .map((t) => {
                      const done = t.status === 'done';
                      return `
                      <div class="divider-row">
                        <button style="display:inline-flex;align-items:center;gap:12px;flex:1;text-align:left" data-toggle-task="${esc(t.id)}">
                          <span class="check-circle ${done ? 'done' : ''}">${done ? ico('check') : ''}</span>
                          <span class="task-title ${done ? 'done' : ''}">${esc(t.title)}</span>
                        </button>
                        <div style="display:flex;align-items:center;gap:10px;font-size:12px;color:#586D64">
                          <span>${esc(t.client)}</span>
                          <span class="badge badge-muted">${esc(t.due)}</span>
                        </div>
                      </div>`;
                    })
                    .join('')}
                </div>`
          }
        </div>
      `;
    }

    if (page === 'updates') {
      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Client Chat & Feedback</h1>
          <div class="card chat-card" style="height:400px">
            <div class="chat-head" style="justify-content:space-between">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="lbg-logo-circle sm"><span class="lbg-logo-text">L<span class="accent">B</span>G</span></div>
                <div>
                  <strong style="font-size:14px;display:block">Group Chat — ${esc(state.clientProfile.company)} (${esc(state.clientProfile.name)})</strong>
                  <span style="font-size:12px;color:#00704A;font-weight:600">Replies sync instantly to the Client Portal</span>
                </div>
              </div>
              <button type="button" class="btn-cream btn-sm" data-open-chat-members>${ico('users')} Members</button>
            </div>
            <div class="chat-messages" id="team-chat-messages">
              ${state.chat
                .map(
                  (m) => `
                <div class="bubble-wrap ${m.sender === 'team' ? 'client' : 'team'}">
                  <div class="bubble ${m.isRed ? 'red' : (m.sender === 'team' ? 'client' : 'team')}">${esc(m.text)}</div>
                  <span class="bubble-meta">${esc(m.author)} · ${esc(m.time)}</span>
                </div>`
                )
                .join('')}
            </div>
            ${
              state.chatEnded
                ? `<div style="padding:14px 18px;border-top:1px solid var(--border);text-align:center;font-size:13px;font-weight:600;color:#B91C1C;background:#FEF2F2;border-radius:0 0 18px 18px">This chat is ended here.</div>`
                : `<form id="team-chat-form" class="chat-form">
                     <input id="team-chat-input" class="input" placeholder="Reply to ${esc(state.clientProfile.name)}..." autocomplete="off" />
                     <button class="btn-cream" style="padding:0 16px" type="submit" aria-label="Send reply">${ico('arrowRight')}</button>
                   </form>`
            }
          </div>
          <div class="card divider-list">
            <h2 class="card-title" style="margin-bottom:8px">Recent Client Activity</h2>
            ${state.clientUpdates
              .map(
                (u) => `
              <div class="divider-row" style="justify-content:flex-start;align-items:flex-start">
                <div class="lbg-logo-circle sm"><span class="lbg-logo-text">L<span class="accent">B</span>G</span></div>
                <div style="flex:1">
                  <div style="display:flex;justify-content:space-between;gap:10px">
                    <strong style="font-size:14px">${esc(u.client)}</strong>
                    <span style="font-size:11px;color:#788B83">${esc(u.timeAgo)}</span>
                  </div>
                  <p style="margin:4px 0 0;font-size:13.5px;color:#586D64">${esc(u.message)}</p>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    if (page === 'calendar') {
      const me = (sessionEmail && ACCOUNTS[sessionEmail]) || {};
      const myGroups = (state.teamGroups || []).filter((g) => (g.members || []).includes(me.name));
      const allProjNamesFromMyGroups = new Set(myGroups.flatMap((g) => g.projects || []));
      const visibleProjects = myGroups.length
        ? state.projects.filter((pr) => allProjNamesFromMyGroups.has(pr.name) || pr.lead === me.name)
        : state.projects;
      const listProjects = visibleProjects.length ? visibleProjects : state.projects;
      const selectedProj = selectedTeamCalProjectId
        ? state.projects.find((pr) => pr.id === selectedTeamCalProjectId) || null
        : null;
      const calShoots = selectedProj
        ? state.shoots.filter((s) => s.client === selectedProj.client || (s.title || '').toLowerCase().includes((selectedProj.name || '').toLowerCase()))
        : state.shoots;
      const projBriefs = selectedProj
        ? state.briefs.filter((b) => b.client === selectedProj.client)
        : [];
      const projGroups = selectedProj
        ? (state.teamGroups || []).filter((g) => (g.projects || []).includes(selectedProj.name) || (g.clients || []).includes(selectedProj.client))
        : [];

      const rightCardHTML = selectedProj
        ? `
          <div id="team-proj-morph" class="card proj-morph-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap">
              <button type="button" class="btn-outline btn-sm" id="team-proj-back-btn">← All Projects</button>
              <span class="badge badge-green">${esc(selectedProj.status)}</span>
            </div>
            <h2 style="margin:0;font-size:20px;color:#1E3932">${esc(selectedProj.name)}</h2>
            <p style="margin:4px 0 14px;font-size:13px;color:#586D64">
              Client: <strong style="color:#1E3932">${esc(selectedProj.client)}</strong>
              ${projGroups.length ? ` · Teams: ${projGroups.map((g) => esc(g.name)).join(', ')}` : ''}
            </p>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
              <div class="bar-track" style="flex:1"><div class="bar-fill" style="width:${selectedProj.progress || 0}%"></div></div>
              <strong class="tabular-nums" style="font-size:12.5px">${selectedProj.progress || 0}%</strong>
            </div>
            <div class="grid-2" style="padding:12px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);font-size:12.5px;margin-bottom:14px">
              <div><span style="color:#788B83;display:block">Due Date</span><strong>${esc(selectedProj.dueDate || '—')}</strong></div>
              <div><span style="color:#788B83;display:block">Lead</span><strong>${esc(selectedProj.lead || '—')}</strong></div>
              ${selectedProj.videoCount ? `<div><span style="color:#788B83;display:block">Deliverables</span><strong>${selectedProj.videoCount} video${selectedProj.videoCount > 1 ? 's' : ''} (${esc(selectedProj.videoDuration || '00:45')})</strong></div>` : ''}
              ${selectedProj.timeline ? `<div><span style="color:#788B83;display:block">Timeline</span><strong>${esc(selectedProj.timeline)}</strong></div>` : ''}
            </div>
            <h3 style="margin:0 0 8px;font-size:13.5px;color:#1E3932">Project Shoots & Dates</h3>
            <div class="list-stack" style="margin-bottom:${projBriefs.length ? '14px' : '0'}">
              ${
                calShoots.length
                  ? calShoots
                      .map(
                        (s) => `
                      <div class="inner-row" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
                        <div style="display:flex;align-items:center;gap:10px">
                          <div class="date-chip"><strong>${esc(s.dayNum)}</strong><span>${esc(s.monthShort)}</span></div>
                          <div>
                            <strong style="font-size:13.5px;display:block">${esc(s.title)}</strong>
                            <span style="font-size:11.5px;color:#586D64">${esc(s.timeRange)} · ${esc(s.location)}${s.requestedDateLabel ? ` · Req: ${esc(s.requestedDateLabel)}` : ''}</span>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px">
                          <span class="badge ${s.requestedDateLabel ? 'badge-amber' : 'badge-green'}">${s.requestedDateLabel ? 'Reschedule' : esc(s.status)}</span>
                          ${s.requestedDateLabel ? `<button class="btn-cream btn-sm" data-approve-date="${esc(s.id)}">Approve</button>` : ''}
                        </div>
                      </div>`
                      )
                      .join('')
                  : '<p style="margin:0;font-size:12.5px;color:#788B83">No shoots scheduled for this project yet.</p>'
              }
            </div>
            <h3 style="margin:14px 0 8px;font-size:13.5px;color:#1E3932">${ico('pin')} Set Locations & Maps</h3>
            <div class="list-stack" style="margin-bottom:14px">
              ${(() => {
                const projLocs = (state.setLocations || []).filter((l) => l.status === 'Approved' && l.client === selectedProj.client);
                if (!projLocs.length) return '<p style="margin:0;font-size:12.5px;color:#788B83">No admin-approved set locations for this project yet.</p>';
                return projLocs
                  .map(
                    (l) => `
                  <div style="margin-bottom:4px">
                    ${renderSkinnedMap(l.label, l.address, false)}
                  </div>`
                  )
                  .join('');
              })()}
            </div>
            <h3 style="margin:0 0 8px;font-size:13.5px;color:#1E3932">Briefs & Scripts</h3>
            <div class="list-stack">
              ${
                projBriefs.length
                  ? projBriefs.map((b) => `<div class="inner-row" style="flex-direction:column;align-items:flex-start;gap:3px"><strong style="font-size:13px">${esc(b.title)}</strong><span style="font-size:12px;color:#586D64">${esc(b.notes)}</span></div>`).join('')
                  : '<p style="margin:0;font-size:12.5px;color:#788B83">No briefs or scripts attached yet.</p>'
              }
            </div>
          </div>`
        : `
          <div id="team-proj-morph" class="card proj-morph-card">
            <div class="card-head" style="margin-bottom:12px">
              <h2 class="card-title">Projects (${listProjects.length})</h2>
              <span style="font-size:12px;color:#586D64">Click any project for details</span>
            </div>
            <div class="list-stack">
              ${
                listProjects.length
                  ? listProjects
                      .map((pr) => {
                        const teams = (state.teamGroups || []).filter((g) => (g.projects || []).includes(pr.name)).map((g) => g.name);
                        return `
                        <button type="button" class="proj-pick-row" data-pick-team-proj="${esc(pr.id)}">
                          <div style="min-width:0">
                            <strong style="font-size:14px;display:block;color:#1E3932">${esc(pr.name)}</strong>
                            <span style="font-size:12px;color:#586D64">${esc(pr.client)}${teams.length ? ` · ${teams.join(', ')}` : ''} · Due ${esc(pr.dueDate || '—')}</span>
                          </div>
                          <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                            <span class="badge badge-green">${esc(pr.status)}</span>
                            <span style="color:#00704A;font-weight:700">→</span>
                          </div>
                        </button>`;
                      })
                      .join('')
                  : '<p style="margin:0;font-size:13px;color:#788B83">No projects assigned yet.</p>'
              }
            </div>
          </div>`;

      return `
        <div class="stack-lg view-enter">
          <h1 style="margin:0;font-size:26px">Shoots & Creative Briefs</h1>
          <div class="cal-layout">
            ${renderMiniCalendar(calShoots)}
            <div class="list-stack">
              ${rightCardHTML}
              ${
                !selectedProj && state.shoots.length
                  ? state.shoots
                      .map(
                        (s) => `
                      <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
                        <div class="date-chip"><strong>${esc(s.dayNum)}</strong><span>${esc(s.monthShort)}</span></div>
                        <div style="flex:1">
                          <strong>${esc(s.title)}</strong>
                          <p style="margin:4px 0 0;font-size:12.5px;color:#586D64">${esc(s.timeRange)} · ${esc(s.location)} · Crew: ${esc(s.crew.join(', '))}${s.requestedDateLabel ? ` · Requested: ${esc(s.requestedDateLabel)}` : ''}</p>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="badge ${s.requestedDateLabel ? 'badge-amber' : 'badge-green'}">${s.requestedDateLabel ? 'Reschedule Requested' : esc(s.status)}</span>
                          ${s.requestedDateLabel ? `<button class="btn-cream btn-sm" data-approve-date="${esc(s.id)}">Approve Date</button>` : ''}
                        </div>
                      </div>`
                      )
                      .join('')
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    }

    if (page === 'attendance') {
      const me = ACCOUNTS[sessionEmail] || {};
      const teamRec = state.team.find((m) => (m.email && m.email === sessionEmail) || m.name === me.name);
      const myWorkMode = (teamRec && teamRec.workMode) || me.workMode || 'Office';
      const isOnSet = myWorkMode === 'On Set';
      const clientAtt = (state.onSetAttendance || {})[me.name];
      return `
        <div class="stack-lg view-enter">
          ${renderMyStatusBar()}
          <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
            <div>
              <h1 style="margin:0;font-size:22px">Today's Attendance</h1>
              ${
                isOnSet
                  ? `<p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Category: <strong style="color:#1E3932">On Set</strong> · Status: ${
                      clientAtt
                        ? `<strong style="color:${clientAtt.status === 'Present' ? '#00704A' : '#B91C1C'}">${esc(clientAtt.status)}</strong> (marked by ${esc(clientAtt.markedBy)} at ${esc(clientAtt.markedAt)})`
                        : 'Awaiting client check-in'
                    }</p>`
                  : `<p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Category: <strong style="color:#1E3932">${esc(myWorkMode)}</strong> · Status: ${checkedIn ? 'Checked in since 9:42 AM' : 'Checked out'}</p>`
              }
            </div>
            ${
              isOnSet
                ? `<span class="badge ${clientAtt ? (clientAtt.status === 'Present' ? 'badge-green' : 'badge-red') : 'badge-amber'}">Marked by client only</span>`
                : `<button class="btn-cream btn-sm" id="checkin-btn">${checkedIn ? 'Check Out' : 'Check In'}</button>`
            }
          </div>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Request Leave</h2>
            <form id="leave-form" class="grid-3">
              <button type="button" id="leave-date-picker-btn" class="lbg-select-trigger" style="justify-content:space-between">
                <span id="leave-date-label" style="color:#788B83">Map leave date on calendar</span>
                ${ico('calendar')}
              </button>
              <input id="leave-dates" type="hidden" required />
              <input id="leave-reason" class="input" required placeholder="Reason" />
              <button type="submit" class="btn-outline">Submit Leave Request</button>
            </form>
          </div>
        </div>
      `;
    }

    if (page === 'equipment') return renderEquipmentGrid('Equipment Issue & Return');

    if (page === 'maps') {
      const approved = (state.setLocations || []).filter((l) => l.status === 'Approved');
      return `
        <div class="stack-lg view-enter">
          <div>
            <h1 style="margin:0;font-size:26px">${ico('pin')} Set Maps & Navigation</h1>
            <p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Admin-approved shoot locations ready for navigation.</p>
          </div>
          ${
            approved.length
              ? approved
                  .map(
                    (l) => `
                  <div class="card">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">
                      <strong style="font-size:16px">${esc(l.label)} <span style="font-weight:400;color:#788B83;font-size:12.5px">· ${esc(l.client)}</span></strong>
                      <span class="badge badge-green">Approved</span>
                    </div>
                    ${renderSkinnedMap(l.label, l.address, true)}
                  </div>`
                  )
                  .join('')
              : `<div class="card"><p style="margin:0;font-size:13.5px;color:#788B83">No approved set locations yet. Once a client submits an address and Admin approves it, it will appear here with turn-by-turn navigation.</p></div>`
          }
        </div>
      `;
    }

    if (page === 'notepad') {
      const notes = state.scriptNotes || [];
      return `
        <div class="stack-lg view-enter">
          <div>
            <h1 style="margin:0;font-size:26px">Script Writer Notepad</h1>
            <p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Write and save text, scenes, or dialogues. Synced instantly.</p>
          </div>
          <div class="card">
            <form id="script-note-form" class="list-stack">
              <div class="grid-3">
                <input id="sn-title" class="input" required placeholder="Title (e.g. Scene 1 – Gym Intro)" />
                <select id="sn-project" class="select">
                  <option value="">General (No Project)</option>
                  ${(state.projects || [])
                    .map((pr) => `<option value="${esc(pr.name)}">${esc(pr.name)} (${esc(pr.client)})</option>`)
                    .join('')}
                </select>
                <select id="sn-category" class="select">
                  <option value="Scene">Scene</option>
                  <option value="Dialogue">Dialogue</option>
                  <option value="Script Note">Script Note</option>
                </select>
              </div>
              <textarea id="sn-content" class="textarea" rows="6" required placeholder="Write your scene, dialogue, or script text here..."></textarea>
              <div style="display:flex;justify-content:flex-end">
                <button type="submit" class="btn-cream btn-sm">Save Note</button>
              </div>
            </form>
          </div>
          <div class="list-stack">
            ${
              notes.length
                ? notes
                    .map(
                      (n) => `
                    <div class="card">
                      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
                        <div>
                          <strong style="font-size:15px">${esc(n.title)}</strong>
                          <span style="font-size:11.5px;color:#788B83;margin-left:8px">${n.project ? `<strong style="color:#00704A">${esc(n.project)}</strong> · ` : ''}${esc(n.category)} · ${esc(n.author)} · ${esc(n.updatedAt)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <button type="button" class="btn-outline btn-sm" data-edit-note="${esc(n.id)}">Edit</button>
                          <button type="button" class="btn-outline btn-sm hold-del-btn" data-del-note="${esc(n.id)}" title="Press & hold to delete note"><span>Hold to Delete</span></button>
                        </div>
                      </div>
                      <p style="margin:0;font-size:13.5px;color:#1E3932;white-space:pre-wrap;line-height:1.55">${esc(n.content)}</p>
                    </div>`
                    )
                    .join('')
                : `<div class="card"><p style="margin:0;font-size:13.5px;color:#788B83">No saved scenes or dialogues yet.</p></div>`
            }
          </div>
        </div>
      `;
    }

    return `
      <div class="stack-lg view-enter">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:12px">Submit Daily Task Report</h2>
          <form id="daily-report-form" class="list-stack">
            <textarea id="dr-input" class="textarea" rows="3" required placeholder="What did you complete today?"></textarea>
            <div style="display:flex;justify-content:flex-end"><button type="submit" class="btn-cream btn-sm">Submit Report</button></div>
          </form>
        </div>
        <div class="card divider-list">
          ${state.dailyReports
            .map(
              (r) => `
            <div class="divider-row" style="flex-direction:column;align-items:flex-start;gap:4px">
              <strong style="font-size:13.5px">${esc(r.member)} <span style="color:#788B83;font-weight:400">· ${esc(r.date)}</span></strong>
              <span style="font-size:13px;color:#586D64">${esc(r.summary)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function getEquipmentSvgPath(item) {
    const n = (item.name || '').toLowerCase();
    if (n.includes('fx6')) return 'cameras/sony-fx6.svg';
    if (n.includes('fx3')) return 'cameras/sony-fx3.svg';
    if (n.includes('arri') || n.includes('alexa')) return 'cameras/arri-alexa-mini-lf.svg';
    if (n.includes('red') || n.includes('raptor')) return 'cameras/red-v-raptor-8k.svg';
    if (n.includes('a7')) return 'cameras/sony-a7-iv.svg';
    if (n.includes('r5') || n.includes('canon')) return 'cameras/canon-eos-r5.svg';
    if (item.category === 'Camera') return 'cameras/sony-fx6.svg';
    return 'cameras/sony-fx3.svg';
  }

  function renderEquipmentGrid(heading = 'Equipment Inventory') {
    const columns = [
      { id: 'Available', label: 'Available', dot: '' },
      { id: 'In Use', label: 'In Use', dot: 'amber' },
      { id: 'Maintenance', label: 'Maintenance', dot: 'muted' },
    ];
    return `
      <div class="stack-lg view-enter">
        <div>
          <h1 style="margin:0;font-size:26px">${heading}</h1>
          <p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Drag and drop any camera or gear between Available, In Use, and Maintenance.</p>
        </div>
        <div class="eq-board">
          ${columns
            .map((col) => {
              const items = state.equipment.filter((e) => e.status === col.id);
              return `
              <div class="card eq-col" data-eq-col="${col.id}">
                <div class="eq-col-head">
                  <span style="display:inline-flex;align-items:center;gap:8px"><i class="dot ${col.dot}"></i>${col.label}</span>
                  <span class="eq-col-count tabular-nums">${items.length}</span>
                </div>
                ${
                  items.length
                    ? items
                        .map(
                          (e) => `
                        <div class="eq-card" draggable="true" data-eq-drag="${esc(e.id)}">
                          <img class="eq-card-bg" src="${getEquipmentSvgPath(e)}" alt="" aria-hidden="true" />
                          <div style="display:flex;justify-content:space-between;align-items:center">
                            <span style="font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#788B83;font-weight:600">${esc(e.category)}</span>
                            <span style="font-size:11px;color:#788B83">${esc(e.serial)}</span>
                          </div>
                          <h3 style="margin:8px 0 3px;font-size:14px;color:#1E3932">${esc(e.name)}</h3>
                          <p style="margin:0;font-size:11.5px;color:#586D64">${e.assignedTo ? esc(e.assignedTo) : 'Drag to move status'}</p>
                        </div>`
                        )
                        .join('')
                    : `<div class="eq-empty">Drop equipment here</div>`
                }
              </div>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  /* ---------- Interactive SVG Revenue Chart ---------- */
  function renderRevenueChart() {
    const data = REVENUE_SERIES[revenueTimeframe];
    const W = 560, H = 220, padL = 42, padR = 20, padT = 18, padB = 34;
    const maxV = Math.ceil(Math.max(...data.map((d) => d.value)) * 1.15);
    const pts = data.map((d, i) => ({
      ...d,
      x: padL + (i / (data.length - 1)) * (W - padL - padR),
      y: padT + (1 - d.value / maxV) * (H - padT - padB),
    }));
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${H - padB} L ${pts[0].x.toFixed(1)} ${H - padB} Z`;
    const grids = Array.from({ length: 5 }, (_, i) => {
      const val = (maxV / 4) * i;
      const y = padT + (1 - val / maxV) * (H - padT - padB);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6ECE8" /><text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="#586D64" font-size="11">${val.toFixed(val % 1 === 0 ? 0 : 1)}L</text>`;
    }).join('');

    return `
      <div class="chart-wrap">
        <div id="chart-tooltip" class="chart-tooltip hidden"></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%" preserveAspectRatio="none">
          <defs>
            <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#00704A" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#00704A" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          ${grids}
          <path d="${areaPath}" fill="url(#revAreaGrad)" />
          <path d="${linePath}" fill="none" stroke="#00704A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
          ${pts
            .map(
              (p) => `
            <text x="${p.x}" y="${H - 10}" text-anchor="middle" fill="#586D64" font-size="11.5">${esc(p.label)}</text>
            <circle class="chart-point" cx="${p.x}" cy="${p.y}" r="5" fill="#00704A" stroke="#FFFFFF" stroke-width="2.2"
              data-label="${esc(p.label)}" data-val="₹${p.value}L" data-px="${((p.x / W) * 100).toFixed(1)}" data-py="${((p.y / H) * 100).toFixed(1)}" />`
            )
            .join('')}
        </svg>
      </div>
    `;
  }

  /* ---------- Render Admin & Operations Portal ---------- */
  function renderAdmin() {
    const page = activePages.admin;
    const totalClients = state.clients.length;
    const ongoing = state.projects.filter((p) => p.status !== 'Completed').length;
    const totalExpenses = state.expenses.reduce((s, e) => s + e.amount, 0);
    const totalInvoiced = state.invoices.reduce((s, i) => s + i.amount, 0);

    if (page === 'dashboard') {
      return `
        <div class="stack-lg view-enter">
          <section class="hero">
            <div class="hero-glow"></div>
            <div class="hero-content">
              <div>
                <h1>${getTimeGreeting()}, Neeraj!</h1>
                <p>Here's your business overview.</p>
              </div>
              <button class="btn-outline" id="download-report-btn">${ico('download')} Monthly Report (CSV)</button>
            </div>
          </section>

          <section class="grid-3">
            <button class="card card-hover kpi-card center" data-nav="clients">
              <div class="kpi-icon">${ico('users')}</div>
              <div>
                <p class="kpi-label">Total Clients</p>
                <p class="kpi-value">${totalClients}</p>
                <p class="kpi-trend">↑ 12%</p>
              </div>
            </button>
            <button class="card card-hover kpi-card center" data-nav="invoices">
              <div class="kpi-icon">${ico('trendUp')}</div>
              <div>
                <p class="kpi-label">Monthly Revenue</p>
                <p class="kpi-value">₹${(totalInvoiced / 100000).toFixed(1)}L</p>
                <p class="kpi-trend">↑ 18%</p>
              </div>
            </button>
            <button class="card card-hover kpi-card center" data-nav="projects">
              <div class="kpi-icon">${ico('folder')}</div>
              <div>
                <p class="kpi-label">Ongoing Projects</p>
                <p class="kpi-value">${ongoing}</p>
                <p class="kpi-sub">Net margin ₹${((totalInvoiced - totalExpenses) / 100000).toFixed(2)}L</p>
              </div>
            </button>
          </section>

          <section class="grid-12">
            <div class="card col-8">
              <div class="card-head">
                <h2 class="card-title">Revenue Overview</h2>
                <select id="rev-timeframe" class="select select-sm">
                  ${Object.keys(REVENUE_SERIES).map((k) => `<option value="${k}" ${revenueTimeframe === k ? 'selected' : ''}>${k}</option>`).join('')}
                </select>
              </div>
              ${renderRevenueChart()}
            </div>

            <div class="card col-4" style="display:flex;flex-direction:column">
              <h2 class="card-title" style="margin-bottom:16px">Quick Actions</h2>
              <div class="list-stack" style="flex:1;justify-content:space-between">
                <button class="quick-action" data-open-client><span class="quick-action-left">${ico('userPlus')} Onboard Client</span>${ico('chevronRight')}</button>
                <button class="quick-action" data-open-task><span class="quick-action-left">${ico('checkSquare')} Create Task</span>${ico('chevronRight')}</button>
                <button class="quick-action" data-nav="equipment"><span class="quick-action-left">${ico('camera')} Update Inventory</span>${ico('chevronRight')}</button>
                <button class="quick-action" id="qa-report-btn"><span class="quick-action-left">${ico('report')} Download Report</span>${ico('chevronRight')}</button>
              </div>
            </div>
          </section>

          <section class="card">
            <h2 class="card-title" style="margin-bottom:12px">Follow-up Reminders</h2>
            <div class="grid-3">
              <button class="inner-row" data-nav="invoices">
                <div class="kpi-icon" style="width:38px;height:38px">${ico('receipt')}</div>
                <div>
                  <strong style="font-size:13.5px;display:block">${state.invoices.filter((i) => i.status === 'Overdue').length} Overdue Invoice</strong>
                  <span style="font-size:11.5px;color:#586D64">Tap to review payments</span>
                </div>
              </button>
              <button class="inner-row" data-nav="team">
                <div class="kpi-icon" style="width:38px;height:38px">${ico('clock')}</div>
                <div>
                  <strong style="font-size:13.5px;display:block">${state.leaveRequests.filter((l) => l.status === 'Pending').length} Pending Leave</strong>
                  <span style="font-size:11.5px;color:#586D64">Tap to approve or reject</span>
                </div>
              </button>
              <button class="inner-row" data-nav="projects">
                <div class="kpi-icon" style="width:38px;height:38px">${ico('checkCircle')}</div>
                <div>
                  <strong style="font-size:13.5px;display:block">${state.deliverables.filter((d) => d.status === 'pending').length} Pending Approval</strong>
                  <span style="font-size:11.5px;color:#586D64">Waiting on client sign-off</span>
                </div>
              </button>
            </div>
          </section>
        </div>
      `;
    }

    if (page === 'clients') {
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
            <h1 style="margin:0;font-size:26px">Client CRM & Leads</h1>
            <button class="btn-cream btn-sm" data-open-client>${ico('userPlus')} Onboard Client</button>
          </div>
          <div class="card table-wrap">
            <table class="lbg-table">
              <thead><tr><th>Client</th><th>Email / Phone</th><th>Package</th><th>Monthly</th><th>Status</th></tr></thead>
              <tbody>
                ${state.clients
                  .map(
                    (c) => `
                  <tr>
                    <td><strong>${esc(c.name)}</strong></td>
                    <td>${esc(c.email || c.contact)}<span style="display:block;font-size:11px;color:#788B83">${esc(c.phone || c.city || '—')}</span></td>
                    <td>${esc(c.plan)}</td>
                    <td class="tabular-nums"><strong>₹${c.mrr.toLocaleString('en-IN')}</strong></td>
                    <td><span class="badge ${c.status === 'Active' ? 'badge-green' : 'badge-amber'}">${esc(c.status)}</span></td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Active Leads Pipeline</h2>
            <div class="divider-list">
              ${state.leads
                .map(
                  (l) => `
                <div class="divider-row">
                  <div><strong>${esc(l.brand)}</strong><div style="font-size:12px;color:#788B83">${esc(l.contact)}</div></div>
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="tabular-nums" style="font-size:13px;font-weight:600">₹${l.value.toLocaleString('en-IN')}/mo</span>
                    <span class="badge badge-sky">${esc(l.stage)}</span>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (page === 'team') {
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            <h1 style="margin:0;font-size:26px">Team, Freelancers & Leave Approvals</h1>
            <button type="button" class="btn-cream btn-sm" id="add-emp-btn">${ico('userPlus')} Add Employee</button>
          </div>
          <div class="grid-3">
            ${state.team
              .map(
                (m) => {
                  const rec = (state.onSetAttendance || {})[m.name];
                  const mode = m.workMode || 'Office';
                  return `
              <div class="card">
                <div style="display:flex;align-items:center;gap:12px">
                  <div class="avatar" style="width:44px;height:44px;background:#E8F2ED">${esc(m.initials)}</div>
                  <div>
                    <strong style="font-size:14.5px;display:block">${esc(m.name)}</strong>
                    <span style="font-size:12px;color:#788B83">${esc(m.role)} · ${esc(mode)}</span>
                    <span style="font-size:11.5px;color:#586D64;display:block;margin-top:2px">${esc(m.email || '')}${m.phone ? ` · ${esc(m.phone)}` : ''}</span>
                  </div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:12px">
                  <span style="color:#586D64">${mode === 'On Set' ? (rec ? `Client: ${esc(rec.status)}` : 'Awaiting client mark') : `${m.tasksOpen} open tasks`}</span>
                  <span class="badge ${getTeamStatusBadgeCls(m.status)}">${esc(m.status)}</span>
                </div>
              </div>`;
                }
              )
              .join('')}
          </div>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Leave Requests</h2>
            <div class="divider-list">
              ${state.leaveRequests
                .map(
                  (lr) => `
                <div class="divider-row">
                  <div>
                    <strong style="font-size:14px">${esc(lr.member)}</strong>
                    <div style="font-size:12px;color:#586D64">${esc(lr.dates)} · ${esc(lr.reason)}</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <span class="badge ${lr.status === 'Approved' ? 'badge-green' : lr.status === 'Rejected' ? 'badge-red' : 'badge-amber'}">${esc(lr.status)}</span>
                    ${
                      lr.status === 'Pending'
                        ? `<button class="btn-cream btn-sm" data-leave-act="${esc(lr.id)}|Approved">Approve</button>
                           <button class="btn-outline btn-sm" data-leave-act="${esc(lr.id)}|Rejected">Reject</button>`
                        : ''
                    }
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (page === 'projects') {
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            <h1 style="margin:0;font-size:26px">All Projects</h1>
            <button type="button" class="btn-cream btn-sm" id="admin-new-project-btn">${ico('plus')} New Project</button>
          </div>
          <div class="card divider-list">
            ${
              state.projects.length
                ? `<p style="margin:0 0 8px;font-size:11.5px;color:#788B83">Tip: Press &amp; hold any project for 1s to delete it.</p>` +
                  state.projects
                    .map(
                      (p) => `
              <div class="divider-row hold-del-row" data-hold-del-proj="${esc(p.id)}" title="Press & hold to delete project">
                <div>
                  <strong style="font-size:14px">${esc(p.name)}</strong>
                  <div style="font-size:12px;color:#788B83;margin-top:2px">${esc(p.client)}${p.videoCount ? ` · ${p.videoCount} video${p.videoCount > 1 ? 's' : ''} (${esc(p.videoDuration || '00:45')} each)` : ''}${p.timeline ? ` · ${esc(p.timeline)}` : ''} · Lead: ${esc(p.lead)} · Due ${esc(p.dueDate)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:14px">
                  <div style="width:110px" class="bar-track"><div class="bar-fill" style="width:${p.progress}%"></div></div>
                  <strong style="width:36px;text-align:right;font-size:12px" class="tabular-nums">${p.progress}%</strong>
                  <span class="badge badge-green">${esc(p.status)}</span>
                </div>
              </div>`
                    )
                    .join('')
                : `<p style="margin:0;font-size:13px;color:#788B83">No projects yet. Click "+ New Project" to create one.</p>`
            }
          </div>
          <div class="card">
            <div class="card-head" style="margin-bottom:10px">
              <h2 class="card-title">${ico('pin')} Set Locations Review (Project Info)</h2>
              <span style="font-size:12px;color:#586D64">Approve before showing in Team Maps</span>
            </div>
            <div class="divider-list">
              ${(() => {
                const locs = state.setLocations || [];
                if (!locs.length) return '<p style="margin:0;font-size:13px;color:#788B83">No client-submitted set locations yet.</p>';
                return locs
                  .map(
                    (l) => `
                  <div class="divider-row" style="flex-wrap:wrap;gap:12px">
                    <div style="flex:1;min-width:220px">
                      <strong style="font-size:14px">${esc(l.label)} <span style="font-weight:400;color:#788B83;font-size:12px">· ${esc(l.client)}</span></strong>
                      <div style="font-size:12.5px;color:#586D64;margin-top:2px">${esc(l.address)}</div>
                      <a href="${mapsDirUrl(l.address)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:#00704A;font-weight:600;text-decoration:none">Open in Google Maps →</a>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                      <span class="badge ${l.status === 'Approved' ? 'badge-green' : l.status === 'Rejected' ? 'badge-red' : 'badge-amber'}">${esc(l.status)}</span>
                      ${l.status !== 'Approved' ? `<button type="button" class="btn-cream btn-sm" data-review-setloc="${esc(l.id)}|Approved">Approve</button>` : ''}
                      ${l.status !== 'Rejected' ? `<button type="button" class="btn-outline btn-sm hold-del-btn" data-review-setloc="${esc(l.id)}|Rejected" title="Press & hold to reject & remove"><span>Hold to Reject</span></button>` : ''}
                    </div>
                  </div>`
                  )
                  .join('');
              })()}
            </div>
          </div>
        </div>
      `;
    }

    if (page === 'mapping') {
      const groups = state.teamGroups || [];
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            <div>
              <h1 style="margin:0;font-size:26px">Team Mapping</h1>
              <p style="margin:5px 0 0;font-size:13.5px;color:#586D64">Create teams like a group, link projects, check in members, and manage leads or transfers via the 3-dot menu.</p>
            </div>
            <button type="button" class="btn-cream btn-sm" id="new-team-group-btn">${ico('plus')} Create a Team</button>
          </div>
          <div class="mapping-grid">
            ${groups
              .map(
                (g) => `
              <div class="card mapping-team-card">
                <div class="card-head" style="margin-bottom:0">
                  <div>
                    <h2 class="card-title">${esc(g.name)}</h2>
                    <span style="font-size:11.5px;color:#788B83">${(g.members || []).length} members · ${(g.projects || []).length} linked projects</span>
                  </div>
                  <button type="button" class="btn-outline btn-sm" data-add-members="${esc(g.id)}">${ico('userPlus')} Add Members</button>
                </div>

                <div>
                  <p class="mapping-group-label">Linked Projects</p>
                  <div class="mapping-chips">
                    ${(g.projects || []).length
                      ? (g.projects || []).map((pn) => `<span class="badge badge-green">${esc(pn)}</span>`).join('')
                      : '<span style="font-size:12px;color:#788B83">No projects linked yet.</span>'}
                  </div>
                </div>

                <div>
                  <p class="mapping-group-label">Team Members</p>
                  <div class="wa-member-list">
                    ${(g.members || []).length
                      ? (g.members || [])
                          .map((mName) => {
                            const info = state.team.find((x) => x.name === mName) || { name: mName, role: 'Member', initials: mName.slice(0, 2).toUpperCase() };
                            const isLead = g.lead === mName;
                            return `
                            <div class="wa-member-row">
                              <div class="avatar" style="width:34px;height:34px;font-size:11.5px">${esc(info.initials)}</div>
                              <div class="wa-member-info">
                                <span class="wa-member-name">
                                  ${esc(mName)}
                                  ${isLead ? '<span class="wa-lead-label">· Team Lead</span>' : ''}
                                </span>
                                <span class="wa-member-role">${esc(info.role)}</span>
                              </div>
                              <button type="button" class="wa-dots-btn" data-wa-dots="${esc(g.id)}|${esc(mName)}" aria-label="Member options">⋮</button>
                            </div>`;
                          })
                          .join('')
                      : '<p style="margin:6px 0;font-size:12px;color:#788B83">No members added yet.</p>'}
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    if (page === 'equipment') return renderEquipmentGrid('Equipment Register & Maintenance');

    if (page === 'invoices') {
      return `
        <div class="stack-lg view-enter">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            <h1 style="margin:0;font-size:26px">Invoices, Payments & Expenses</h1>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;font-size:12px;font-weight:600;color:#586D64">
              <span style="display:inline-flex;align-items:center;gap:6px"><i style="width:9px;height:9px;border-radius:50%;background:#DC2626"></i>Overdue / Not Paid</span>
              <span style="display:inline-flex;align-items:center;gap:6px"><i style="width:9px;height:9px;border-radius:50%;background:#EA580C"></i>Partially Paid</span>
              <span style="display:inline-flex;align-items:center;gap:6px"><i style="width:9px;height:9px;border-radius:50%;background:#00704A"></i>Paid</span>
            </div>
          </div>
          <div class="card divider-list">
            ${state.invoices
              .map((inv) => {
                const isPartial = inv.status === 'Partially Paid';
                const colorCls = isPartial ? 'status-orange' : 'status-red';
                return `
              <div class="divider-row">
                <div>
                  <strong style="font-size:14px">${esc(inv.id)} · ${esc(inv.client)}</strong>
                  <div style="font-size:12px;color:#788B83;margin-top:2px">${esc(inv.description)} · Due ${esc(inv.dueDate)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:12px">
                  <strong class="tabular-nums">₹${inv.amount.toLocaleString('en-IN')}</strong>
                  ${
                    inv.status !== 'Paid'
                      ? `<button type="button" class="btn-outline btn-sm btn-hold-paid ${colorCls}" data-mark-paid="${esc(inv.id)}" data-mode="pay" title="${esc(inv.status)} — Press and hold to mark paid"><span>Mark Paid</span></button>`
                      : `<button type="button" class="btn-outline btn-sm btn-hold-paid status-green" data-mark-paid="${esc(inv.id)}" data-mode="unpay" title="Press and hold to mark unpaid"><span>Paid</span></button>`
                  }
                </div>
              </div>`;
              })
              .join('')}
          </div>
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px">Operating Expenses (₹${totalExpenses.toLocaleString('en-IN')})</h2>
            <div class="divider-list">
              ${state.expenses
                .map(
                  (ex) => `
                <div class="divider-row">
                  <div><strong>${esc(ex.title)}</strong><div style="font-size:12px;color:#788B83">${esc(ex.category)} · ${esc(ex.date)}</div></div>
                  <strong class="tabular-nums">₹${ex.amount.toLocaleString('en-IN')}</strong>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="stack-lg view-enter">
        <div class="grid-3">
          <div class="card"><p class="kpi-label">On-Time Delivery</p><p class="kpi-value" style="font-size:30px;margin-top:8px">94%</p></div>
          <div class="card"><p class="kpi-label">Client Retention</p><p class="kpi-value" style="font-size:30px;margin-top:8px">96%</p></div>
          <div class="card"><p class="kpi-label">Avg. Approval Time</p><p class="kpi-value" style="font-size:30px;margin-top:8px">6.2h</p></div>
        </div>
        <div class="card table-wrap">
          <div style="padding:18px 20px 8px"><h2 class="card-title">User Roles & Access Control</h2></div>
          <table class="lbg-table">
            <thead><tr><th>Role Account</th><th>Portal Access</th><th>Client Financial Isolation</th><th>Data Scope</th></tr></thead>
            <tbody>
              <tr><td><strong>user@guru.com</strong></td><td>Client Portal</td><td><span class="badge badge-green">Private to client</span></td><td>Own projects, shoots, files & invoices only</td></tr>
              <tr><td><strong>team@guru.com</strong></td><td>Team Portal</td><td><span class="badge badge-green">Staff only</span></td><td>Assigned shoots, tasks, briefs & uploads</td></tr>
              <tr><td><strong>admin@guru.com</strong></td><td>Admin & Operations</td><td><span class="badge badge-sky">Full Access</span></td><td>CRM, finance, expenses, team & reports</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---------- Event Binding ---------- */
  function bindDynamicEvents() {
    const portal = getActivePortal();
    function bindCalendarDayButtons(calEl) {
      if (!calEl) return;
      calEl.querySelectorAll('[data-toast]').forEach((el) => {
        el.addEventListener('click', () => {
          const [t, d] = el.getAttribute('data-toast').split('|');
          showToast(t, d || '');
        });
      });
      calEl.querySelectorAll('[data-busy-day]').forEach((el) => {
        el.addEventListener('click', () => {
          const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
          const mShort = monthNames[calMonth].slice(0, 3);
          const dayNum = parseInt(el.getAttribute('data-busy-day'), 10);
          const dayStr = String(dayNum).padStart(2, '0');
          const activeShoot = state.shoots.find((x) => x.id === mappingShootId);
          const conflicts = getBusyTeamMembersOnDate(dayNum, mShort, activeShoot ? activeShoot.client : null, mappingShootId);
          if (conflicts.length) openBusyConflictPopup(`${dayStr} ${mShort}, ${calYear}`, conflicts);
        });
      });
      calEl.querySelectorAll('[data-map-day]').forEach((el) => {
        el.addEventListener('click', () => {
          if (!mappingShootId) return;
          const s = state.shoots.find((x) => x.id === mappingShootId);
          if (!s) return;
          const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
          const mShort = monthNames[calMonth].slice(0, 3);
          const dayStr = String(parseInt(el.getAttribute('data-map-day'), 10)).padStart(2, '0');
          const dateLabel = `${dayStr} ${mShort}, ${calYear}`;
          const conflicts = getBusyTeamMembersOnDate(dayStr, mShort, s.client, mappingShootId);
          if (conflicts.length) {
            openBusyConflictPopup(dateLabel, conflicts);
            return;
          }

          const existingIdx = mappingDraftDates.findIndex((d) => d.dateLabel === dateLabel);
          if (existingIdx >= 0) {
            mappingDraftDates.splice(existingIdx, 1);
            el.classList.remove('requested');
          } else {
            if (mappingDraftDates.length >= mappingTargetDays) return;
            mappingDraftDates.push({ dayNum: dayStr, monthShort: mShort, year: calYear, dateLabel });
            el.classList.add('requested');
          }

          const prompt = calEl.querySelector('.mini-cal-prompt');
          if (prompt) {
            prompt.textContent = `Map the requested date here (${mappingDraftDates.length} / ${mappingTargetDays} selected · 48h+)`;
          }

          if (mappingDraftDates.length < mappingTargetDays) {
            const rem = mappingTargetDays - mappingDraftDates.length;
            showToast('Date selected', `${mappingDraftDates.length}/${mappingTargetDays} mapped. Pick ${rem} more date${rem > 1 ? 's' : ''}.`);
            return;
          }

          s.requestedDates = [...mappingDraftDates];
          s.requestedDay = mappingDraftDates[0].dayNum;
          s.requestedMonthShort = mappingDraftDates[0].monthShort;
          s.requestedDateLabel = mappingDraftDates.map((d) => d.dateLabel).join(', ');
          mappingShootId = null;
          mappingDraftDates = [];

          const assignedTeam = getAssignedTeamForClient(s.client);
          const teamName = assignedTeam ? assignedTeam.name : 'assigned team';

          postRedDateMessage(
            'client',
            state.clientProfile.name,
            `Rescheduled ${s.title} — requested ${s.requestedDateLabel} (pending ${teamName} approval).`
          );
          state.clientUpdates.unshift({
            id: 'u-' + Date.now(),
            client: s.client,
            message: `Requested ${s.requestedDates.length} date(s) for ${s.title}: ${s.requestedDateLabel}.`,
            timeAgo: 'Just now',
          });
          state.notifications.unshift(
            { id: 'nt-' + Date.now(), portal: 'team', title: 'Shoot Dates Requested', detail: `${s.client} requested ${s.requestedDateLabel} (assigned to ${teamName}).`, time: 'Just now', read: false },
            { id: 'na-' + (Date.now() + 1), portal: 'admin', title: 'Shoot Dates Requested', detail: `${s.client} requested ${s.requestedDateLabel}.`, time: 'Just now', read: false }
          );
          saveState();
          calEl.classList.remove('mapping-mode');
          const p = calEl.querySelector('.mini-cal-prompt');
          if (p) p.outerHTML = `<div class="mini-cal-legend"><span><i class="legend-dot"></i> Shoot</span><span><i class="legend-dot yellow"></i> Pending</span><span><i class="legend-ring"></i> Today</span></div>`;
          setTimeout(() => {
            calEl.style.overflow = '';
            render();
          }, 640);
          showToast('Dates requested!', `${s.requestedDateLabel} sent to ${teamName} for approval.`);
        });
      });
    }

    const newProjectBtn = $('#new-project-btn');
    if (newProjectBtn) {
      newProjectBtn.addEventListener('click', () => {
        let uploadedFile = null;
        let savedName = '';
        let savedDesc = '';
        const selectedCameras = new Set();

        const openNewProjectForm = () => {
          const camCount = selectedCameras.size;
          const camPreview = camCount
            ? Array.from(selectedCameras).join(', ')
            : 'No cameras selected yet';

          openModal({
            title: 'Start a New Project',
            subtitle: 'Share your project name, description, required cameras, or upload a brief.',
            wide: true,
            body: `
              <form id="new-project-form" class="list-stack">
                <div class="field">
                  <label for="np-name">Project Name</label>
                  <input id="np-name" class="input" required value="${esc(savedName)}" placeholder="e.g. Summer Transformation Reels" />
                </div>
                <div class="field">
                  <label for="np-desc">Description / Brief</label>
                  <textarea id="np-desc" class="textarea" rows="3" placeholder="Describe goals, style, references, or deadline...">${esc(savedDesc)}</textarea>
                </div>
                <div class="field">
                  <label>Required Cameras</label>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:12px;border:1px solid var(--border);background:var(--bg-surface-2)">
                    <span class="${camCount ? 'cam-selected-text' : ''}" style="font-size:12.5px;color:${camCount ? '#00704A' : '#788B83'};flex:1;min-width:180px">
                      ${esc(camPreview)}
                    </span>
                    <button type="button" id="open-cam-browser-btn" class="btn-outline btn-sm">${ico('camera')} Select Cameras${camCount ? ` (${camCount})` : ''}</button>
                  </div>
                </div>
                <div class="field">
                  <label>Upload Brief File <span style="font-weight:400;color:#788B83">(.pdf, .docx, .doc, .txt)</span></label>
                  <label class="file-upload-zone">
                    <input id="np-file" type="file" accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" />
                    <span style="color:#00704A">${ico('upload')}</span>
                    <strong>Click or drop your brief file here</strong>
                    <span>Supports PDF, DOCX, DOC, or TXT</span>
                    <div id="np-file-chip" class="file-selected-chip ${uploadedFile ? '' : 'hidden'}">${uploadedFile ? esc(uploadedFile.name) : ''}</div>
                  </label>
                </div>
                <div class="modal-actions">
                  <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                  <button type="submit" class="btn-cream btn-sm">Create Project</button>
                </div>
              </form>
            `,
          });

          $('#open-cam-browser-btn').addEventListener('click', () => {
            savedName = $('#np-name').value;
            savedDesc = $('#np-desc').value;
            openCameraBrowser();
          });

          const fileInput = $('#np-file');
          const fileChip = $('#np-file-chip');
          if (fileInput) {
            fileInput.addEventListener('change', () => {
              const f = fileInput.files && fileInput.files[0];
              if (!f) { uploadedFile = null; fileChip.classList.add('hidden'); return; }
              const ext = (f.name.split('.').pop() || '').toLowerCase();
              if (!['pdf', 'doc', 'docx', 'txt'].includes(ext)) {
                showToast('Unsupported file', 'Please upload a PDF, DOCX, DOC, or TXT file.');
                fileInput.value = ''; uploadedFile = null; fileChip.classList.add('hidden'); return;
              }
              uploadedFile = f;
              const sizeKB = f.size < 1024 * 1024 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / (1024 * 1024)).toFixed(1)} MB`;
              fileChip.textContent = `${f.name} · ${sizeKB}`;
              fileChip.classList.remove('hidden');
            });
          }

          $('#new-project-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = $('#np-name').value.trim();
            const desc = $('#np-desc').value.trim();
            if (!name) return;
            if (!desc && !uploadedFile) {
              showToast('Add a brief', 'Please enter a description or upload a brief file.');
              return;
            }
            if (!Array.isArray(state.projectRequests)) state.projectRequests = [];
            state.projectRequests.unshift({
              id: 'pr-' + Date.now(),
              name,
              client: state.clientProfile.company,
              description: desc || 'See attached brief document.',
              fileName: uploadedFile ? uploadedFile.name : '',
              cameras: Array.from(selectedCameras),
              submittedAt: 'Just now',
              status: 'Pending',
            });
            const briefNotes = [desc || '', uploadedFile ? `Attached file: ${uploadedFile.name}` : ''].filter(Boolean).join(' · ');
            state.briefs.unshift({ id: 'b-' + Date.now(), title: `${name} — Brief`, client: state.clientProfile.company, updatedAt: 'Just now', notes: briefNotes });
            if (uploadedFile) {
              const sizeStr = uploadedFile.size < 1024 * 1024 ? `${Math.max(1, Math.round(uploadedFile.size / 1024))} KB` : `${(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB`;
              state.documents.unshift({ id: 'doc-' + Date.now(), title: uploadedFile.name, category: 'Brief', size: sizeStr, updatedAt: 'Just now' });
            }
            state.clientUpdates.unshift({ id: 'u-' + Date.now(), client: state.clientProfile.company, message: `Submitted new project "${name}"${uploadedFile ? ` with ${uploadedFile.name}` : ''}.`, timeAgo: 'Just now' });
            state.notifications.unshift(
              { id: 'nt-' + Date.now(), portal: 'team', title: 'New Project Brief', detail: `${state.clientProfile.company} added "${name}".`, time: 'Just now', read: false },
              { id: 'na-' + (Date.now() + 1), portal: 'admin', title: 'New Project Created', detail: `${state.clientProfile.company} added "${name}".`, time: 'Just now', read: false }
            );
            saveState();
            closeModal();
            showToast('Project requested!', `"${name}" sent to Admin → New Project Requests.`);
            render();
          });
        };

        const openCameraBrowser = () => {
          let activeType = 'All';
          let query = '';

          const renderCatalogHtml = () => {
            const q = query.trim().toLowerCase();
            const filtered = FULL_CAMERA_CATALOG.filter((c) => {
              const typeOk = activeType === 'All' || c.type === activeType;
              const qOk = !q || c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q) || c.useFor.toLowerCase().includes(q);
              return typeOk && qOk;
            });

            // Group brand-wise, then sort cost-wise (low → high) inside every brand
            const byBrand = new Map();
            filtered.forEach((c) => {
              if (!byBrand.has(c.brand)) byBrand.set(c.brand, []);
              byBrand.get(c.brand).push(c);
            });
            const brands = Array.from(byBrand.keys()).sort((a, b) => a.localeCompare(b));

            if (!brands.length) {
              return '<p style="text-align:center;color:#788B83;font-size:13px;padding:30px 0">No matching cameras found.</p>';
            }

            return brands
              .map((brand) => {
                const list = byBrand.get(brand).sort((a, b) => a.price - b.price);
                return `
                  <div>
                    <div class="cam-brand-group-title">
                      <strong>${esc(brand)}</strong>
                      <span>${list.length} model${list.length > 1 ? 's' : ''} · sorted low → high cost</span>
                    </div>
                    <div class="cam-picker-grid">
                      ${list
                        .map((c) => {
                          const isSel = selectedCameras.has(c.name);
                          return `
                          <button type="button" class="cam-card ${isSel ? 'selected' : ''}" data-cat-cam="${esc(c.name)}">
                            <span class="cam-check">${ico('check')}</span>
                            <span class="cam-tooltip">${esc(c.useFor)}</span>
                            <img src="${esc(c.svg)}" alt="${esc(c.name)}" style="width:62px;height:38px;object-fit:contain" />
                            <span class="cam-name">${esc(c.name)}</span>
                            <span class="cam-kind">${esc(c.type)}</span>
                            <span class="cam-cost">${formatInrShort(c.price)}</span>
                          </button>`;
                        })
                        .join('')}
                    </div>
                  </div>`;
              })
              .join('');
          };

          openModal({
            title: 'Select Cameras',
            subtitle: 'Grouped by brand and sorted by cost · Hover any camera for its best use case.',
            wide: true,
            body: `
              <div class="cam-browser-bar">
                <div class="seg-toggle">
                  <button type="button" class="seg-btn active" data-cam-type="All">All</button>
                  <button type="button" class="seg-btn" data-cam-type="Videography">Videography</button>
                  <button type="button" class="seg-btn" data-cam-type="Photography">Photography</button>
                </div>
                <input id="cam-search-input" class="input" style="max-width:220px;padding:7px 12px;font-size:12.5px" placeholder="Search brand or model..." />
              </div>
              <div id="cam-browser-list" class="cam-browser-scroll">${renderCatalogHtml()}</div>
              <div class="modal-actions" style="justify-content:space-between;align-items:center">
                <span id="cam-sel-count" style="font-size:12.5px;font-weight:600;color:#00704A">${selectedCameras.size} selected</span>
                <div style="display:flex;gap:8px">
                  <button type="button" id="cam-back-btn" class="btn-ghost">Back</button>
                  <button type="button" id="cam-confirm-btn" class="btn-cream btn-sm">Confirm Selection</button>
                </div>
              </div>
            `,
          });

          const bindCards = () => {
            const listEl = $('#cam-browser-list');
            if (!listEl) return;
            listEl.querySelectorAll('[data-cat-cam]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const name = btn.getAttribute('data-cat-cam');
                const on = selectedCameras.has(name);
                if (on) selectedCameras.delete(name);
                else selectedCameras.add(name);
                btn.classList.toggle('selected', !on);
                const cnt = $('#cam-sel-count');
                if (cnt) cnt.textContent = `${selectedCameras.size} selected`;
              });
            });
          };

          const refreshList = () => {
            const listEl = $('#cam-browser-list');
            if (listEl) {
              listEl.innerHTML = renderCatalogHtml();
              bindCards();
            }
          };

          modalBody.querySelectorAll('[data-cam-type]').forEach((btn) => {
            btn.addEventListener('click', () => {
              activeType = btn.getAttribute('data-cam-type');
              modalBody.querySelectorAll('[data-cam-type]').forEach((b) => b.classList.toggle('active', b === btn));
              refreshList();
            });
          });
          $('#cam-search-input').addEventListener('input', (e) => {
            query = e.target.value;
            refreshList();
          });
          $('#cam-back-btn').addEventListener('click', openNewProjectForm);
          $('#cam-confirm-btn').addEventListener('click', openNewProjectForm);
          bindCards();
        };

        openNewProjectForm();
      });
    }

    const newBtnPlaceholder = null;
    void newBtnPlaceholder;

    mainContent.querySelectorAll('[data-cal-shift]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const calEl = mainContent.querySelector('.mini-cal');
        if (!calEl) return;

        const prevH = calEl.getBoundingClientRect().height;
        const delta = parseInt(btn.getAttribute('data-cal-shift'), 10);
        const dt = new Date(calYear, calMonth + delta, 1);
        calYear = dt.getFullYear();
        calMonth = dt.getMonth();
        const dirCls = delta > 0 ? 'cal-slide-next' : 'cal-slide-prev';

        // Build ONLY the new month's title + grid cells in place (no full page re-render!)
        const activeEvents = portal === 'client'
          ? state.shoots.filter((s) => s.client === state.clientProfile.company)
          : state.shoots;
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const dows = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
        const firstDay = new Date(calYear, calMonth, 1).getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const monthShort = monthNames[calMonth].slice(0, 3);
        const isMapping = Boolean(mappingShootId);

        const confirmedDays = new Set();
        activeEvents.forEach((ev) => {
          if ((ev.monthShort || '').toLowerCase() === monthShort.toLowerCase()) confirmedDays.add(parseInt(ev.dayNum, 10));
          (ev.confirmedDates || []).forEach((cd) => {
            if ((cd.monthShort || '').toLowerCase() === monthShort.toLowerCase()) confirmedDays.add(parseInt(cd.dayNum, 10));
          });
        });
        const requestedDays = new Set();
        activeEvents.forEach((ev) => {
          if (ev.requestedDay && (ev.requestedMonthShort || '').toLowerCase() === monthShort.toLowerCase()) requestedDays.add(parseInt(ev.requestedDay, 10));
          (ev.requestedDates || []).forEach((rd) => {
            if ((rd.monthShort || '').toLowerCase() === monthShort.toLowerCase()) requestedDays.add(parseInt(rd.dayNum, 10));
          });
        });
        mappingDraftDates.forEach((rd) => {
          if (rd.monthShort.toLowerCase() === monthShort.toLowerCase() && rd.year === calYear) requestedDays.add(parseInt(rd.dayNum, 10));
        });

        const todayNow = new Date();
        const minDate = getMinSelectableDate();
        const cells = [];
        for (let i = 0; i < firstDay; i++) cells.push('<div class="mini-cal-day empty"></div>');
        for (let d = 1; d <= daysInMonth; d++) {
          const isToday = calYear === todayNow.getFullYear() && calMonth === todayNow.getMonth() && d === todayNow.getDate();
          const isReq = requestedDays.has(d);
          const hasEv = confirmedDays.has(d);
          const evLabel = isReq ? `${d} ${monthShort} (Requested — Pending Approval)` : hasEv ? `${d} ${monthShort} (Confirmed Shoot)` : `${d} ${monthShort} ${calYear}`;
          const cls = isReq ? 'requested' : hasEv ? 'has-event' : '';

          if (isMapping) {
            const cellDate = new Date(calYear, calMonth, d);
            cellDate.setHours(0, 0, 0, 0);
            if (cellDate < minDate) {
              cells.push(`<button type="button" class="mini-cal-day ${isToday ? 'today' : ''} ${cls} past-disabled" disabled title="Must be at least 48 hours after current time">${d}</button>`);
            } else {
              cells.push(`<button type="button" class="mini-cal-day ${cls}" data-map-day="${d}" title="Map to ${d} ${monthShort} ${calYear}">${d}</button>`);
            }
          } else {
            cells.push(`<button type="button" class="mini-cal-day ${isToday ? 'today' : ''} ${cls}" title="${esc(evLabel)}" ${(hasEv || isReq) ? `data-toast="${isReq ? 'Pending Approval' : 'Scheduled'} (${d} ${monthShort})|${esc(evLabel)}"` : ''}>${d}</button>`);
          }
        }

        const titleEl = calEl.querySelector('.mini-cal-title');
        const gridEl = calEl.querySelector('.mini-cal-grid');
        if (titleEl) {
          titleEl.textContent = `${monthNames[calMonth]} ${calYear}`;
          titleEl.classList.remove('cal-slide-next', 'cal-slide-prev');
          void titleEl.offsetWidth;
          titleEl.classList.add(dirCls);
        }
        if (gridEl) {
          gridEl.innerHTML = dows.map((d) => `<div class="mini-cal-dow">${d}</div>`).join('') + cells.join('');
          gridEl.classList.remove('cal-slide-next', 'cal-slide-prev');
          void gridEl.offsetWidth;
          gridEl.classList.add(dirCls);
          bindCalendarDayButtons(calEl);
        }

        // Smoothly morph ONLY the calendar card height to match the new row count
        calEl.style.transition = 'none';
        calEl.style.height = 'auto';
        const targetH = calEl.getBoundingClientRect().height;
        if (Math.abs(targetH - prevH) > 1) {
          const wasMapping = calEl.classList.contains('mapping-mode');
          calEl.style.height = `${prevH}px`;
          if (!wasMapping) calEl.style.overflow = 'hidden';
          void calEl.offsetHeight;
          calEl.style.transition = 'height 380ms cubic-bezier(0.22, 1, 0.36, 1)';
          calEl.style.height = `${targetH}px`;
          clearTimeout(calEl._morphTimer);
          calEl._morphTimer = setTimeout(() => {
            calEl.style.height = '';
            calEl.style.overflow = '';
            calEl.style.transition = '';
          }, 410);
        } else {
          calEl.style.height = '';
          calEl.style.transition = '';
        }
      });
    });

    mainContent.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        activePages[portal] = el.getAttribute('data-nav');
        render();
      });
    });
    mainContent.querySelectorAll('[data-toast]').forEach((el) => {
      el.addEventListener('click', () => {
        const [t, d] = el.getAttribute('data-toast').split('|');
        showToast(t, d || '');
      });
    });
    mainContent.querySelectorAll('[data-approve]').forEach((el) => el.addEventListener('click', () => approveDeliverable(el.getAttribute('data-approve'))));
    mainContent.querySelectorAll('[data-feedback]').forEach((el) => el.addEventListener('click', () => openFeedbackModal(el.getAttribute('data-feedback'))));
    mainContent.querySelectorAll('[data-preview]').forEach((el) => el.addEventListener('click', () => openPreviewModal(el.getAttribute('data-preview'))));
    mainContent.querySelectorAll('[data-open-task]').forEach((el) => el.addEventListener('click', openAddTaskModal));
    mainContent.querySelectorAll('[data-open-client]').forEach((el) => el.addEventListener('click', openAddClientModal));
    mainContent.querySelectorAll('[data-open-upload]').forEach((el) => el.addEventListener('click', openUploadDeliverableModal));

    mainContent.querySelectorAll('[data-toggle-task]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = state.tasks.find((x) => x.id === el.getAttribute('data-toggle-task'));
        if (!t) return;
        t.status = t.status === 'done' ? 'todo' : 'done';
        saveState();
        render();
      });
    });

    mainContent.querySelectorAll('[data-move-task]').forEach((el) => {
      el.addEventListener('click', () => {
        const [id, status] = el.getAttribute('data-move-task').split('|');
        const t = state.tasks.find((x) => x.id === id);
        if (!t) return;
        t.status = status;
        saveState();
        render();
      });
    });

    mainContent.querySelectorAll('[data-task-view]').forEach((el) => {
      el.addEventListener('click', () => {
        taskView = el.getAttribute('data-task-view');
        render();
      });
    });

    let draggedEqId = null;
    let draggedCardEl = null;

    const morphColHeight = (col, fn) => {
      if (!col) return fn();
      const prevH = col.getBoundingClientRect().height;
      fn();
      col.style.transition = 'none';
      col.style.height = 'auto';
      const nextH = col.getBoundingClientRect().height;
      if (Math.abs(nextH - prevH) > 1) {
        col.style.height = `${prevH}px`;
        void col.offsetHeight;
        col.style.transition = 'height 340ms cubic-bezier(0.22, 1, 0.36, 1)';
        col.style.height = `${nextH}px`;
        clearTimeout(col._morphT);
        col._morphT = setTimeout(() => {
          col.style.height = '';
          col.style.transition = '';
        }, 360);
      } else {
        col.style.height = '';
        col.style.transition = '';
      }
    };

    const syncColMeta = (col) => {
      const count = col.querySelectorAll('.eq-card').length;
      const countEl = col.querySelector('.eq-col-count');
      if (countEl) countEl.textContent = String(count);
      const emptyEl = col.querySelector('.eq-empty');
      if (count === 0 && !emptyEl) {
        const div = document.createElement('div');
        div.className = 'eq-empty';
        div.textContent = 'Drop equipment here';
        col.appendChild(div);
      } else if (count > 0 && emptyEl) {
        emptyEl.remove();
      }
    };

    const clearDropSlots = () => {
      mainContent.querySelectorAll('.eq-drop-slot').forEach((s) => {
        s.classList.remove('active');
        setTimeout(() => s.remove(), 220);
      });
      mainContent.querySelectorAll('.eq-col').forEach((c) => c.classList.remove('drag-over'));
    };

    mainContent.querySelectorAll('[data-eq-drag]').forEach((card) => {
      card.addEventListener('dragstart', (e) => {
        draggedEqId = card.getAttribute('data-eq-drag');
        draggedCardEl = card;
        card.classList.add('dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', draggedEqId);
        }
      });
      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        clearDropSlots();
        draggedEqId = null;
        draggedCardEl = null;
      });
    });

    mainContent.querySelectorAll('[data-eq-col]').forEach((col) => {
      col.addEventListener('dragenter', (e) => {
        e.preventDefault();
        if (!draggedCardEl || col.contains(draggedCardEl)) return;
        col.classList.add('drag-over');
        if (!col.querySelector('.eq-drop-slot')) {
          const empty = col.querySelector('.eq-empty');
          if (empty) empty.remove();
          const slot = document.createElement('div');
          slot.className = 'eq-drop-slot';
          col.appendChild(slot);
          requestAnimationFrame(() => slot.classList.add('active'));
        }
      });
      col.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      });
      col.addEventListener('dragleave', (e) => {
        if (!col.contains(e.relatedTarget)) {
          col.classList.remove('drag-over');
          const slot = col.querySelector('.eq-drop-slot');
          if (slot) {
            slot.classList.remove('active');
            setTimeout(() => slot.remove(), 220);
          }
          syncColMeta(col);
        }
      });
      col.addEventListener('drop', (e) => {
        e.preventDefault();
        const id = draggedEqId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
        const nextStatus = col.getAttribute('data-eq-col');
        const item = state.equipment.find((x) => x.id === id);
        const cardEl = draggedCardEl || mainContent.querySelector(`[data-eq-drag="${id}"]`);
        const sourceCol = cardEl ? cardEl.closest('.eq-col') : null;

        clearDropSlots();
        if (!item || !cardEl || item.status === nextStatus) return;

        item.status = nextStatus;
        item.assignedTo = nextStatus === 'In Use' ? 'Studio Shoot' : nextStatus === 'Maintenance' ? 'Service Check' : '';
        saveState();

        // Seamless in-place DOM move + height morph on BOTH source & target columns (zero full re-render!)
        const subEl = cardEl.querySelector('p');
        if (subEl) subEl.textContent = item.assignedTo || 'Drag to move status';

        morphColHeight(sourceCol, () => {
          cardEl.remove();
          if (sourceCol) syncColMeta(sourceCol);
        });
        morphColHeight(col, () => {
          const empty = col.querySelector('.eq-empty');
          if (empty) empty.remove();
          col.appendChild(cardEl);
          cardEl.classList.remove('dragging', 'just-dropped');
          void cardEl.offsetWidth;
          cardEl.classList.add('just-dropped');
          syncColMeta(col);
        });

        showToast('Inventory updated', `${item.name} → ${nextStatus}`);
      });
    });

    mainContent.querySelectorAll('[data-open-invoice]').forEach((el) => {
      el.addEventListener('click', () => {
        const inv = state.invoices.find((i) => i.id === el.getAttribute('data-open-invoice'));
        if (!inv) return;
        if (!Array.isArray(inv.payments)) inv.payments = [];

        let selectedMethod = 'UPI';
        const methods = ['UPI', 'Card', 'Bank Transfer', 'Razorpay'];

        const renderPayModal = () => {
          const paid = inv.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
          const remaining = Math.max(0, Number(inv.amount || 0) - paid);

          openModal({
            title: `${inv.id} — Payment Details`,
            subtitle: inv.description,
            body: `
              <div class="pay-summary-grid">
                <div class="pay-stat">
                  <span>Total Amount</span>
                  <strong>₹${inv.amount.toLocaleString('en-IN')}</strong>
                </div>
                <div class="pay-stat">
                  <span>Paid So Far</span>
                  <strong>₹${paid.toLocaleString('en-IN')}</strong>
                </div>
                <div class="pay-stat due">
                  <span>To Be Paid</span>
                  <strong>₹${remaining.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <p class="kpi-label" style="margin-bottom:8px;font-weight:600">Partial Payments History</p>
              <div class="pay-history">
                ${
                  inv.payments.length
                    ? inv.payments
                        .map(
                          (pm) => `
                        <div class="pay-history-row">
                          <div>
                            <strong style="color:#1E3932">${esc(pm.method)}</strong>
                            <span style="color:#788B83;margin-left:8px">${esc(pm.date)}</span>
                          </div>
                          <strong class="tabular-nums" style="color:#00704A">+ ₹${Number(pm.amount).toLocaleString('en-IN')}</strong>
                        </div>`
                        )
                        .join('')
                    : '<p style="margin:14px 0;text-align:center;font-size:12px;color:#788B83">No partial payments recorded yet.</p>'
                }
              </div>

              ${
                remaining > 0
                  ? `<form id="partial-pay-form" class="list-stack">
                      <div class="field">
                        <label for="pay-amount-input">Enter Amount to Pay (₹)</label>
                        <input id="pay-amount-input" class="input tabular-nums" type="number" min="1" max="${remaining}" value="${remaining}" required />
                        <div style="display:flex;gap:6px;margin-top:6px">
                          <button type="button" class="chip-btn" data-pay-preset="${Math.round(remaining * 0.25)}">25%</button>
                          <button type="button" class="chip-btn" data-pay-preset="${Math.round(remaining * 0.5)}">50%</button>
                          <button type="button" class="chip-btn" data-pay-preset="${remaining}">Full</button>
                        </div>
                      </div>
                      <div class="field">
                        <label>Payment Option</label>
                        <div class="pay-method-grid">
                          ${methods.map((m) => `<button type="button" class="pay-method-btn ${selectedMethod === m ? 'active' : ''}" data-pay-method="${m}">${m}</button>`).join('')}
                        </div>
                      </div>
                      <div class="modal-actions">
                        <button type="button" class="btn-ghost" data-close-modal>Close</button>
                        <button type="submit" class="btn-cream btn-sm">Pay Now</button>
                      </div>
                    </form>`
                  : `<div class="picker-summary">Paid in full. Thank you!</div>
                     <div class="modal-actions"><button type="button" class="btn-cream btn-sm" data-close-modal>Done</button></div>`
              }
            `,
          });

          modalBody.querySelectorAll('[data-pay-preset]').forEach((b) => {
            b.addEventListener('click', () => {
              const inp = $('#pay-amount-input');
              if (inp) inp.value = b.getAttribute('data-pay-preset');
            });
          });
          modalBody.querySelectorAll('[data-pay-method]').forEach((b) => {
            b.addEventListener('click', () => {
              selectedMethod = b.getAttribute('data-pay-method');
              modalBody.querySelectorAll('[data-pay-method]').forEach((x) => x.classList.toggle('active', x === b));
            });
          });
          const payForm = $('#partial-pay-form');
          if (payForm) {
            payForm.addEventListener('submit', (e) => {
              e.preventDefault();
              const amt = Math.min(remaining, Math.max(1, Number($('#pay-amount-input').value) || 0));
              const todayStr = '23 Dec, 2026';
              inv.payments.push({ amount: amt, method: selectedMethod, date: todayStr });
              const newPaid = inv.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
              inv.status = newPaid >= inv.amount ? 'Paid' : 'Partially Paid';
              state.notifications.unshift({
                id: 'na-' + Date.now(),
                portal: 'admin',
                title: 'Payment Received',
                detail: `${inv.client} paid ₹${amt.toLocaleString('en-IN')} (${selectedMethod}) on ${inv.id}.`,
                time: 'Just now',
                read: false,
              });
              saveState();
              showToast('Payment recorded', `₹${amt.toLocaleString('en-IN')} paid via ${selectedMethod}.`);
              renderPayModal();
              render();
            });
          }
        };

        renderPayModal();
      });
    });

    mainContent.querySelectorAll('[data-mark-paid]').forEach((el) => {
      let holdTimer = null;
      let completed = false;
      const mode = el.getAttribute('data-mode') || 'pay';
      const defaultText = mode === 'unpay' ? 'Paid' : 'Mark Paid';
      const holdText = mode === 'unpay' ? 'Hold to unpay...' : 'Hold to confirm...';
      const labelEl = el.querySelector('span');
      const startHold = () => {
        if (holdTimer) return;
        completed = false;
        el.classList.add('holding');
        if (labelEl) labelEl.textContent = holdText;
        holdTimer = setTimeout(() => {
          completed = true;
          holdTimer = null;
          el.classList.remove('holding');
          const inv = state.invoices.find((i) => i.id === el.getAttribute('data-mark-paid'));
          if (!inv) return;
          if (!Array.isArray(inv.payments)) inv.payments = [];
          if (mode === 'unpay') {
            inv.payments = inv.payments.filter((p) => p.method !== 'Admin Confirmed');
            const paidSoFar = inv.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
            inv.status = paidSoFar > 0 ? 'Partially Paid' : 'Pending';
            showToast('Marked as unpaid', `${inv.id} reverted to ${inv.status}.`);
          } else {
            inv.status = 'Paid';
            const paidSoFar = inv.payments.reduce((s, p) => s + Number(p.amount || 0), 0);
            if (paidSoFar < inv.amount) {
              inv.payments.push({ amount: inv.amount - paidSoFar, method: 'Admin Confirmed', date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) });
            }
            showToast('Invoice marked Paid', `${inv.id} confirmed and settled.`);
          }
          saveState();
          render();
        }, 900);
      };
      const stopHold = (showHint = false) => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
          el.classList.remove('holding');
          if (labelEl) labelEl.textContent = defaultText;
          if (showHint && !completed) {
            showToast(mode === 'unpay' ? 'Hold to unpay' : 'Hold to confirm', mode === 'unpay' ? 'Press and hold "Paid" to mark unpaid.' : 'Press and hold "Mark Paid" to commit payment.');
          }
        }
      };
      el.addEventListener('pointerdown', startHold);
      el.addEventListener('pointerup', () => stopHold(true));
      el.addEventListener('pointerleave', () => stopHold(false));
      el.addEventListener('pointercancel', () => stopHold(false));
    });

    mainContent.querySelectorAll('[data-proj-req]').forEach((el) => {
      el.addEventListener('click', () => {
        const [id, action] = el.getAttribute('data-proj-req').split('|');
        const req = (state.projectRequests || []).find((r) => r.id === id);
        if (!req) return;
        req.status = action;
        if (action === 'Approved') {
          state.projects.unshift({
            id: 'p-' + Date.now(),
            name: req.name,
            client: req.client,
            progress: 10,
            status: 'Planning',
            nextMilestone: 'Kickoff & Script',
            dueDate: 'TBD',
            lead: 'Sneha Reddy',
          });
          state.notifications.unshift(
            { id: 'nc-' + Date.now(), portal: 'client', title: 'Project Approved', detail: `"${req.name}" has been approved and added to your projects.`, time: 'Just now', read: false },
            { id: 'nt-' + (Date.now() + 1), portal: 'team', title: 'New Approved Project', detail: `${req.client} — "${req.name}" is ready to start.`, time: 'Just now', read: false }
          );
          showToast('Project approved', `"${req.name}" moved into All Projects.`);
        } else {
          state.notifications.unshift({
            id: 'nc-' + Date.now(),
            portal: 'client',
            title: 'Project Request Update',
            detail: `"${req.name}" was declined — reach out in chat for details.`,
            time: 'Just now',
            read: false,
          });
          showToast('Request declined', `"${req.name}" removed from pending queue.`);
        }
        saveState();
        render();
      });
    });

    const setLocForm = $('#client-setloc-form');
    if (setLocForm) {
      const addrInput = $('#setloc-address');
      const labelInput = $('#setloc-label');
      const suggestEl = $('#setloc-suggest');
      const previewEl = $('#setloc-live-preview');
      let searchTimer = null;

      const updateLivePreview = (lbl, addr) => {
        if (!previewEl || !addr) return;
        previewEl.innerHTML = renderSkinnedMap(lbl || 'Selected Place', addr, false);
      };

      if (addrInput && suggestEl) {
        let previewTimer = null;
        addrInput.addEventListener('input', () => {
          const q = addrInput.value.trim();
          clearTimeout(searchTimer);
          clearTimeout(previewTimer);
          if (q.length < 3) {
            suggestEl.classList.add('hidden');
            suggestEl.innerHTML = '';
            return;
          }
          if (/^https?:\/\//i.test(q)) {
            suggestEl.classList.add('hidden');
            updateLivePreview(labelInput && labelInput.value.trim(), q);
            return;
          }
          // Always update Google Maps iframe directly with the typed text so apartments/buildings Google knows render immediately
          previewTimer = setTimeout(() => {
            updateLivePreview((labelInput && labelInput.value.trim()) || q, q);
          }, 550);
          searchTimer = setTimeout(async () => {
            const directRow = `<button type="button" class="gmap-suggest-item" data-pick-place="${esc(q)}" data-pick-main="${esc(q)}" data-pick-coords="">
              <strong>Search "${esc(q)}" on Google Maps →</strong>
              <span>Finds apartments, buildings & exact spots directly on Google Maps</span>
            </button>`;
            const bindSuggestClicks = () => {
              suggestEl.querySelectorAll('[data-pick-place]').forEach((btn) => {
                btn.addEventListener('click', () => {
                  const full = btn.getAttribute('data-pick-place');
                  const main = btn.getAttribute('data-pick-main');
                  const coords = btn.getAttribute('data-pick-coords');
                  addrInput.value = full;
                  if (labelInput && !labelInput.value.trim()) labelInput.value = main;
                  suggestEl.classList.add('hidden');
                  updateLivePreview((labelInput && labelInput.value.trim()) || main, coords || full);
                });
              });
            };
            try {
              const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`, {
                headers: { Accept: 'application/json' },
              });
              const items = await res.json();
              const osmRows = Array.isArray(items)
                ? items
                    .map((it) => {
                      const main = (it.display_name || '').split(',')[0] || q;
                      return `<button type="button" class="gmap-suggest-item" data-pick-place="${esc(it.display_name)}" data-pick-main="${esc(main)}" data-pick-coords="${esc(it.lat + ',' + it.lon)}">
                        <strong>${esc(main)}</strong>
                        <span>${esc(it.display_name)}</span>
                      </button>`;
                    })
                    .join('')
                : '';
              suggestEl.innerHTML = directRow + osmRows;
              suggestEl.classList.remove('hidden');
              bindSuggestClicks();
            } catch {
              suggestEl.innerHTML = directRow;
              suggestEl.classList.remove('hidden');
              bindSuggestClicks();
            }
          }, 300);
        });

        addrInput.addEventListener('blur', () => {
          setTimeout(() => suggestEl.classList.add('hidden'), 180);
        });
      }

      setLocForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const label = $('#setloc-label').value.trim();
        const address = $('#setloc-address').value.trim();
        if (!label || !address) return;
        if (!Array.isArray(state.setLocations)) state.setLocations = [];
        state.setLocations.unshift({
          id: 'loc-' + Date.now(),
          client: state.clientProfile.company,
          label,
          address,
          status: 'Pending',
          addedBy: state.clientProfile.name,
          addedAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        });
        state.notifications.unshift({
          id: 'na-' + Date.now(),
          portal: 'admin',
          title: 'Set Location Submitted',
          detail: `${state.clientProfile.company} added "${label}" (${address}) for review.`,
          time: 'Just now',
          read: false,
        });
        saveState();
        showToast('Set location submitted', 'Sent to Admin for review before appearing in Team Maps.');
        render();
      });
    }

    mainContent.querySelectorAll('[data-review-setloc]').forEach((el) => {
      const [id, status] = el.getAttribute('data-review-setloc').split('|');
      const commitReview = () => {
        const loc = (state.setLocations || []).find((x) => x.id === id);
        if (!loc) return;
        if (status === 'Rejected') {
          state.setLocations = (state.setLocations || []).filter((x) => x.id !== id);
          state.notifications.unshift({
            id: 'nc-' + Date.now(),
            portal: 'client',
            title: 'Set Location Rejected',
            detail: `"${loc.label}" (${loc.address}) was rejected and removed.`,
            time: 'Just now',
            read: false,
          });
          saveState();
          showToast('Set location removed', `"${loc.label}" was rejected and removed from the list.`);
          render();
          return;
        }
        loc.status = status;
        state.notifications.unshift({
          id: 'nt-' + Date.now(),
          portal: 'team',
          title: 'Set Location Approved',
          detail: `${loc.label} (${loc.client}) — ${loc.address}`,
          time: 'Just now',
          read: false,
        });
        saveState();
        showToast('Set location approved', 'Now visible inside the project details.');
        render();
      };
      if (status === 'Rejected') {
        attachHoldCommit(el, commitReview, 'Press & hold Reject to remove this location.');
      } else {
        el.addEventListener('click', commitReview);
      }
    });

    const snForm = $('#script-note-form');
    if (snForm) {
      snForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = $('#sn-title').value.trim();
        const project = $('#sn-project') ? $('#sn-project').value : '';
        const category = $('#sn-category').value;
        const content = $('#sn-content').value.trim();
        if (!title || !content) return;
        if (!Array.isArray(state.scriptNotes)) state.scriptNotes = [];
        state.scriptNotes.unshift({
          id: 'sn-' + Date.now(),
          title,
          project,
          category,
          content,
          author: (ACCOUNTS[sessionEmail] && ACCOUNTS[sessionEmail].name) || 'Writer',
          updatedAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        });
        saveState();
        showToast('Note saved', `${category} "${title}"${project ? ` for ${project}` : ''} saved & synced.`);
        render();
      });
    }

    mainContent.querySelectorAll('[data-edit-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-note');
        const note = (state.scriptNotes || []).find((n) => n.id === id);
        if (!note) return;
        openModal({
          title: 'Edit Note',
          subtitle: 'Attach or change the linked project, category, title, or content.',
          body: `
            <form id="edit-note-form" class="list-stack">
              <div class="grid-3">
                <input id="en-title" class="input" required value="${esc(note.title)}" placeholder="Title" />
                <select id="en-project" class="select">
                  <option value="" ${!note.project ? 'selected' : ''}>General (No Project)</option>
                  ${(state.projects || [])
                    .map((pr) => `<option value="${esc(pr.name)}" ${note.project === pr.name ? 'selected' : ''}>${esc(pr.name)} (${esc(pr.client)})</option>`)
                    .join('')}
                </select>
                <select id="en-category" class="select">
                  <option value="Scene" ${note.category === 'Scene' ? 'selected' : ''}>Scene</option>
                  <option value="Dialogue" ${note.category === 'Dialogue' ? 'selected' : ''}>Dialogue</option>
                  <option value="Script Note" ${note.category === 'Script Note' ? 'selected' : ''}>Script Note</option>
                </select>
              </div>
              <textarea id="en-content" class="textarea" rows="6" required>${esc(note.content)}</textarea>
              <div class="modal-actions">
                <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                <button type="submit" class="btn-cream btn-sm">Save Changes</button>
              </div>
            </form>`,
        });
        $('#edit-note-form').addEventListener('submit', (e) => {
          e.preventDefault();
          note.title = $('#en-title').value.trim();
          note.project = $('#en-project').value;
          note.category = $('#en-category').value;
          note.content = $('#en-content').value.trim();
          note.updatedAt = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          saveState();
          closeModal();
          render();
        });
      });
    });

    mainContent.querySelectorAll('[data-del-note]').forEach((el) => {
      attachHoldCommit(
        el,
        () => {
          const id = el.getAttribute('data-del-note');
          state.scriptNotes = (state.scriptNotes || []).filter((n) => n.id !== id);
          saveState();
          showToast('Note deleted');
          render();
        },
        'Press & hold Delete to remove this note.'
      );
    });

    mainContent.querySelectorAll('[data-pick-team-proj]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.getAttribute('data-pick-team-proj');
        const morphEl = $('#team-proj-morph');
        if (morphEl) morphEl.classList.add('morphing');
        setTimeout(() => {
          selectedTeamCalProjectId = pid;
          render();
          const next = $('#team-proj-morph');
          if (next) {
            next.classList.add('morphing');
            requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove('morphing')));
          }
        }, 230);
      });
    });

    const teamProjBackBtn = $('#team-proj-back-btn');
    if (teamProjBackBtn) {
      teamProjBackBtn.addEventListener('click', () => {
        const morphEl = $('#team-proj-morph');
        if (morphEl) morphEl.classList.add('morphing');
        setTimeout(() => {
          selectedTeamCalProjectId = null;
          render();
          const next = $('#team-proj-morph');
          if (next) {
            next.classList.add('morphing');
            requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove('morphing')));
          }
        }, 230);
      });
    }

    mainContent.querySelectorAll('[data-hold-del-proj]').forEach((row) => {
      let timer = null;
      let completed = false;
      const startHold = (e) => {
        if (e.type === 'mousedown' && e.button !== 0) return;
        completed = false;
        row.classList.add('holding');
        clearTimeout(timer);
        timer = setTimeout(() => {
          completed = true;
          row.classList.remove('holding');
          const pid = row.getAttribute('data-hold-del-proj');
          const proj = state.projects.find((x) => x.id === pid);
          if (!proj) return;
          // Snapshot affected team members & end the chat
          const affectedGroups = (state.teamGroups || []).filter(
            (g) => (g.projects || []).includes(proj.name) || (g.clients || []).includes(proj.client)
          );
          const prevMemberNames = Array.from(
            new Set(
              affectedGroups.length
                ? affectedGroups.flatMap((g) => g.members || [])
                : (state.team || []).map((m) => m.name)
            )
          );
          state.exitedMembers = prevMemberNames.map((n) => {
            const rec = (state.team || []).find((m) => m.name === n);
            return rec
              ? { name: rec.name, initials: rec.initials, role: rec.role, workMode: rec.workMode || 'Office', email: rec.email || '', phone: rec.phone || '' }
              : { name: n, initials: n.slice(0, 2).toUpperCase(), role: 'Team Member', workMode: '—', email: '', phone: '' };
          });
          state.chatEnded = true;
          state.endedGroupName = affectedGroups.length ? affectedGroups.map((g) => g.name).join(', ') : proj.name;
          state.chat.push({
            id: 'm-' + Date.now(),
            sender: 'team',
            author: 'System',
            text: `Project "${proj.name}" was deleted. This chat is ended here.`,
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
            isRed: true,
          });
          state.projects = state.projects.filter((x) => x.id !== pid);
          if (Array.isArray(state.teamGroups)) {
            state.teamGroups = state.teamGroups
              .map((g) => ({
                ...g,
                projects: Array.isArray(g.projects) ? g.projects.filter((n) => n !== proj.name) : [],
              }))
              .filter((g) => !(affectedGroups.some((ag) => ag.id === g.id) && g.projects.length === 0));
          }
          if (selectedTeamCalProjectId === pid) selectedTeamCalProjectId = null;
          saveState();
          showToast('Project & chat ended', `"${proj.name}" removed; members marked Exited from group.`);
          render();
        }, 900);
      };
      const cancelHold = () => {
        clearTimeout(timer);
        row.classList.remove('holding');
      };
      row.addEventListener('mousedown', startHold);
      row.addEventListener('touchstart', startHold, { passive: true });
      row.addEventListener('mouseup', cancelHold);
      row.addEventListener('mouseleave', cancelHold);
      row.addEventListener('touchend', cancelHold);
      row.addEventListener('touchcancel', cancelHold);
    });

    mainContent.querySelectorAll('[data-set-my-status]').forEach((el) => {
      el.addEventListener('click', () => {
        const nextStatus = el.getAttribute('data-set-my-status');
        const me = (sessionEmail && ACCOUNTS[sessionEmail]) || {};
        const rec = state.team.find((m) => (m.email && m.email === sessionEmail) || m.name === me.name);
        if (rec) {
          rec.status = nextStatus;
          saveState();
          showToast('Status updated', `You are now marked as ${nextStatus}.`);
          render();
        }
      });
    });

    mainContent.querySelectorAll('[data-client-mark-att]').forEach((el) => {
      el.addEventListener('click', () => {
        const [memberName, status] = el.getAttribute('data-client-mark-att').split('|');
        if (!state.onSetAttendance) state.onSetAttendance = {};
      if (!Array.isArray(state.setLocations)) state.setLocations = [];
      if (!Array.isArray(state.scriptNotes)) state.scriptNotes = [];
        state.onSetAttendance[memberName] = {
          status,
          markedBy: state.clientProfile.company || state.clientProfile.name,
          markedAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          date: 'Today',
        };
        saveState();
        showToast(`Attendance marked: ${status}`, `${memberName} updated by ${state.clientProfile.company}.`);
        render();
      });
    });

    mainContent.querySelectorAll('[data-leave-act]').forEach((el) => {
      el.addEventListener('click', () => {
        const [id, status] = el.getAttribute('data-leave-act').split('|');
        const lr = state.leaveRequests.find((x) => x.id === id);
        if (!lr) return;
        lr.status = status;
        saveState();
        showToast(`Leave ${status}`, `${lr.member} has been notified.`);
        render();
      });
    });

    const dlBtn = $('#download-report-btn');
    if (dlBtn) dlBtn.addEventListener('click', downloadMonthlyReportCSV);
    const qaRep = $('#qa-report-btn');
    if (qaRep) qaRep.addEventListener('click', downloadMonthlyReportCSV);

    const checkinBtn = $('#checkin-btn');
    if (checkinBtn) {
      checkinBtn.addEventListener('click', () => {
        checkedIn = !checkedIn;
        showToast(checkedIn ? 'Checked in!' : 'Checked out');
        render();
      });
    }

    const leaveDateBtn = $('#leave-date-picker-btn');
    if (leaveDateBtn) {
      leaveDateBtn.addEventListener('click', () => {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const dows = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
        let pY = calYear;
        let pM = calMonth;
        let targetDays = 1;
        const pickedDates = [];

        const mountLeaveCal = (slideCls = '') => {
          const firstDay = new Date(pY, pM, 1).getDay();
          const daysInMonth = new Date(pY, pM + 1, 0).getDate();
          const mShort = monthNames[pM].slice(0, 3);
          const minDate = getMinSelectableDate();
          const cells = [];
          for (let i = 0; i < firstDay; i++) cells.push('<div class="mini-cal-day empty"></div>');
          for (let d = 1; d <= daysInMonth; d++) {
            const cellDate = new Date(pY, pM, d);
            cellDate.setHours(0, 0, 0, 0);
            const past = cellDate < minDate;
            const dayStr = String(d).padStart(2, '0');
            const fmt = `${dayStr} ${mShort}, ${pY}`;
            const isPicked = pickedDates.includes(fmt);
            cells.push(
              past
                ? `<button type="button" class="mini-cal-day past-disabled" disabled title="Must be at least 48 hours after current time">${d}</button>`
                : `<button type="button" class="mini-cal-day ${isPicked ? 'requested' : ''}" data-leave-day="${d}" title="Select ${fmt}">${d}</button>`
            );
          }

          openModal({
            title: `Map Leave Date${targetDays > 1 ? 's' : ''} (${pickedDates.length} / ${targetDays})`,
            subtitle: `Select ${targetDays} date${targetDays > 1 ? 's' : ''} (at least 48 hours from now).`,
            body: `
              <div class="card mini-cal mapping-mode" style="max-width:none">
                <div class="mini-cal-head">
                  <span class="mini-cal-title ${slideCls}">${monthNames[pM]} ${pY}</span>
                  <div class="mini-cal-nav">
                    <button type="button" class="mini-cal-btn" data-lp-shift="-1" aria-label="Previous month">‹</button>
                    <button type="button" class="mini-cal-btn" data-lp-shift="1" aria-label="Next month">›</button>
                  </div>
                </div>
                <div class="mini-cal-grid ${slideCls}">
                  ${dows.map((d) => `<div class="mini-cal-dow">${d}</div>`).join('')}
                  ${cells.join('')}
                </div>
                <div class="mini-cal-prompt">Map the requested date here (${pickedDates.length} / ${targetDays} selected · 48h+)</div>
              </div>`,
          });

          modalBody.querySelectorAll('[data-lp-shift]').forEach((b) => {
            b.addEventListener('click', () => {
              const delta = parseInt(b.getAttribute('data-lp-shift'), 10);
              const dt = new Date(pY, pM + delta, 1);
              pY = dt.getFullYear();
              pM = dt.getMonth();
              mountLeaveCal(delta > 0 ? 'cal-slide-next' : 'cal-slide-prev');
            });
          });
          modalBody.querySelectorAll('[data-leave-day]').forEach((b) => {
            b.addEventListener('click', () => {
              const dayStr = String(parseInt(b.getAttribute('data-leave-day'), 10)).padStart(2, '0');
              const formatted = `${dayStr} ${mShort}, ${pY}`;
              const idx = pickedDates.indexOf(formatted);
              if (idx >= 0) {
                pickedDates.splice(idx, 1);
                b.classList.remove('requested');
              } else {
                if (pickedDates.length >= targetDays) return;
                pickedDates.push(formatted);
                b.classList.add('requested');
              }
              const prompt = modalBody.querySelector('.mini-cal-prompt');
              if (prompt) prompt.textContent = `Map the requested date here (${pickedDates.length} / ${targetDays} selected · 48h+)`;
              if (pickedDates.length >= targetDays) {
                const joined = pickedDates.join(', ');
                const hidden = $('#leave-dates');
                const label = $('#leave-date-label');
                if (hidden) hidden.value = joined;
                if (label) {
                  label.textContent = joined;
                  label.style.color = '#1E3932';
                  label.style.fontWeight = '600';
                }
                closeModal();
                showToast('Leave dates selected', `${joined} ready to submit.`);
              } else {
                const rem = targetDays - pickedDates.length;
                showToast('Date selected', `${pickedDates.length}/${targetDays} mapped. Pick ${rem} more date${rem > 1 ? 's' : ''}.`);
              }
            });
          });
        };

        // Always ask number of days first before opening calendar mapping
        openModal({
          title: 'Request Leave Dates',
          subtitle: 'First choose how many days you want to map on the calendar.',
          body: `
            <form id="leave-days-form" class="list-stack">
              <div class="field">
                <label for="leave-days-input">Number of days</label>
                <input id="leave-days-input" class="input tabular-nums" type="number" min="1" max="10" value="1" required />
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                <button type="submit" class="btn-cream btn-sm">Start Mapping on Calendar</button>
              </div>
            </form>`,
        });
        $('#leave-days-form').addEventListener('submit', (e) => {
          e.preventDefault();
          targetDays = Math.max(1, Math.min(10, parseInt($('#leave-days-input').value, 10) || 1));
          mountLeaveCal('');
        });
      });
    }

    const leaveForm = $('#leave-form');
    if (leaveForm) {
      leaveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const picked = $('#leave-dates').value.trim();
        if (!picked) {
          showToast('Select a date', 'Click the calendar button to map your leave date.');
          return;
        }
        state.leaveRequests.unshift({
          id: 'lr-' + Date.now(),
          member: ACCOUNTS[sessionEmail].name,
          dates: picked,
          reason: $('#leave-reason').value.trim(),
          status: 'Pending',
        });
        saveState();
        showToast('Leave request submitted', `${picked} sent to Admin for approval.`);
        leaveForm.reset();
        const label = $('#leave-date-label');
        if (label) {
          label.textContent = 'Map leave date on calendar';
          label.style.color = '#788B83';
          label.style.fontWeight = '';
        }
      });
    }

    const drForm = $('#daily-report-form');
    if (drForm) {
      drForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.dailyReports.unshift({
          id: 'dr-' + Date.now(),
          member: ACCOUNTS[sessionEmail].name,
          date: 'Just now',
          summary: $('#dr-input').value.trim(),
        });
        saveState();
        showToast('Daily report submitted');
        render();
      });
    }

    const referForm = $('#refer-form');
    if (referForm) {
      referForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('#ref-name').value.trim();
        showToast('Referral submitted', `We'll reach out to ${name} and credit ₹10,000.`);
        referForm.reset();
      });
    }

    mainContent.querySelectorAll('[data-open-chat-members]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isEnded = Boolean(state.chatEnded);
        const assignedGroup = getAssignedTeamForClient(state.clientProfile.company);
        const members = isEnded && Array.isArray(state.exitedMembers) && state.exitedMembers.length
          ? state.exitedMembers
          : assignedGroup && Array.isArray(assignedGroup.members) && assignedGroup.members.length
            ? assignedGroup.members.map((n) => state.team.find((m) => m.name === n)).filter(Boolean)
            : state.team;
        const cl = state.clientProfile;
        openModal({
          title: isEnded
            ? `${state.endedGroupName || 'Group'} — Ended`
            : assignedGroup
              ? `${assignedGroup.name} — Members`
              : 'Team Members',
          subtitle: isEnded
            ? 'This chat is ended here. Previous members have exited.'
            : assignedGroup
              ? `Lead: ${assignedGroup.lead || '—'} · ${members.length} member${members.length !== 1 ? 's' : ''}`
              : `Showing ${members.length} LBG team member${members.length !== 1 ? 's' : ''}`,
          body: `
            <div class="list-stack">
              <div class="inner-row" style="justify-content:space-between;background:#F4F9F6;border-color:#D6E7DE">
                <div style="display:flex;align-items:center;gap:12px">
                  <div class="avatar" style="width:38px;height:38px;background:#00704A;color:#FFFFFF;border-radius:50%">${esc((cl.name || 'C').slice(0, 2).toUpperCase())}</div>
                  <div>
                    <strong style="font-size:14px;display:block">${esc(cl.name)} <span style="font-weight:400;font-size:11.5px;color:#586D64">(Client)</span></strong>
                    <span style="font-size:12px;color:#586D64">${esc(cl.email || '')}${cl.phone ? ` · ${esc(cl.phone)}` : ''}</span>
                  </div>
                </div>
                <span class="badge ${isEnded ? 'badge-red' : 'badge-green'}">${isEnded ? 'Exited from group' : 'Client'}</span>
              </div>
              <div class="divider-list">
                ${
                  members.length
                    ? members
                        .map(
                          (m) => `
                        <div class="divider-row" style="flex-wrap:wrap;gap:10px;${isEnded ? 'opacity:0.75' : ''}">
                          <div style="display:flex;align-items:center;gap:12px">
                            <div class="avatar" style="width:38px;height:38px;background:#E8F2ED;border-radius:10px">${esc(m.initials || (m.name || 'T').slice(0, 2).toUpperCase())}</div>
                            <div>
                              <strong style="font-size:14px;display:block">${esc(m.name)}${!isEnded && assignedGroup && assignedGroup.lead === m.name ? ' <span style="color:#00704A;font-size:11.5px;font-weight:600">· Lead</span>' : ''}</strong>
                              <span style="font-size:12px;color:#586D64">${esc(m.role || 'Team Member')} · ${esc(m.workMode || 'Office')}</span>
                              <span style="display:block;font-size:11.5px;color:#788B83">${esc(m.email || '')}${m.phone ? ` · ${esc(m.phone)}` : ''}</span>
                            </div>
                          </div>
                          <span class="badge ${isEnded ? 'badge-red' : getTeamStatusBadgeCls(m.status)}">${isEnded ? 'Exited from group' : esc(m.status || 'Available')}</span>
                        </div>`
                        )
                        .join('')
                    : '<p style="margin:0;font-size:13px;color:#788B83">No team members assigned yet.</p>'
                }
              </div>
            </div>`,
        });
      });
    });

    const chatForm = $('#chat-form');
    if (chatForm) {
      const msgs = $('#chat-messages');
      if (msgs) msgs.scrollTop = msgs.scrollHeight;
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = $('#chat-input').value.trim();
        if (!text) return;
        const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        state.chat.push({ id: 'm-' + Date.now(), sender: 'client', author: state.clientProfile.name, text, time });
        state.clientUpdates.unshift({ id: 'u-' + Date.now(), client: state.clientProfile.company, message: `New message: "${text}"`, timeAgo: 'Just now' });
        saveState();
        showToast('Message sent to LBG Team');
        render();
      });
    }

    const teamChatForm = $('#team-chat-form');
    if (teamChatForm) {
      const msgs = $('#team-chat-messages');
      if (msgs) msgs.scrollTop = msgs.scrollHeight;
      teamChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = $('#team-chat-input').value.trim();
        if (!text) return;
        const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        state.chat.push({ id: 'm-' + Date.now(), sender: 'team', author: 'LBG Team', text, time });
        saveState();
        showToast('Reply sent', `Visible now in ${state.clientProfile.company}'s Client Portal.`);
        render();
      });
    }

    const shareRefForm = $('#share-ref-form');
    if (shareRefForm) {
      shareRefForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = $('#ref-title-input').value.trim();
        const notes = $('#ref-notes-input').value.trim();
        if (!title || !notes) return;
        state.briefs.unshift({ id: 'b-' + Date.now(), title, client: state.clientProfile.company, updatedAt: 'Just now', notes });
        state.clientUpdates.unshift({ id: 'u-' + Date.now(), client: state.clientProfile.company, message: `Shared reference: "${title}"`, timeAgo: 'Just now' });
        saveState();
        showToast('Reference shared', 'Added to Team Portal scripts & briefs.');
        render();
      });
    }

    mainContent.querySelectorAll('[data-hold-cancel]').forEach((el) => {
      let holdTimer = null;
      let completed = false;
      const labelEl = el.querySelector('span');
      const startHold = () => {
        if (holdTimer) return;
        completed = false;
        el.classList.add('holding');
        if (labelEl) labelEl.textContent = 'Hold to cancel...';
        holdTimer = setTimeout(() => {
          completed = true;
          holdTimer = null;
          el.classList.remove('holding');
          const s = state.shoots.find((x) => x.id === el.getAttribute('data-hold-cancel'));
          if (!s) return;
          delete s.requestedDay;
          delete s.requestedMonthShort;
          delete s.requestedDateLabel;
          delete s.requestedDates;
          postRedDateMessage(
            'client',
            state.clientProfile.name,
            `Date reschedule cancelled for ${s.title}. Keeping original confirmed date: ${s.dateLabel}.`
          );
          saveState();
          showToast('Request cancelled', `${s.dateLabel} remains your confirmed shoot date.`);
          render();
        }, 900);
      };
      const stopHold = (showHint = false) => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
          el.classList.remove('holding');
          if (labelEl) labelEl.textContent = 'Date Requested';
          if (showHint && !completed) {
            showToast('Hold to cancel', 'Press and hold "Date Requested" to revert.');
          }
        }
      };
      el.addEventListener('pointerdown', startHold);
      el.addEventListener('pointerup', () => stopHold(true));
      el.addEventListener('pointerleave', () => stopHold(false));
      el.addEventListener('pointercancel', () => stopHold(false));
    });

    const addEmpBtn = $('#add-emp-btn');
    if (addEmpBtn) addEmpBtn.addEventListener('click', openAddEmployeeModal);

    const adminNewProjectBtn = $('#admin-new-project-btn');
    if (adminNewProjectBtn) {
      adminNewProjectBtn.addEventListener('click', () => {
        openModal({
          title: 'Create New Project',
          subtitle: 'Assign one or more customers, video count, duration, and delivery timeline.',
          wide: true,
          body: `
            <form id="admin-np-form" class="list-stack">
              <div class="field">
                <label for="anp-title">Project Title</label>
                <input id="anp-title" class="input" required placeholder="e.g. Q1 Brand Launch Campaign" />
              </div>
              <div class="field">
                <label>Assign Customer(s) <span style="font-weight:400;color:#788B83">(check 1 or more)</span></label>
                <div class="wa-check-list">
                  ${state.clients
                    .map(
                      (c) => `
                    <label class="wa-check-row">
                      <input type="checkbox" name="anp-clients" value="${esc(c.name)}" />
                      <span style="flex:1"><strong>${esc(c.name)}</strong> <span style="color:#788B83;font-size:12px">· ${esc(c.contact)}</span></span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>
              <div class="grid-3">
                <div class="field">
                  <label for="anp-videos">Number of Videos</label>
                  <input id="anp-videos" class="input tabular-nums" type="number" min="1" max="100" value="4" required />
                </div>
                <div class="field">
                  <label for="anp-duration">Duration Each (MM:SS)</label>
                  <input id="anp-duration" class="input tabular-nums" type="text" inputmode="numeric" maxlength="5" value="00:45" placeholder="MM:SS" required />
                </div>
                <div class="field">
                  <label for="anp-timeline">Time Limit</label>
                  <select id="anp-timeline" class="select">
                    <option value="Under 30 days">Under 30 days</option>
                    <option value="60 days">60 days</option>
                    <option value="120 days">120 days</option>
                    <option value="1 year">1 year</option>
                    <option value="No time limit">No time limit</option>
                  </select>
                </div>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                <button type="submit" class="btn-cream btn-sm">Create Project</button>
              </div>
            </form>
          `,
        });

        const dur = $('#anp-duration');
        if (dur) {
          dur.addEventListener('input', () => {
            const digits = dur.value.replace(/\D/g, '').slice(0, 4);
            dur.value = digits.length >= 3 ? `${digits.slice(0, 2)}:${String(Math.min(59, parseInt(digits.slice(2), 10) || 0)).padStart(digits.slice(2).length, '0')}` : digits;
          });
        }

        $('#admin-np-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const title = $('#anp-title').value.trim();
          const customers = Array.from(modalBody.querySelectorAll('input[name="anp-clients"]:checked')).map((i) => i.value);
          if (!customers.length) {
            showToast('Select a customer', 'Check at least one customer for this project.');
            return;
          }
          const videoCount = parseInt($('#anp-videos').value, 10) || 1;
          const videoDuration = $('#anp-duration').value.trim() || '00:45';
          const timeline = $('#anp-timeline').value;
          state.projects.unshift({
            id: 'p-' + Date.now(),
            name: title,
            client: customers.join(', '),
            videoCount,
            videoDuration,
            timeline,
            progress: 0,
            status: 'Planning',
            nextMilestone: 'Assign Team & Script',
            dueDate: timeline,
            lead: 'Unassigned',
          });
          saveState();
          closeModal();
          showToast('Project created!', `${title} (${videoCount} × ${videoDuration}, ${timeline}).`);
          render();
        });
      });
    }

    const findOtherTeamForMember = (memberName, excludeGroupId = null) =>
      (state.teamGroups || []).find((g) => g.id !== excludeGroupId && (g.members || []).includes(memberName)) || null;

    const promptAlreadyAssigned = (memberName, otherTeamName, onConfirm, onCancel) => {
      const overlay = document.createElement('div');
      overlay.className = 'confirm-overlay';
      overlay.innerHTML = `
        <div class="confirm-card" role="alertdialog" aria-modal="true">
          <h4>Already Assigned</h4>
          <p>Selected employee (<strong>${esc(memberName)}</strong>) has already been assigned to a different team (<strong>${esc(otherTeamName)}</strong>). Would you still like to add him/her here?</p>
          <div class="modal-actions">
            <button type="button" class="btn-ghost" data-cf-cancel>Cancel</button>
            <button type="button" class="btn-outline btn-sm btn-hold-paid status-green" data-cf-yes><span>Yes</span></button>
          </div>
        </div>`;
      document.body.appendChild(overlay);

      const close = () => overlay.remove();
      overlay.querySelector('[data-cf-cancel]').addEventListener('click', () => {
        close();
        if (onCancel) onCancel();
      });

      const yesBtn = overlay.querySelector('[data-cf-yes]');
      const labelEl = yesBtn.querySelector('span');
      let holdTimer = null;
      let done = false;
      const startHold = () => {
        if (holdTimer) return;
        done = false;
        yesBtn.classList.add('holding');
        if (labelEl) labelEl.textContent = 'Hold to confirm...';
        holdTimer = setTimeout(() => {
          done = true;
          holdTimer = null;
          close();
          if (onConfirm) onConfirm();
        }, 900);
      };
      const stopHold = (hint = false) => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
          yesBtn.classList.remove('holding');
          if (labelEl) labelEl.textContent = 'Yes';
          if (hint && !done) showToast('Hold to confirm', 'Press and hold "Yes" to add this employee.');
        }
      };
      yesBtn.addEventListener('pointerdown', startHold);
      yesBtn.addEventListener('pointerup', () => stopHold(true));
      yesBtn.addEventListener('pointerleave', () => stopHold(false));
      yesBtn.addEventListener('pointercancel', () => stopHold(false));
    };

    const bindAssignedGuard = (container, excludeGroupId = null) => {
      if (!container) return;
      container.querySelectorAll('input[type="checkbox"][data-assigned-team]').forEach((cb) => {
        cb.addEventListener('change', () => {
          if (!cb.checked) return;
          const otherTeam = cb.getAttribute('data-assigned-team');
          if (!otherTeam) return;
          cb.checked = false;
          promptAlreadyAssigned(
            cb.value,
            otherTeam,
            () => {
              cb.checked = true;
              showToast('Confirmed', `${cb.value} selected to add to this team.`);
            },
            () => {
              cb.checked = false;
            }
          );
        });
      });
      void excludeGroupId;
    };

    const newTeamGroupBtn = $('#new-team-group-btn');
    if (newTeamGroupBtn) {
      newTeamGroupBtn.addEventListener('click', () => {
        openModal({
          title: 'Create a Team',
          subtitle: 'Name your team, link project(s), and check in members.',
          wide: true,
          body: `
            <form id="new-tg-form" class="list-stack">
              <div class="field">
                <label for="tg-name-input">Team Name</label>
                <input id="tg-name-input" class="input" required placeholder="e.g. Commercial Squad C" />
              </div>
              <div class="field">
                <label>Link Project(s) to Team</label>
                <div class="wa-check-list">
                  ${state.projects
                    .map(
                      (p) => `
                    <label class="wa-check-row">
                      <input type="checkbox" name="tg-projects" value="${esc(p.name)}" />
                      <span><strong>${esc(p.name)}</strong> <span style="color:#788B83;font-size:12px">· ${esc(p.client)}</span></span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>
              <div class="field">
                <label>Add Team Members</label>
                <div class="wa-check-list">
                  ${state.team
                    .map((m) => {
                      const other = findOtherTeamForMember(m.name);
                      return `
                    <label class="wa-check-row ${other ? 'already-assigned' : ''}">
                      <input type="checkbox" name="tg-members" value="${esc(m.name)}" ${other ? `data-assigned-team="${esc(other.name)}"` : ''} />
                      <div class="avatar" style="width:28px;height:28px;font-size:10.5px">${esc(m.initials)}</div>
                      <span><strong>${esc(m.name)}</strong> <span style="color:#788B83;font-size:12px">· ${esc(m.role)}${other ? ` (in ${esc(other.name)})` : ''}</span></span>
                    </label>`;
                    })
                    .join('')}
                </div>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                <button type="submit" class="btn-cream btn-sm">Create Team</button>
              </div>
            </form>`,
        });
        bindAssignedGuard(modalBody, null);
        $('#new-tg-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = $('#tg-name-input').value.trim();
          const projects = Array.from(modalBody.querySelectorAll('input[name="tg-projects"]:checked')).map((i) => i.value);
          const members = Array.from(modalBody.querySelectorAll('input[name="tg-members"]:checked')).map((i) => i.value);
          if (!name) return;
          if (!Array.isArray(state.teamGroups)) state.teamGroups = [];
          const clients = Array.from(
            new Set(
              projects.flatMap((pn) => {
                const pr = state.projects.find((x) => x.name === pn);
                return pr ? pr.client.split(',').map((c) => c.trim()) : [];
              })
            )
          );
          state.teamGroups.unshift({ id: 'tg-' + Date.now(), name, lead: members[0] || '', members, clients, projects });
          saveState();
          closeModal();
          showToast('Team created', `${name} created with ${members.length} member(s).`);
          render();
        });
      });
    }

    mainContent.querySelectorAll('[data-add-members]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = (state.teamGroups || []).find((g) => g.id === btn.getAttribute('data-add-members'));
        if (!group) return;
        const available = state.team.filter((m) => !(group.members || []).includes(m.name));
        openModal({
          title: `Add Members to ${group.name}`,
          subtitle: 'Check members to add them to this team.',
          body: available.length
            ? `<form id="add-members-form" class="list-stack">
                <div class="wa-check-list">
                  ${available
                    .map((m) => {
                      const other = findOtherTeamForMember(m.name, group.id);
                      return `
                    <label class="wa-check-row ${other ? 'already-assigned' : ''}">
                      <input type="checkbox" name="am-members" value="${esc(m.name)}" ${other ? `data-assigned-team="${esc(other.name)}"` : ''} />
                      <div class="avatar" style="width:28px;height:28px;font-size:10.5px">${esc(m.initials)}</div>
                      <span><strong>${esc(m.name)}</strong> <span style="color:#788B83;font-size:12px">· ${esc(m.role)}${other ? ` (in ${esc(other.name)})` : ''}</span></span>
                    </label>`;
                    })
                    .join('')}
                </div>
                <div class="modal-actions">
                  <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                  <button type="submit" class="btn-cream btn-sm">Add Selected</button>
                </div>
              </form>`
            : '<p style="font-size:13px;color:#788B83;margin:6px 0">All team members are already in this group.</p>',
        });
        bindAssignedGuard(modalBody, group.id);
        const form = $('#add-members-form');
        if (form) {
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const picked = Array.from(modalBody.querySelectorAll('input[name="am-members"]:checked')).map((i) => i.value);
            if (!Array.isArray(group.members)) group.members = [];
            picked.forEach((n) => { if (!group.members.includes(n)) group.members.push(n); });
            saveState();
            closeModal();
            showToast('Members added', `${picked.length} added to ${group.name}.`);
            render();
          });
        }
      });
    });

    // 3-dot WhatsApp-style member action menu: Make Lead / Assign to different team / Kick out
    mainContent.querySelectorAll('[data-wa-dots]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.wa-dots-menu').forEach((m) => m.remove());
        const [groupId, memberName] = btn.getAttribute('data-wa-dots').split('|');
        const group = (state.teamGroups || []).find((g) => g.id === groupId);
        if (!group) return;
        const others = (state.teamGroups || []).filter((g) => g.id !== groupId);

        const menu = document.createElement('div');
        menu.className = 'wa-dots-menu';
        menu.innerHTML = `
          <button type="button" class="wa-menu-item" data-wa-lead>Make Team Lead</button>
          ${others.map((o) => `<button type="button" class="wa-menu-item" data-wa-move="${esc(o.id)}">Move to ${esc(o.name)}</button>`).join('')}
          <button type="button" class="wa-menu-item danger hold-del-btn" data-wa-kick><span>Hold to Kick out of team</span></button>
        `;
        btn.parentElement.appendChild(menu);

        menu.querySelector('[data-wa-lead]').addEventListener('click', () => {
          group.lead = memberName;
          saveState();
          showToast('Team Lead updated', `${memberName} is now lead of ${group.name}.`);
          render();
        });
        menu.querySelectorAll('[data-wa-move]').forEach((mv) => {
          mv.addEventListener('click', () => {
            const target = (state.teamGroups || []).find((g) => g.id === mv.getAttribute('data-wa-move'));
            if (!target) return;
            group.members = (group.members || []).filter((n) => n !== memberName);
            if (group.lead === memberName) group.lead = group.members[0] || '';
            if (!Array.isArray(target.members)) target.members = [];
            if (!target.members.includes(memberName)) target.members.push(memberName);
            saveState();
            showToast('Member moved', `${memberName} moved to ${target.name}.`);
            render();
          });
        });
        attachHoldCommit(
          menu.querySelector('[data-wa-kick]'),
          () => {
            group.members = (group.members || []).filter((n) => n !== memberName);
            if (group.lead === memberName) group.lead = group.members[0] || '';
            saveState();
            showToast('Removed from team', `${memberName} removed from ${group.name}.`);
            render();
          },
          'Press & hold to remove this member from the team.'
        );
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.wa-dots-menu') && !e.target.closest('[data-wa-dots]')) {
        document.querySelectorAll('.wa-dots-menu').forEach((m) => m.remove());
      }
    });

    const activateCalendarMapping = (id, daysCount, triggerBtn) => {
      mappingShootId = id;
      mappingTargetDays = daysCount;
      mappingDraftDates = [];
      const calEl = mainContent.querySelector('.mini-cal');
      mainContent.querySelectorAll('[data-reschedule]').forEach((b) => {
        const isThis = b === triggerBtn;
        b.className = isThis ? 'btn-cream btn-sm' : 'btn-outline btn-sm';
        b.textContent = isThis ? 'Cancel Mapping' : 'Re schedule my dates';
      });
      if (calEl) {
        calEl.style.overflow = 'visible';
        calEl.classList.add('mapping-mode');
        const bar = calEl.querySelector('.mini-cal-legend, .mini-cal-prompt');
        if (bar) bar.outerHTML = `<div class="mini-cal-prompt">Map the requested date here (0 / ${mappingTargetDays} selected · 48h+)</div>`;
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const mShort = monthNames[calMonth].slice(0, 3);
        const minDate = getMinSelectableDate();
        const activeShoot = state.shoots.find((x) => x.id === id);
        calEl.querySelectorAll('.mini-cal-day:not(.empty)').forEach((dayBtn) => {
          const d = parseInt(dayBtn.textContent, 10);
          const cellDate = new Date(calYear, calMonth, d);
          cellDate.setHours(0, 0, 0, 0);
          dayBtn.classList.remove('busy-conflict');
          dayBtn.removeAttribute('data-busy-day');
          if (cellDate < minDate) {
            dayBtn.classList.add('past-disabled');
            dayBtn.disabled = true;
            dayBtn.removeAttribute('data-map-day');
            dayBtn.title = 'Must be at least 48 hours after current time';
          } else {
            const conflicts = getBusyTeamMembersOnDate(d, mShort, activeShoot ? activeShoot.client : null, id);
            dayBtn.classList.remove('past-disabled');
            dayBtn.disabled = false;
            if (conflicts.length) {
              dayBtn.classList.add('busy-conflict');
              dayBtn.removeAttribute('data-map-day');
              dayBtn.setAttribute('data-busy-day', String(d));
              dayBtn.title = `Conflict: ${conflicts.map((c) => c.member).join(', ')} busy`;
            } else {
              dayBtn.setAttribute('data-map-day', String(d));
              dayBtn.title = `Map to ${d} ${mShort} ${calYear}`;
            }
          }
        });
        bindCalendarDayButtons(calEl);
      }
    };

    mainContent.querySelectorAll('[data-reschedule]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-reschedule');
        const calEl = mainContent.querySelector('.mini-cal');
        if (mappingShootId === id) {
          mappingShootId = null;
          mappingDraftDates = [];
          if (calEl) calEl.classList.remove('mapping-mode');
          el.className = 'btn-outline btn-sm';
          el.textContent = 'Re schedule my dates';
          const prompt = calEl ? calEl.querySelector('.mini-cal-prompt') : null;
          if (prompt) prompt.outerHTML = `<div class="mini-cal-legend"><span><i class="legend-dot"></i> Shoot</span><span><i class="legend-dot yellow"></i> Pending</span><span><i class="legend-ring"></i> Today</span></div>`;
          setTimeout(() => {
            if (calEl && !mappingShootId) calEl.style.overflow = '';
            render();
          }, 640);
          return;
        }

        // First ask how many days to distribute new dates across
        openModal({
          title: 'Re schedule my dates',
          subtitle: 'Choose how many days to distribute your new shoot dates (available 48+ hours from now).',
          body: `
            <form id="resch-days-form" class="list-stack">
              <div class="field">
                <label for="resch-days-input">Number of days</label>
                <input id="resch-days-input" class="input tabular-nums" type="number" min="1" max="10" value="3" required />
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-ghost" data-close-modal>Cancel</button>
                <button type="submit" class="btn-cream btn-sm">Start Mapping on Calendar</button>
              </div>
            </form>`,
        });
        $('#resch-days-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const days = Math.max(1, Math.min(10, parseInt($('#resch-days-input').value, 10) || 1));
          closeModal();
          activateCalendarMapping(id, days, el);
          showToast('Calendar ready', `Pick ${days} date${days > 1 ? 's' : ''} at least 48 hours from now.`);
        });
      });
    });

    bindCalendarDayButtons(mainContent.querySelector('.mini-cal'));

    mainContent.querySelectorAll('[data-approve-date]').forEach((el) => {
      el.addEventListener('click', () => {
        const s = state.shoots.find((x) => x.id === el.getAttribute('data-approve-date'));
        if (!s || (!s.requestedDay && !(s.requestedDates && s.requestedDates.length))) return;
        const confirmed = s.requestedDates && s.requestedDates.length
          ? s.requestedDates
          : [{ dayNum: s.requestedDay, monthShort: s.requestedMonthShort, dateLabel: s.requestedDateLabel }];
        s.confirmedDates = confirmed;
        s.dayNum = confirmed[0].dayNum;
        s.monthShort = confirmed[0].monthShort;
        s.dateLabel = confirmed.map((d) => d.dateLabel).join(', ');
        delete s.requestedDay;
        delete s.requestedMonthShort;
        delete s.requestedDateLabel;
        delete s.requestedDates;
        s.status = 'Confirmed';

        const assignedTeam = getAssignedTeamForClient(s.client);
        const approver = assignedTeam ? assignedTeam.name : 'Assigned Team';
        postRedDateMessage(
          'team',
          approver,
          `Shoot dates approved for ${s.title}: ${s.dateLabel}.`
        );
        state.notifications.unshift({
          id: 'nc-' + Date.now(),
          portal: 'client',
          title: 'Shoot Dates Approved',
          detail: `${approver} confirmed ${s.title} for ${s.dateLabel}.`,
          time: 'Just now',
          read: false,
        });
        saveState();
        showToast('Dates approved!', `${s.dateLabel} confirmed by ${approver}.`);
        render();
      });
    });

    const revSelect = $('#rev-timeframe');
    if (revSelect) {
      revSelect.addEventListener('change', (e) => {
        revenueTimeframe = e.target.value;
        render();
      });
    }

    const tooltip = $('#chart-tooltip');
    if (tooltip) {
      mainContent.querySelectorAll('.chart-point').forEach((pt) => {
        pt.addEventListener('mouseenter', () => {
          tooltip.innerHTML = `<strong>${pt.getAttribute('data-label')}</strong> · ${pt.getAttribute('data-val')}`;
          tooltip.style.left = `${pt.getAttribute('data-px')}%`;
          tooltip.style.top = `${pt.getAttribute('data-py')}%`;
          tooltip.classList.remove('hidden');
        });
        pt.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      });
    }
  }

  function setFaviconShape(isSquare) {
    const link = document.querySelector('link[rel="icon"]');
    if (!link) return;
    const shape = isSquare
      ? "<rect x='4' y='4' width='56' height='56' rx='12' fill='%2300704A'/>"
      : "<circle cx='32' cy='32' r='30' fill='%2300704A'/>";
    link.href = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E${shape}%3Ctext x='32' y='40' text-anchor='middle' font-family='Georgia,serif' font-weight='700' font-size='22' fill='%23FFFFFF'%3ELBG%3C/text%3E%3C/svg%3E`;
  }

  /* ---------- Main Render ---------- */
  function render() {
    if (!sessionEmail || !ACCOUNTS[sessionEmail]) {
      loginScreen.classList.remove('hidden');
      appShell.classList.add('hidden');
      document.body.classList.remove('role-staff');
      setFaviconShape(false);
      document.title = 'Local Brand Gurus — Sign In';
      return;
    }

    loginScreen.classList.add('hidden');
    appShell.classList.remove('hidden');

    const account = ACCOUNTS[sessionEmail];
    const portal = account.portal;
    const isStaff = portal === 'team' || portal === 'admin';
    document.body.classList.toggle('role-staff', isStaff);
    setFaviconShape(isStaff);
    document.title = portal === 'client' ? 'hello guru' : 'Local Brand Gurus';

    if (headerRoleLabel) headerRoleLabel.textContent = account.roleLabel;
    headerAvatar.textContent = account.initials;
    headerName.textContent = portal === 'client' ? state.clientProfile.name : account.name;

    const navItems = getNavConfig(portal);
    sidebarNav.innerHTML = navItems
      .map((item) => {
        const active = activePages[portal] === item.id;
        return `
        <button class="nav-item ${active ? 'active' : ''}" data-side-nav="${item.id}" title="${esc(item.label)}" type="button">
          <span class="nav-icon">${ico(item.icon)}</span>
          <span class="nav-label">${esc(item.label)}</span>
          ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
        </button>`;
      })
      .join('');

    sidebarNav.querySelectorAll('[data-side-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextPage = btn.getAttribute('data-side-nav');
        if (nextPage === activePages[portal]) {
          closeDrawer();
          return;
        }
        activePages[portal] = nextPage;
        closeDrawer();
        showBuffer(420, 'Loading section...');
        render();
      });
    });

    mainContent.innerHTML =
      portal === 'client' ? renderClient() : portal === 'team' ? renderTeam() : renderAdmin();

    renderNotifications();
    bindDynamicEvents();
    enhanceSelects(mainContent);
  }

  /* ---------- Custom Theme-Matched Dropdowns ---------- */
  function enhanceSelects(root) {
    if (!root) return;
    root.querySelectorAll('select.select').forEach((sel) => {
      if (sel.dataset.enhanced === '1') return;
      sel.dataset.enhanced = '1';

      const isCompact = sel.classList.contains('select-sm');
      const wrap = document.createElement('div');
      wrap.className = `lbg-select${isCompact ? ' compact' : ''}`;
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      sel.classList.add('lbg-select-native');

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'lbg-select-trigger';
      const labelSpan = document.createElement('span');
      const currentOpt = sel.options[sel.selectedIndex];
      labelSpan.textContent = currentOpt ? currentOpt.text : '';
      const chev = document.createElement('span');
      chev.innerHTML = '<svg class="lbg-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
      trigger.appendChild(labelSpan);
      trigger.appendChild(chev.firstChild);
      wrap.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'lbg-select-menu';
      Array.from(sel.options).forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `lbg-select-option${opt.selected ? ' selected' : ''}`;
        btn.textContent = opt.text;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          sel.value = opt.value;
          labelSpan.textContent = opt.text;
          menu.querySelectorAll('.lbg-select-option').forEach((o) => o.classList.toggle('selected', o === btn));
          wrap.classList.remove('open');
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(btn);
      });
      wrap.appendChild(menu);

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !wrap.classList.contains('open');
        document.querySelectorAll('.lbg-select.open').forEach((openWrap) => {
          if (openWrap !== wrap) openWrap.classList.remove('open');
        });
        wrap.classList.toggle('open', willOpen);
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lbg-select')) {
      document.querySelectorAll('.lbg-select.open').forEach((w) => w.classList.remove('open'));
    }
  });

  render();
  showBuffer(900, 'Loading Local Brand Gurus...');

  /* ---------- Silky Smooth Sliding Typing Caret ---------- */
  (function initSmoothCaret() {
    const SUPPORTED = 'input[type="text"], input[type="email"], input[type="password"], input[type="number"], input:not([type]), textarea';
    const caret = document.createElement('div');
    caret.className = 'smooth-caret';
    caret.setAttribute('aria-hidden', 'true');
    document.body.appendChild(caret);

    const mirror = document.createElement('div');
    mirror.setAttribute('aria-hidden', 'true');
    Object.assign(mirror.style, {
      position: 'fixed',
      top: '-9999px',
      left: '-9999px',
      visibility: 'hidden',
      pointerEvents: 'none',
      whiteSpace: 'pre-wrap',
      wordWrap: 'break-word',
      overflow: 'hidden',
      boxSizing: 'border-box',
    });
    document.body.appendChild(mirror);

    document.body.classList.add('smooth-caret-active');

    let activeEl = null;
    let blinkTimer = null;

    function getCaretCoords(el) {
      const style = window.getComputedStyle(el);
      const isTextarea = el.tagName === 'TEXTAREA';
      const rect = el.getBoundingClientRect();

      const props = [
        'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing',
        'lineHeight', 'textTransform', 'paddingTop', 'paddingRight', 'paddingBottom',
        'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth',
        'borderLeftWidth', 'textAlign',
      ];
      props.forEach((p) => { mirror.style[p] = style[p]; });

      mirror.style.width = `${rect.width}px`;
      mirror.style.height = isTextarea ? `${rect.height}px` : 'auto';
      mirror.style.whiteSpace = isTextarea ? 'pre-wrap' : 'pre';

      const pos = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
      const rawText = el.value.slice(0, pos);
      const displayText = el.type === 'password' ? '•'.repeat(rawText.length) : rawText;

      mirror.textContent = displayText;
      const marker = document.createElement('span');
      marker.textContent = '\u200b';
      mirror.appendChild(marker);

      const mRect = mirror.getBoundingClientRect();
      const sRect = marker.getBoundingClientRect();
      const fontSize = parseFloat(style.fontSize) || 14;
      const caretH = Math.max(16, Math.round(fontSize * 1.28));

      let x = rect.left + (sRect.left - mRect.left) - el.scrollLeft;
      let y = rect.top + (sRect.top - mRect.top) - el.scrollTop;

      if (!isTextarea) {
        y = rect.top + (rect.height - caretH) / 2;
      }

      // Clamp cleanly inside input inner box
      const padL = parseFloat(style.paddingLeft) || 0;
      const padR = parseFloat(style.paddingRight) || 0;
      x = Math.max(rect.left + padL - 1, Math.min(x, rect.right - padR));

      return { x, y, h: caretH };
    }

    function updateCaret(immediate = false) {
      if (!activeEl || !document.body.contains(activeEl)) {
        caret.classList.remove('visible', 'blinking');
        return;
      }
      const { x, y, h } = getCaretCoords(activeEl);
      if (immediate) {
        caret.style.transition = 'none';
      } else {
        caret.style.transition = '';
      }
      caret.style.height = `${h}px`;
      caret.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (immediate) void caret.offsetWidth;
      caret.style.transition = '';
      caret.classList.add('visible');

      caret.classList.remove('blinking');
      clearTimeout(blinkTimer);
      blinkTimer = setTimeout(() => {
        if (activeEl) caret.classList.add('blinking');
      }, 420);
    }

    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.matches && e.target.matches(SUPPORTED)) {
        activeEl = e.target;
        updateCaret(true);
      }
    });

    document.addEventListener('focusout', (e) => {
      if (e.target === activeEl) {
        activeEl = null;
        clearTimeout(blinkTimer);
        caret.classList.remove('visible', 'blinking');
      }
    });

    ['input', 'keydown', 'keyup', 'click', 'scroll', 'mouseup'].forEach((evt) => {
      document.addEventListener(
        evt,
        () => {
          if (activeEl) requestAnimationFrame(() => updateCaret(false));
        },
        true
      );
    });

    window.addEventListener('resize', () => {
      if (activeEl) updateCaret(true);
    });
  })();
})();
