{
  const MODELS = [
    {
      id: 'napoli', name: 'Napoli', kind: 'Scooter', type: 'Reef Motos · Scooter de ville',
      text: 'Une silhouette urbaine en vert profond, avec une bulle haute et une selle noire. Un style affirmé pour vos trajets quotidiens.',
      rows: [['Catégorie', 'Scooter'], ['Style', 'Ville'], ['Coloris illustré', 'Vert profond'], ['Détails visibles', 'Bulle haute, selle noire']],
      colors: ['#1d4a3a', '#151515'],
      photos: [['napoli.jpg', 'Reef Napoli, scooter vert foncé avec bulle haute et selle noire']]
    },
    {
      id: 'smart', name: 'Smart', kind: 'Moto', type: 'Reef Motos · Moto sportive',
      text: 'Une ligne sportive noire mise en valeur par des touches dorées, une bulle haute et une assise profilée.',
      rows: [['Catégorie', 'Moto'], ['Style', 'Sport'], ['Finition illustrée', 'Noir & or'], ['Détails visibles', 'Bulle haute, assise profilée']],
      colors: ['#141414', '#c9a24a', '#6d7470'],
      photos: [
        ['smart.jpg', 'Reef Smart, moto noire aux détails dorés avec bulle haute'],
        ['smart-face.jpg', 'Reef Smart vue de face, finition noire et or'],
        ['smart-gris-vert.jpg', 'Reef Smart de profil, finition grise et verte']
      ]
    },
    {
      id: 'forsa', name: 'Forsa', kind: 'Scooter', type: 'Reef Motos · Scooter rétro',
      text: 'Un esprit rétro reconnaissable à sa carrosserie vert foncé, sa selle marron et son phare rond.',
      rows: [['Catégorie', 'Scooter'], ['Style', 'Rétro'], ['Coloris illustré', 'Vert & marron'], ['Détails visibles', 'Selle marron, phare rond']],
      colors: ['#1f3b2c', '#8a5532'],
      photos: [
        ['forsa.jpg', 'Reef Forsa, scooter rétro vert foncé à selle marron'],
        ['forsa-studio.jpg', 'Reef Forsa en studio, carrosserie verte et selle en cuir marron']
      ]
    },
    {
      id: 'vento', name: 'Vento', kind: 'Scooter', type: 'Reef Motos · Scooter classique',
      text: 'Un style classique en gris, avec une bulle transparente et un coffre arrière.',
      rows: [['Catégorie', 'Scooter'], ['Style', 'Ville'], ['Finition illustrée', 'Gris'], ['Détails visibles', 'Bulle transparente, coffre arrière']],
      colors: ['#8b8f94'],
      photos: [['vento.jpg', 'Reef Vento, scooter gris avec bulle haute et coffre arrière']]
    }
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const photoBox = $('stagePhoto');
  let current = 0;

  // mobile menu
  const menuButton = document.querySelector('.menu-toggle');
  const nav = $('mainNav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // build tabs and all photos once
  $('tabs').innerHTML = MODELS.map((m, i) =>
    `<button class="tab" role="tab" type="button" id="tab-${m.id}" aria-selected="${i === 0}" aria-controls="stage" data-i="${i}">${esc(m.name)}</button>`
  ).join('');
  photoBox.insertAdjacentHTML('afterbegin', MODELS.map((m) => m.photos.map(([src, alt], j) =>
    `<img src="assets/web/${esc(src)}" alt="${esc(alt)}" data-m="${m.id}" data-p="${j}" ${m.id === 'napoli' && j === 0 ? '' : 'loading="lazy"'}>`
  ).join('')).join(''));

  const showPhoto = (modelId, p) => {
    photoBox.querySelectorAll('img[data-m]').forEach((img) => {
      img.classList.toggle('is-on', img.dataset.m === modelId && Number(img.dataset.p) === p);
    });
    $('thumbs').querySelectorAll('.thumb').forEach((t, i) => t.setAttribute('aria-pressed', String(i === p)));
  };
  const drawDots = () => {
    $('dots').innerHTML = MODELS.map((m, i) => `<i class="${i === current ? 'on' : ''}"></i>`).join('');
  };

  const select = (i, animate = true) => {
    current = (i + MODELS.length) % MODELS.length;
    const m = MODELS[current];
    document.querySelectorAll('.tab').forEach((t, k) => t.setAttribute('aria-selected', String(k === current)));
    $('stageBadge').textContent = m.kind;
    $('stageName').textContent = m.name;
    $('specType').textContent = m.type;
    $('specTitle').textContent = `Reef ${m.name}`;
    $('specText').textContent = m.text;
    $('counter').textContent = `${current + 1} / ${MODELS.length}`;
    $('specList').innerHTML = m.rows.map(([k, v]) => `<li><span>${esc(k)}</span><strong>${esc(v)}</strong></li>`).join('') +
      `<li><span>Teintes</span><strong class="swatches">${m.colors.map((c) => `<i class="swatch" style="background:${esc(c)}"></i>`).join('')}</strong></li>`;
    $('thumbs').innerHTML = m.photos.length > 1 ? m.photos.map(([src, alt], j) =>
      `<button class="thumb" type="button" aria-label="Photo ${j + 1} : ${esc(alt)}" aria-pressed="${j === 0}" data-p="${j}"><img src="assets/web/${esc(src)}" alt="" loading="lazy"></button>`
    ).join('') : '';
    showPhoto(m.id, 0);
    drawDots();
    if (animate) {
      const spec = $('spec');
      spec.removeAttribute('data-swap');
      void spec.offsetWidth;
      spec.setAttribute('data-swap', '');
    }
  };

  $('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (b) select(Number(b.dataset.i));
  });
  $('tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    select(current + (e.key === 'ArrowRight' ? 1 : -1));
    document.querySelector(`#tab-${MODELS[current].id}`).focus();
  });
  $('thumbs').addEventListener('click', (e) => {
    const t = e.target.closest('.thumb');
    if (t) showPhoto(MODELS[current].id, Number(t.dataset.p));
  });
  $('prev').addEventListener('click', () => select(current - 1));
  $('next').addEventListener('click', () => select(current + 1));

  // swipe on the photo
  let startX = null;
  photoBox.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  photoBox.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) select(current + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // style finder + footer links jump to a model
  document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', (e) => {
    const i = MODELS.findIndex((m) => m.id === el.dataset.go);
    if (i < 0) return;
    e.preventDefault();
    select(i);
    $('modeles').scrollIntoView({ behavior: 'smooth' });
  }));

  select(0, false);

  // bottom action bar appears once the hero is passed (phones)
  const bar = $('actionBar');
  const hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(([en]) => bar.classList.toggle('is-shown', !en.isIntersecting), { threshold: 0.05 });
    barObserver.observe(hero);
  } else if (bar) {
    bar.classList.add('is-shown');
  }

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 90}ms`; revealObserver.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }
}
