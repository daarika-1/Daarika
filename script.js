(() => {
  const panels = Array.from(document.querySelectorAll('.panel'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  /* ---------- Main toggles: switch sections ---------- */
  function setActive(id, { push = true } = {}) {
    if (!document.getElementById(id)) id = 'home';
    panels.forEach(p => p.classList.toggle('is-active', p.id === id));
    navLinks.forEach(l => {
      const on = l.dataset.target === id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    if (push) history.replaceState(null, '', '#' + id);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  navLinks.forEach(l => l.addEventListener('click', () => setActive(l.dataset.target)));

  // Links like <a data-goto="research"> switch sections too.
  document.querySelectorAll('[data-goto]').forEach(a => {
    a.addEventListener('click', e => {
      if (!document.getElementById(a.dataset.goto)) return;
      e.preventDefault();
      setActive(a.dataset.goto);
    });
  });

  window.addEventListener('hashchange', () => setActive(location.hash.slice(1), { push: false }));

  /* ---------- Writing toggles: one tab strip per subsection ---------- */
  document.querySelectorAll('.blog-tabs').forEach(tabList => {
    const scope = tabList.closest('.post-group') || tabList.parentElement;
    const tabs = Array.from(tabList.querySelectorAll('.blog-tab'));
    const posts = Array.from(scope.querySelectorAll('.post'));

    function show(postId, focus = false) {
      tabs.forEach(t => {
        const on = t.dataset.post === postId;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      posts.forEach(p => {
        const on = p.id === postId;
        p.classList.toggle('is-active', on);
        p.toggleAttribute('hidden', !on);
      });
    }

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t.dataset.post));
      t.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); show(n.dataset.post, true); }
      });
    });

    const first = tabs.find(t => t.classList.contains('is-active')) || tabs[0];
    if (first) show(first.dataset.post);
  });

  /* ---------- Initial state ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  setActive(location.hash.slice(1) || 'home', { push: false });
})();
