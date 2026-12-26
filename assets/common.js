const PAGES = [
  ['index.html', 'Home'], ['mouse.html', 'Mouse'], ['keyboard.html', 'Keyboard'], ['forms.html', 'Forms'],
  ['dropdowns.html', 'Dropdowns'], ['calendars.html', 'Calendars'], ['tables.html', 'Tables'],
  ['waits.html', 'Waits'], ['dialogs.html', 'Alerts & Popups'], ['frames.html', 'Frames & Shadow DOM'],
  ['files.html', 'Files'], ['scroll.html', 'Scrolling'], ['network.html', 'Network'], ['login.html', 'Login & Cart']
];
const here = location.pathname.split('/').pop() || 'index.html';
const nav = document.createElement('header');
nav.innerHTML = '<nav aria-label="Main">' + PAGES.map(([href, name]) =>
  `<a href="${href}"${href === here || href === here + '.html' ? ' aria-current="page"' : ''}>${name}</a>`).join('') + '</nav>';
document.body.prepend(nav);

// Small helpers used by every page
const $ = id => document.getElementById(id);
const say = (id, text) => { $(id).textContent = text; };

// Look and feel
const LOOK = {
  index: ['🎭','#4f46e5','#ec4899'], mouse: ['🖱️','#2563eb','#06b6d4'], keyboard: ['⌨️','#7c3aed','#c026d3'],
  forms: ['📝','#059669','#0d9488'], dropdowns: ['🔽','#d97706','#dc2626'], calendars: ['📅','#db2777','#f97316'],
  tables: ['📊','#0369a1','#4f46e5'], waits: ['⏳','#b45309','#a16207'], dialogs: ['💬','#be123c','#9333ea'],
  frames: ['🖼️','#0f766e','#2563eb'], files: ['📁','#a16207','#15803d'], scroll: ['📜','#6d28d9','#2563eb'],
  network: ['🌐','#0e7490','#059669'], login: ['🛒','#c2410c','#db2777'], popup: ['🪟','#4f46e5','#06b6d4']
};
const [icon, a1, a2] = LOOK[here.replace('.html', '')] || LOOK.index;
document.body.style.setProperty('--accent', a1);
document.body.style.setProperty('--accent2', a2);
document.querySelector('h1')?.insertAdjacentHTML('afterbegin', `<span class="icon" aria-hidden="true">${icon}</span>`);
document.querySelectorAll('.cards a').forEach(a => {
  const [i, c] = LOOK[a.getAttribute('href').replace('.html', '')];
  a.style.setProperty('--c', c);
  a.insertAdjacentHTML('afterbegin', `<span class="icon" aria-hidden="true">${i}</span>`);
});

const theme = document.createElement('button');
theme.id = 'theme';
theme.textContent = '🌓';
theme.setAttribute('aria-label', 'Toggle dark mode');
theme.onclick = () => {
  const dark = document.body.classList.toggle('dark');
  try { localStorage.setItem('pw-theme', dark ? 'dark' : 'light'); } catch {}
};
nav.prepend(theme);
try { if (localStorage.getItem('pw-theme') === 'dark') document.body.classList.add('dark'); } catch {}

document.querySelectorAll('.tasks li').forEach(li => li.onclick = () => li.classList.toggle('done'));
document.querySelectorAll('.out').forEach(el => new MutationObserver(() => {
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}).observe(el, { childList: true }));

const finder = document.getElementById('finder');
if (finder) finder.oninput = () => document.querySelectorAll('.cards a').forEach(a =>
  a.classList.toggle('hidden', !a.textContent.toLowerCase().includes(finder.value.toLowerCase())));
