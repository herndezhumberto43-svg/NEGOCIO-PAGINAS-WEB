/* =========================================================
   Carnitas estilo Michoacán · La Güera Luna — interacciones
   Todos los datos provienen de la ficha de Google Maps del negocio.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- CONFIGURACIÓN DEL NEGOCIO ---------- */
  const CONFIG = {
    nombre: 'Carnitas estilo Michoacán la Güera Luna',
    telefono: '983 339 5942',
    whatsapp: '529833395942',            // +52 983 339 5942
    direccion: 'C. 140 587, Nora Quintana, 97238 Mérida, Yuc.',
    zonaHoraria: 'America/Merida',
    // Pega aquí los enlaces oficiales cuando los tengas.
    // Mientras estén vacíos, los botones abren una búsqueda del negocio en cada red.
    facebook: '',
    instagram: '',
    // Horario: 0=domingo … 6=sábado. null = cerrado
    horario: {
      0: [7, 16], 1: [7, 16], 2: null, 3: [7, 16], 4: [7, 16], 5: [7, 16], 6: [7, 16]
    }
  };

  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const DIAS_C = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const MESES_C = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  /* ---------- MENÚ (del letrero) ---------- */
  const CUTS = [
    { id: 'Maciza',  emoji: '🥩', desc: 'Carne magra de cerdo, suave y jugosa.' },
    { id: 'Cuerito', emoji: '✨', desc: 'La piel del cerdo, suavecita. “Muy ricas las de cueritos” — Manuel M.' },
    { id: 'Buche',   emoji: '🔥', desc: 'Estómago de cerdo, de textura única. Para conocedores.' },
    { id: 'Orejita', emoji: '👂', desc: 'Oreja de cerdo, suave y con carácter.' },
    { id: 'Surtido', emoji: '🎉', desc: 'Un poco de todo en un mismo antojo.' }
  ];
  const PRES = [
    { id: 'Tacos',       icon: '🌮', unit: 'pza', desc: 'Con tortilla hecha a mano.' },
    { id: 'Tortas',      icon: '🥖', unit: 'pza', desc: 'Bien servidas de carnitas.' },
    { id: 'Quesadillas', icon: '🫓', unit: 'pza', desc: 'En tortilla hecha a mano.' },
    { id: 'Por gramaje', icon: '⚖️', unit: 'g',   desc: 'Para llevar a la familia.' }
  ];

  /* ---------- RESEÑAS (Google Maps) ---------- */
  const REVIEWS = [
    { n: 'Jorge Ascencio Cabrera', m: 'Local Guide · 127 reseñas', r: 5, t: 'hace 2 meses', x: 'Exlente servicio y atención la comida muy buena 🫶', s: true, tags: [] },
    { n: 'Manuel Forjaz Secca', m: 'Local Guide · 13 reseñas', r: 5, t: 'hace un año', x: 'Super amables! Tortilla hecha a mano y carnitas deliciosas', s: true, tags: ['$1–100'] },
    { n: 'Salvador Carmona Cespedes', m: '37 reseñas en Mérida', r: 5, t: 'hace 2 años', x: 'Para verdaderos conocedores en carnitas estilo Michoacán, muy ricas, las salsas también, muy buena atención y muy amables…', tags: ['Para llevar', 'Brunch', '$1–100'] },
    { n: 'Miguel Acuapan A.', m: '14 reseñas en Mérida', r: 5, t: 'hace 2 años', x: 'Carnitas de muy buen sabor y sazón, el servicio es amable y rápido.', tags: ['Comer en el lugar', '$1–100'] },
    { n: 'Manuel Martinez', m: '27 reseñas en Mérida', r: 5, t: 'hace un año', x: 'Muy ricas las de cueritos delicioso!! Y la atención muy buena', s: true, tags: [] },
    { n: 'Joliveth De la cruz Q.', m: 'Reseña en Google', r: 5, t: 'hace 8 meses', x: 'Todo muy limpio. El lugar muy cómodo. La comida deliciosa…', tags: [] },
    { n: 'taurstilo', m: 'Reseña en Google', r: 5, t: 'hace 7 meses', x: 'Muy buena atención de su propietario, un señor muy amable, la comida es…', tags: [] },
    { n: 'Jesus Perales', m: '167 reseñas en Mérida', r: 4, t: 'hace 2 años', x: 'Sin estacionamiento, atención rápida, le falta un poquito de sazón a la carne, salsas picositas y de buen sabor, precios accesibles…', tags: ['Comer en el lugar', 'Desayuno', '$1–100'] }
  ];
  const AV_COLORS = ['#e3245c', '#c26a2b', '#2f7d5b', '#3b5ba5', '#8a3ab9', '#d18b00', '#0f7c8c', '#b8164a'];

  /* ---------- Horas concurridas (jueves, aprox. Google Maps) 7a–3p ---------- */
  const BUSY = [0.42, 0.6, 0.78, 0.86, 0.8, 0.56, 0.45, 0.36, 0.3];
  const BUSY_PEAK = 4; // 11 a.m.

  /* ---------- helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const enc = encodeURIComponent;
  const mapsQuery = enc(`${CONFIG.nombre}, ${CONFIG.direccion}`);
  const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const DIR_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
  const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${enc(msg)}`;
  const buzz = (ms = 8) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hora actual en Mérida
  function nowMerida() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG.zonaHoraria, year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', hour12: false, weekday: 'short'
    }).formatToParts(new Date());
    const g = (t) => parts.find(p => p.type === t).value;
    const h = +g('hour') % 24, m = +g('minute');
    const d = new Date(+g('year'), +g('month') - 1, +g('day'));
    return { date: d, dow: d.getDay(), h, m, mins: h * 60 + m };
  }
  const fmtHour = (h, m = 0) => {
    const ap = h >= 12 ? 'p.m.' : 'a.m.';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh}:${String(m).padStart(2, '0')} ${ap}`;
  };

  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2300);
  }

  /* ---------- enlaces dinámicos ---------- */
  $$('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank'; a.rel = 'noopener';
  });
  $$('[data-maps]').forEach(a => a.href = MAPS_URL);
  $$('[data-directions]').forEach(a => a.href = DIR_URL);
  const social = {
    facebook: CONFIG.facebook || `https://www.facebook.com/search/top?q=${enc('Carnitas la Güera Luna Mérida')}`,
    instagram: CONFIG.instagram || `https://www.instagram.com/explore/search/keyword/?q=${enc('carnitas la güera mérida')}`
  };
  $$('[data-social]').forEach(a => a.href = social[a.dataset.social]);
  $('#mapFrame').src = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
  $('#year').textContent = new Date().getFullYear();
  $('#copyAddr').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(CONFIG.direccion); toast('📋 Dirección copiada'); }
    catch (e) { toast(CONFIG.direccion); }
  });

  /* ---------- estado abierto / cerrado ---------- */
  function updateStatus() {
    const n = nowMerida();
    const pill = $('#statusPill'), txt = $('#statusText');
    const today = CONFIG.horario[n.dow];
    pill.classList.remove('is-open', 'is-closed');
    if (today && n.mins >= today[0] * 60 && n.mins < today[1] * 60) {
      const left = today[1] * 60 - n.mins;
      pill.classList.add('is-open');
      txt.textContent = left <= 60 ? `Abierto · cierra en ${left} min` : `Abierto ahora · cierra a las ${fmtHour(today[1])}`;
    } else {
      pill.classList.add('is-closed');
      let label;
      if (today && n.mins < today[0] * 60) label = `hoy a las ${fmtHour(today[0])}`;
      else {
        for (let i = 1; i <= 7; i++) {
          const d = (n.dow + i) % 7;
          if (CONFIG.horario[d]) { label = `${i === 1 ? 'mañana' : DIAS[d].toLowerCase()} a las ${fmtHour(CONFIG.horario[d][0])}`; break; }
        }
      }
      txt.textContent = `Cerrado · abrimos ${label}`;
    }
    // lista de horario
    const order = [1, 2, 3, 4, 5, 6, 0];
    $('#hoursList').innerHTML = order.map(d => {
      const h = CONFIG.horario[d];
      return `<li class="${d === n.dow ? 'is-today' : ''} ${h ? '' : 'is-closed'}"><span>${DIAS[d]}${d === n.dow ? ' · hoy' : ''}</span><span>${h ? `${fmtHour(h[0])} – ${fmtHour(h[1])}` : 'Cerrado'}</span></li>`;
    }).join('');
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- render menú ---------- */
  const cutsTrack = $('#cutsTrack');
  cutsTrack.innerHTML = CUTS.map((c, i) => `
    <article class="cut" data-tilt>
      <div class="cut__img" style="background:linear-gradient(150deg,#1b140d,#2a2018)">
        <img src="assets/img/cazo-sazon.jpg" alt="" loading="lazy" style="opacity:.55;object-position:${20 + i * 15}% ${30 + i * 10}%">
        <span class="cut__num">0${i + 1}</span>
        <span style="position:absolute;right:14px;bottom:6px;font-size:3.4rem;filter:drop-shadow(0 6px 10px #000)">${c.emoji}</span>
      </div>
      <div class="cut__body">
        <h4 class="cut__name">${c.id}</h4>
        <p class="cut__desc">${c.desc}</p>
        <button class="cut__add tap" data-cut="${c.id}">＋ Pedir ${c.id.toLowerCase()}</button>
      </div>
    </article>`).join('');

  $('#presGrid').innerHTML = PRES.map(p => `
    <div class="pres reveal">
      <span class="pres__icon">${p.icon}</span>
      <h4>${p.id}</h4>
      <p>${p.desc}</p>
      <button class="btn btn--dark tap" data-pres="${p.id}">Elegir</button>
    </div>`).join('');

  /* ---------- reseñas ---------- */
  $('#reviewsTrack').innerHTML = REVIEWS.map((r, i) => `
    <article class="review">
      <div class="review__head">
        <span class="review__av" style="background:${AV_COLORS[i % AV_COLORS.length]}">${r.n.trim()[0].toUpperCase()}</span>
        <div><strong>${r.n}</strong><small>${r.m}</small></div>
      </div>
      <div class="review__meta"><span class="stars" style="--r:${r.r}"></span><span>${r.t}</span></div>
      <p>${r.x}</p>
      ${r.s ? '<div class="review__score">Comida: <b>5</b> · Servicio: <b>5</b> · Ambiente: <b>5</b></div>' : ''}
      ${r.tags.length ? `<div class="review__tags">${r.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    </article>`).join('');

  /* ---------- horas concurridas ---------- */
  const busy = $('#busyChart');
  busy.innerHTML = BUSY.map((v, i) => `<i class="${i === BUSY_PEAK ? 'is-peak' : ''}" data-h="${v}"></i>`).join('');

  /* ---------- sliders (touch + mouse drag + dots + autoplay) ---------- */
  function initSlider(track, dotsEl, autoplay) {
    const items = () => [...track.children];
    let timer, paused = false;
    // dots
    dotsEl.innerHTML = items().map((_, i) => `<button aria-label="Ir a ${i + 1}"></button>`).join('');
    const dots = [...dotsEl.children];
    const goTo = (i) => {
      const it = items()[i]; if (!it) return;
      track.scrollTo({ left: it.offsetLeft - (track.clientWidth - it.clientWidth) / 2, behavior: 'smooth' });
    };
    dots.forEach((d, i) => d.addEventListener('click', () => { buzz(); goTo(i); }));
    const current = () => {
      const c = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bd = Infinity;
      items().forEach((it, i) => { const d = Math.abs(it.offsetLeft + it.clientWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    let lastIdx = -1;
    const onScroll = () => {
      const i = current();
      dots.forEach((d, j) => d.classList.toggle('is-on', j === i));
      if (i !== lastIdx && lastIdx !== -1) buzz(4);
      lastIdx = i;
    };
    track.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
    onScroll();

    // arrastre con mouse
    let down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-dragging'); }
      track.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return; down = false;
      track.classList.remove('is-dragging');
      if (moved) goTo(current());
    });

    if (autoplay && !reduced) {
      const start = () => { clearInterval(timer); timer = setInterval(() => { if (!paused) { const n = (current() + 1) % items().length; goTo(n); } }, autoplay); };
      ['pointerdown', 'touchstart', 'mouseenter'].forEach(ev => track.addEventListener(ev, () => { paused = true; }, { passive: true }));
      ['mouseleave', 'touchend'].forEach(ev => track.addEventListener(ev, () => { setTimeout(() => paused = false, 4000); }, { passive: true }));
      start();
    }
  }
  initSlider(cutsTrack, $('#cutsDots'));
  initSlider($('#reviewsTrack'), $('#reviewsDots'), 5000);

  /* ---------- tilt 3D en tarjetas (mouse) ---------- */
  if (!reduced && matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => card.style.transform = '');
    });
  }

  /* ---------- ripple + vibración en toques ---------- */
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('.btn, .seg__opt, .qty__btn, .cut__add, .day, .time, .soc');
    if (!el) return;
    buzz(6);
    const r = el.getBoundingClientRect();
    const s = Math.max(r.width, r.height);
    const rip = document.createElement('span');
    rip.className = 'ripple';
    rip.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.appendChild(rip);
    setTimeout(() => rip.remove(), 650);
  });

  /* =========================================================
     PEDIDO
     ========================================================= */
  const state = { pres: 'Tacos', cut: 'Maciza', qty: 1, mode: 'Pasar a recoger', cart: [] };
  try { state.cart = JSON.parse(localStorage.getItem('guera_cart') || '[]'); } catch (e) {}

  const segPres = $('#segPres'), segCut = $('#segCut');
  segPres.innerHTML = PRES.map(p => `<button type="button" class="seg__opt tap" data-v="${p.id}" role="radio">${p.icon} ${p.id}</button>`).join('');
  segCut.innerHTML = CUTS.map(c => `<button type="button" class="seg__opt tap" data-v="${c.id}" role="radio">${c.id}</button>`).join('');

  const isGram = () => state.pres === 'Por gramaje';
  const SING = { Tacos: 'Taco', Tortas: 'Torta', Quesadillas: 'Quesadilla' };
  const presName = (pres, q) => (q === 1 && SING[pres]) ? SING[pres] : pres;
  const qtyText = (q, pres) => pres === 'Por gramaje'
    ? (q >= 1000 ? `${(q / 1000).toString().replace('.', ',')} kg` : `${q} g`)
    : `${q}`;

  function syncSeg(el, val) {
    $$('.seg__opt', el).forEach(b => { const on = b.dataset.v === val; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); });
  }
  function syncBuilder() {
    syncSeg(segPres, state.pres);
    syncSeg(segCut, state.cut);
    $('#qtyLabel').textContent = isGram() ? 'Cantidad (por peso)' : 'Cantidad (piezas)';
    $('#qtyOut').textContent = qtyText(state.qty, state.pres);
  }
  segPres.addEventListener('click', e => {
    const b = e.target.closest('.seg__opt'); if (!b) return;
    state.pres = b.dataset.v; state.qty = isGram() ? 250 : 1; syncBuilder();
  });
  segCut.addEventListener('click', e => {
    const b = e.target.closest('.seg__opt'); if (!b) return;
    state.cut = b.dataset.v; syncBuilder();
  });
  $$('[data-step]').forEach(b => b.addEventListener('click', () => {
    const step = +b.dataset.step * (isGram() ? 250 : 1);
    const min = isGram() ? 250 : 1, max = isGram() ? 10000 : 50;
    state.qty = Math.min(max, Math.max(min, state.qty + step));
    syncBuilder();
    const o = $('#qtyOut'); o.animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 250 });
  }));

  function saveCart() { try { localStorage.setItem('guera_cart', JSON.stringify(state.cart)); } catch (e) {} }
  function renderCart() {
    const list = $('#cartList');
    list.innerHTML = state.cart.map((it, i) => `
      <li class="cart__item">
        <b>${qtyText(it.qty, it.pres)}</b>
        <span>${it.pres === 'Por gramaje' ? `${it.cut} por gramaje` : `${presName(it.pres, it.qty)} de ${it.cut.toLowerCase()}`}</span>
        <button type="button" data-rm="${i}" aria-label="Quitar">✕</button>
      </li>`).join('');
    $('#cartEmpty').hidden = state.cart.length > 0;
    const count = state.cart.length;
    $('#cartCount').textContent = count;
    const fab = $('#fabCart');
    fab.classList.toggle('is-on', count > 0);
    saveCart();
  }
  function addItem(pres, cut, qty) {
    const ex = state.cart.find(i => i.pres === pres && i.cut === cut);
    if (ex) ex.qty += qty; else state.cart.push({ pres, cut, qty });
    renderCart();
    const fab = $('#fabCart'); fab.classList.remove('bump'); void fab.offsetWidth; fab.classList.add('bump');
    buzz([10, 40, 10]);
    toast(`✅ ${qtyText(qty, pres)} · ${pres === 'Por gramaje' ? cut + ' por gramaje' : presName(pres, qty) + ' de ' + cut.toLowerCase()}`);
  }
  $('#builder').addEventListener('submit', e => { e.preventDefault(); addItem(state.pres, state.cut, state.qty); });
  $('#cartList').addEventListener('click', e => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    state.cart.splice(+b.dataset.rm, 1); renderCart();
  });
  $('#clearCart').addEventListener('click', () => { state.cart = []; renderCart(); toast('Pedido vacío'); });

  // atajos desde el menú
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cut]');
    const p = e.target.closest('[data-pres]');
    if (c) { state.cut = c.dataset.cut; syncBuilder(); $('#pedido').scrollIntoView({ behavior: 'smooth' }); toast(`Elegiste ${c.dataset.cut}. Ahora escoge presentación 👇`); }
    if (p) { state.pres = p.dataset.pres; state.qty = isGram() ? 250 : 1; syncBuilder(); $('#pedido').scrollIntoView({ behavior: 'smooth' }); toast(`Elegiste ${p.dataset.pres}. Ahora escoge tu carne 👇`); }
  });

  // modalidad
  $('#segMode').addEventListener('click', e => {
    const b = e.target.closest('.seg__opt'); if (!b) return;
    state.mode = b.dataset.v; syncSeg($('#segMode'), state.mode);
    const del = state.mode === 'Entrega a domicilio';
    $('#addrWrap').classList.toggle('is-hidden', !del);
    $('#deliveryNote').hidden = !del;
  });

  // horas para pedido
  function fillOrderTimes() {
    const sel = $('#oTime');
    const n = nowMerida();
    const h = CONFIG.horario[n.dow];
    let opts = ['Lo antes posible'];
    if (h) {
      for (let t = h[0] * 60; t < h[1] * 60; t += 15) {
        if (t > n.mins + 15) opts.push(fmtHour(Math.floor(t / 60), t % 60));
      }
    }
    sel.innerHTML = opts.map(o => `<option>${o}</option>`).join('');
  }
  fillOrderTimes();

  function invalid(input) {
    const w = input.closest('.input'); w.classList.remove('is-error'); void w.offsetWidth; w.classList.add('is-error');
    input.focus(); buzz([30, 30, 30]);
    setTimeout(() => w.classList.remove('is-error'), 1500);
  }

  $('#sendOrder').addEventListener('click', () => {
    if (!state.cart.length) { toast('Agrega al menos un producto 🌮'); $('#builder').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const name = $('#oName'), addr = $('#oAddr');
    if (!name.value.trim()) { toast('Escribe tu nombre'); return invalid(name); }
    if (state.mode === 'Entrega a domicilio' && !addr.value.trim()) { toast('Escribe la dirección de entrega'); return invalid(addr); }
    const lines = state.cart.map(it => `• ${qtyText(it.qty, it.pres)} ${it.pres === 'Por gramaje' ? `de ${it.cut.toLowerCase()} (por gramaje)` : `${presName(it.pres, it.qty).toLowerCase()} de ${it.cut.toLowerCase()}`}`);
    const msg = [
      '¡Hola, La Güera! 🐷 Quiero hacer un pedido:',
      '',
      ...lines,
      '',
      `📦 Modalidad: ${state.mode}`,
      state.mode === 'Entrega a domicilio' ? `📍 Dirección: ${addr.value.trim()}` : null,
      `🕐 Hora: ${$('#oTime').value}`,
      `👤 Nombre: ${name.value.trim()}`,
      $('#oNotes').value.trim() ? `📝 Notas: ${$('#oNotes').value.trim()}` : null,
      '',
      '¿Me confirman el total? Pago en efectivo. ¡Gracias!'
    ].filter(l => l !== null).join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  });

  syncBuilder();
  renderCart();

  /* =========================================================
     RESERVACIÓN
     ========================================================= */
  const rs = { people: 2, day: null, time: null };
  function buildDays() {
    const n = nowMerida();
    const row = $('#daysRow');
    let html = '';
    for (let i = 0; i < 21; i++) {
      const d = new Date(n.date); d.setDate(d.getDate() + i);
      const h = CONFIG.horario[d.getDay()];
      const closedToday = i === 0 && h && n.mins >= h[1] * 60 - 30;
      const disabled = !h || closedToday;
      const label = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : DIAS_C[d.getDay()];
      html += `<button type="button" class="day tap" data-i="${i}" ${disabled ? 'disabled title="Cerrado"' : ''}><small>${label}</small><b>${d.getDate()}</b><small>${MESES_C[d.getMonth()]}</small></button>`;
    }
    row.innerHTML = html;
    const first = $('.day:not(:disabled)', row);
    if (first) selectDay(+first.dataset.i);
  }
  function selectDay(i) {
    rs.day = i;
    $$('.day').forEach(b => b.classList.toggle('is-on', +b.dataset.i === i));
    buildTimes();
  }
  function buildTimes() {
    const n = nowMerida();
    const d = new Date(n.date); d.setDate(d.getDate() + rs.day);
    const h = CONFIG.horario[d.getDay()];
    const row = $('#timesRow');
    if (!h) { row.innerHTML = ''; return; }
    let html = '';
    for (let t = h[0] * 60; t <= h[1] * 60 - 60; t += 30) {
      if (rs.day === 0 && t <= n.mins + 30) continue;
      html += `<button type="button" class="time tap" data-t="${fmtHour(Math.floor(t / 60), t % 60)}">${fmtHour(Math.floor(t / 60), t % 60)}</button>`;
    }
    row.innerHTML = html || '<span class="note note--dark">No quedan horarios hoy.</span>';
    rs.time = null;
    const first = $('.time', row); if (first) { first.classList.add('is-on'); rs.time = first.dataset.t; }
  }
  $('#daysRow').addEventListener('click', e => { const b = e.target.closest('.day'); if (b && !b.disabled) selectDay(+b.dataset.i); });
  $('#timesRow').addEventListener('click', e => {
    const b = e.target.closest('.time'); if (!b) return;
    $$('.time').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); rs.time = b.dataset.t;
  });
  $$('[data-rstep]').forEach(b => b.addEventListener('click', () => {
    rs.people = Math.min(30, Math.max(1, rs.people + +b.dataset.rstep));
    $('#rPeople').textContent = rs.people;
    $('#rPeople').animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 250 });
  }));
  buildDays();

  $('#reserveForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#rName');
    if (!name.value.trim()) { toast('Escribe tu nombre'); return invalid(name); }
    if (rs.day === null || !rs.time) { toast('Elige día y hora'); return; }
    const n = nowMerida();
    const d = new Date(n.date); d.setDate(d.getDate() + rs.day);
    const fecha = `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
    const msg = [
      '¡Hola, La Güera! 🪑 Quiero reservar una mesa:',
      '',
      `👤 Nombre: ${name.value.trim()}`,
      `👥 Personas: ${rs.people}`,
      `📅 Día: ${fecha}`,
      `🕐 Hora: ${rs.time}`,
      $('#rNotes').value.trim() ? `📝 Comentarios: ${$('#rNotes').value.trim()}` : null,
      '',
      '¿Me confirman disponibilidad? ¡Gracias!'
    ].filter(l => l !== null).join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  });

  /* =========================================================
     LIGHTBOX (con swipe)
     ========================================================= */
  const lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
  const shots = $$('[data-lightbox]');
  let lbIdx = 0;
  const lbShow = (i) => {
    lbIdx = (i + shots.length) % shots.length;
    lbImg.src = shots[lbIdx].dataset.lightbox;
    lbImg.alt = shots[lbIdx].dataset.caption || '';
    lbCap.textContent = shots[lbIdx].dataset.caption || '';
  };
  shots.forEach((s, i) => s.addEventListener('click', () => { lbShow(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }));
  const lbClose = () => { lb.hidden = true; document.body.style.overflow = ''; };
  $('.lightbox__close').addEventListener('click', lbClose);
  $('.lightbox__prev').addEventListener('click', () => lbShow(lbIdx - 1));
  $('.lightbox__next').addEventListener('click', () => lbShow(lbIdx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
  });
  let tsx = 0, tsy = 0;
  lb.addEventListener('touchstart', e => { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchmove', e => {
    const dx = e.touches[0].clientX - tsx;
    lbImg.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tsx, dy = e.changedTouches[0].clientY - tsy;
    lbImg.style.transform = '';
    if (Math.abs(dx) > 60) { buzz(); lbShow(lbIdx + (dx < 0 ? 1 : -1)); }
    else if (dy > 110) lbClose();
  });

  /* =========================================================
     SCROLL: progreso, header, parallax, secciones activas
     ========================================================= */
  const header = $('#header'), bar = $('#progressBar'), heroBg = $('.hero__bg');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > lastY && y > 500);
    if (heroBg && !reduced && y < innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.25}px) scale(1.08)`;
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  const navLinks = $$('.nav__links a, .tabbar a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = '#' + en.target.id;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['menu', 'pedido', 'reservar', 'resenas', 'ubicacion', 'galeria', 'horario', 'info'].forEach(id => { const el = document.getElementById(id); el && secObs.observe(el); });

  /* reveal + contadores + barras */
  const countUp = (el) => {
    const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      $$('[data-count]', el).forEach(countUp);
      if (el.matches('[data-count]')) countUp(el);
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  $$('.reveal, .rating-box').forEach(el => io.observe(el));

  const busyObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      $$('i', busy).forEach((b, i) => setTimeout(() => b.style.height = (+b.dataset.h * 100) + '%', i * 70));
      busyObs.disconnect();
    });
  }, { threshold: 0.3 });
  busyObs.observe(busy);
})();
