const gallery = document.querySelector('#gallery');
const viewer = document.querySelector('#viewer');
const viewerContent = document.querySelector('#viewer-content');
const viewerCaption = document.querySelector('#viewer-caption');

const archiveItems = [
  { category: 'graphic', file: 'graphic-01', title: 'Better Inside, Business Card Identity', label: 'Brand Identity' },
  { category: 'graphic', file: 'graphic-02', title: 'Baked, Bakery Mobile UI Poster', label: 'Graphic Design' },
  { category: 'graphic', file: 'graphic-03', title: 'Floem Tech, International Men\'s Day', label: 'Social Campaign' },
  { category: 'graphic', file: 'graphic-04', title: 'SuperSeva, Children\'s Day Creative', label: 'Social Campaign' },
  { category: 'graphic', file: 'graphic-05', title: 'SuperSeva, Republic Day 2026 Post', label: 'Social Campaign' },
  { category: 'graphic', file: 'graphic-06', title: 'SuperSeva, International Men\'s Day', label: 'Social Campaign' },
  { category: 'motion', file: 'product-02', title: 'Better Inside, Perfume 3D Reveal', label: 'Product Film' },
  { category: 'motion', file: 'motion-04', title: 'Payment UI Motion Breakdown', label: 'Motion Design' },
  { category: 'motion', file: 'product-01', title: '3D Bottle Clay Lighting Pass', label: 'Product Film' },
  { category: 'motion', file: 'motion-01', title: 'Kinetic Type Promo Study', label: 'Motion Design' },
  { category: 'motion', file: 'motion-02', title: 'Brand Positioning Motion Frame', label: 'Motion Design' },
  { category: 'motion', file: 'motion-03', title: 'Title Reveal Motion Study', label: 'Motion Design' },
  { category: '3d', file: '3d-01', title: 'Oleum Stall, Front View', label: '3D Visualization' },
  { category: '3d', file: '3d-02', title: 'Oleum Stall, Three-Quarter Left', label: '3D Visualization' },
  { category: '3d', file: '3d-03', title: 'Oleum Stall, Three-Quarter Right', label: '3D Visualization' },
  { category: '3d', file: '3d-04', title: 'Oleum Stall, Top Plan View', label: '3D Visualization' },
  { category: '3d', file: '3d-05', title: 'Oleum Stall, Front Wall Elevation', label: '3D Visualization' },
  { category: '3d', file: '3d-06', title: 'Oleum Stall, Right Side Elevation', label: '3D Visualization' },
  { category: '3d', file: '3d-07', title: 'Oleum Stall, Left Side Elevation', label: '3D Visualization' },
  { category: 'ui', file: 'ui-01', title: 'Circle, Operations Dashboard UI', label: 'Interface Design' },
  { category: 'ui', file: 'ui-02', title: 'Notifications Card Concept', label: 'Interface Design' },
  { category: 'ui', file: 'ui-03', title: 'Better Inside, Responsive Website', label: 'Interface Design' }
];

function openMediaModal(src, isVideo, caption) {
  const media = document.createElement(isVideo ? 'video' : 'img');
  media.src = src;
  if (isVideo) {
    media.controls = true;
    media.muted = true;
    media.defaultMuted = true;
    media.playsInline = true;
    media.autoplay = true;
    media.loop = true;
  } else {
    media.alt = caption;
  }
  viewerContent.replaceChildren(media);
  viewerCaption.textContent = caption;
  viewer.showModal();
  if (isVideo) media.play().catch(() => {});
}

if (gallery) {
  archiveItems.forEach(item => {
    const isVideo = item.category === 'motion';
    const base = `assets/imported/${item.file}`;
    const article = document.createElement('article');
    article.className = 'gallery-item';
    article.dataset.category = item.category;
    article.innerHTML = `<button type="button" aria-label="${isVideo ? 'Play' : 'View'} ${item.title}">${
      isVideo
        ? `<img src="${base}-poster.jpg" alt="${item.title} preview frame" loading="lazy" decoding="async"><span class="video-play" aria-hidden="true">▶ Play</span>`
        : `<img src="${base}.jpg" alt="${item.title} by Rishabh Raj" loading="lazy" decoding="async">`
    }</button><h3>${item.title}</h3><p>${item.label}</p>`;

    article.querySelector('button').addEventListener('click', () => {
      openMediaModal(base + (isVideo ? '.mp4' : '.png'), isVideo, `${item.title} (${item.label})`);
    });
    gallery.append(article);
  });
}

document.querySelectorAll('.reel-card[data-video]').forEach(btn => {
  btn.addEventListener('click', () => {
    openMediaModal(btn.dataset.video, true, btn.dataset.caption || '');
  });
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    document.querySelectorAll('.gallery-item').forEach(el => {
      el.hidden = button.dataset.filter !== 'all' && el.dataset.category !== button.dataset.filter;
      if (!el.hidden) count++;
    });
    const counter = document.querySelector('#work-count');
    if (counter) counter.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  const closeBtn = dialog.querySelector('.close-dialog');
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dialog.close();
      }
    }
  });
  dialog.addEventListener('close', () => {
    dialog.querySelectorAll('video').forEach(v => v.pause());
  });
});

const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close ✕' : 'Menu ☰';
  });
  links.querySelectorAll('a').forEach(el => {
    el.addEventListener('click', () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu ☰';
    });
  });
  document.addEventListener('click', e => {
    if (links.classList.contains('open') && !menu.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu ☰';
    }
  });
}
