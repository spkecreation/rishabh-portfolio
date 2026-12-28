(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const revealTargets = document.querySelectorAll(
    '.proof-strip,.project-card,.tashi-card,.reel-card,.service-card,.about>*,.tool-item,.contact,.cs-section,.cs-media,.cs-card'
  );
  const reveal = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add('is-visible');
            reveal.unobserve(target);
          }
        });
      }, { threshold: 0.08 })
    : null;

  revealTargets.forEach((el, i) => {
    el.classList.add('motion-enter');
    el.style.setProperty('--stagger', `${(i % 4) * 55}ms`);
    if (reveal && !reduced.matches) reveal.observe(el);
    else el.classList.add('is-visible');
  });

  // Hover-play preview videos on desktop Selected Work cards to save mobile bandwidth.
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll('.project-thumb video').forEach(video => {
    const card = video.closest('.project-card');
    if (!card || !canHover || reduced.matches) return;
    card.addEventListener('pointerenter', () => {
      video.muted = true;
      video.playsInline = true;
      video.play().catch(() => {});
    });
    card.addEventListener('pointerleave', () => {
      video.pause();
    });
  });

  // Draggable perimeter desk props on desktop hero.
  const heroCard = document.querySelector('.hero-card');
  const resetBtn = document.querySelector('#desk-reset');
  if (heroCard) {
    const props = [...heroCard.querySelectorAll('.desk-prop')];
    const states = props.map(el => {
      const state = { el, x: 0, y: 0, pointer: null, startX: 0, startY: 0, baseX: 0, baseY: 0 };
      const paint = () => {
        el.style.setProperty('--drag-x', `${state.x}px`);
        el.style.setProperty('--drag-y', `${state.y}px`);
      };
      el.addEventListener('dragstart', e => e.preventDefault());
      el.addEventListener('pointerdown', e => {
        if (e.button !== 0 || state.pointer !== null) return;
        state.pointer = e.pointerId;
        state.startX = e.clientX;
        state.startY = e.clientY;
        state.baseX = state.x;
        state.baseY = state.y;
        el.classList.add('is-dragging');
        el.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      el.addEventListener('pointermove', e => {
        if (e.pointerId !== state.pointer) return;
        state.x = state.baseX + (e.clientX - state.startX);
        state.y = state.baseY + (e.clientY - state.startY);
        paint();
      });
      const finish = e => {
        if (e.pointerId !== state.pointer) return;
        state.pointer = null;
        el.classList.remove('is-dragging');
        if (el.hasPointerCapture(e.pointerId)) {
          try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        }
      };
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => el.addEventListener(ev, finish));
      state.reset = () => {
        state.x = 0;
        state.y = 0;
        state.pointer = null;
        el.classList.remove('is-dragging');
        paint();
      };
      return state;
    });

    if (resetBtn) resetBtn.addEventListener('click', () => states.forEach(s => s.reset()));
    window.addEventListener('resize', () => states.forEach(s => s.reset()));
  }
})();
