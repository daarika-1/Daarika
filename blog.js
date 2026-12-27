(() => {
  const feed = document.querySelector('.feed');
  if (!feed) return;
  const entries = Array.from(feed.querySelectorAll('.entry'));
  const nav = feed.querySelector('.post-nav');
  const showing = feed.querySelector('.feed-showing');
  const clearBtn = feed.querySelector('.feed-clear');
  const empty = document.createElement('p');
  empty.className = 'feed-empty';
  empty.textContent = 'Nothing here yet. The first pieces arrive in February 2027.';
  empty.hidden = true;
  feed.querySelector('.feed-bar').after(empty);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  entries.forEach(e => {
    const [y, m, d] = e.dataset.date.split('-').map(Number);
    e.querySelector('.entry-date').textContent = `${d} ${months[m - 1]} ${y}`;
    const more = document.createElement('button');
    more.type = 'button'; more.className = 'toggle read-more'; more.textContent = 'Read more \u2192';
    more.addEventListener('click', () => openPost(e));
    e.appendChild(more);
    e.querySelector('.entry-title a').addEventListener('click', ev => { ev.preventDefault(); openPost(e); });
  });

  // label counts
  document.querySelectorAll('.side-labels button').forEach(b => {
    const n = entries.filter(e => e.dataset.label === b.dataset.filter).length;
    b.querySelector('span').textContent = `(${n})`;
    b.addEventListener('click', () => filter(e => e.dataset.label === b.dataset.filter, b.textContent.replace(/\s*\(\d+\)/, '')));
  });

  // archive by year and month
  const arch = document.querySelector('.side-archive');
  const groups = {};
  entries.forEach(e => { const [y, m] = e.dataset.date.split('-'); (groups[y] ||= {})[m] = ((groups[y] || {})[m] || 0) + 1; });
  Object.keys(groups).sort().reverse().forEach(y => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="arch-year">${y}</span>`;
    const ul = document.createElement('ul');
    Object.keys(groups[y]).sort().reverse().forEach(m => {
      const b = document.createElement('button'); b.type = 'button';
      b.textContent = `${months[Number(m) - 1]} (${groups[y][m]})`;
      b.addEventListener('click', () => filter(e => e.dataset.date.startsWith(`${y}-${m}`), `${months[Number(m) - 1]} ${y}`));
      const i = document.createElement('li'); i.appendChild(b); ul.appendChild(i);
    });
    li.appendChild(ul); arch.appendChild(li);
  });

  function listView(pred = () => true, label = 'All posts') {
    feed.classList.remove('is-reading');
    entries.forEach(e => { e.hidden = !pred(e); e.classList.remove('is-open'); });
    nav.hidden = true;
    empty.hidden = entries.some(e => !e.hidden);
    showing.textContent = label;
    clearBtn.hidden = label === 'All posts';
  }
  function filter(pred, label) { listView(pred, label); feed.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function openPost(e) {
    feed.classList.add('is-reading');
    empty.hidden = true;
    entries.forEach(x => { x.hidden = x !== e; x.classList.toggle('is-open', x === e); });
    const i = entries.indexOf(e);
    nav.hidden = false;
    nav.querySelector('.nav-newer').hidden = i === 0;
    nav.querySelector('.nav-older').hidden = i === entries.length - 1;
    nav.querySelector('.nav-newer').onclick = () => openPost(entries[i - 1]);
    nav.querySelector('.nav-older').onclick = () => openPost(entries[i + 1]);
    showing.textContent = e.querySelector('.entry-meta .entry-label').textContent;
    clearBtn.hidden = true;
    window.scrollTo({ top: feed.getBoundingClientRect().top + window.scrollY - 90 });
  }
  nav.querySelector('.nav-back').addEventListener('click', () => listView());
  clearBtn.addEventListener('click', () => listView());
  listView();
})();
