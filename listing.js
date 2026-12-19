/* Light or dark: as the visitor's system, until they choose. The choice is shared with the website. */
{
  const button = document.getElementById('theme');
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches);
  const name = () => {
    button.title = isDark() ? button.dataset.light : button.dataset.dark;
    button.setAttribute('aria-label', button.title);
  };
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('doc-theme', root.dataset.theme); } catch (e) { /* private browsing */ }
    name();
  });
  system.addEventListener('change', name);
  name();
  button.hidden = false;
}

/* Listing made by Apache; error pages have none */
const table = document.getElementById('indexlist');
if (table) {
  const decode = (part) => { try { return decodeURIComponent(part); } catch (e) { return part; } };
  const parts = location.pathname.split('/').filter(Boolean);

  /* Section in the menu: the longest address the page is in */
  const path = `/${parts.join('/')}/`;
  [...document.querySelectorAll('.menu a')]
    .filter((link) => link.origin === location.origin && path.startsWith(link.pathname))
    .sort((a, b) => b.pathname.length - a.pathname.length)[0]
    ?.setAttribute('aria-current', parts.length > 2 ? 'true' : 'page');

  /* Directories: their own title and the way back. The notice is about the releases. */
  if (parts.length > 1) {
    const title = decode(parts[parts.length - 1]);
    document.getElementById('title').textContent = title;
    document.title = `${title} - Galette downloads`;
    document.getElementById('notice').hidden = true;
    const trail = document.getElementById('path');
    parts.slice(0, -1).forEach((part, index) => {
      const link = document.createElement('a');
      link.href = `/${parts.slice(0, index + 1).join('/')}/`;
      link.textContent = index ? decode(part) : 'Downloads';
      const item = document.createElement('li');
      item.append(link);
      trail.firstElementChild.append(item);
    });
    trail.hidden = false;
  } else {
    document.title = 'Galette downloads';
  }

  /* Icons say the type of a file, and link to it as its name does: once is enough with a keyboard or a screen reader */
  table.querySelectorAll('.indexcolicon a').forEach((link) => {
    link.tabIndex = -1;
    link.setAttribute('aria-hidden', 'true');
  });

  /* Filter */
  const filter = document.getElementById('filter');
  const input = filter.querySelector('input');
  const status = filter.querySelector('[role=status]');
  const rows = [...table.rows].filter((row) => !row.matches('.indexhead') && !row.querySelector('img[alt="[PARENTDIR]"]'));
  const apply = () => {
    const search = input.value.trim().toLowerCase();
    let count = 0;
    rows.forEach((row) => {
      row.hidden = !row.querySelector('.indexcolname').textContent.toLowerCase().includes(search);
      if (!row.hidden) count += 1;
    });
    if (!search) status.textContent = '';
    else if (count) status.textContent = count === 1 ? '1 result' : `${count} results`;
    else status.textContent = 'No result';
  };
  input.addEventListener('input', apply);
  if (rows.length > 1) filter.hidden = false;
  apply();
}
