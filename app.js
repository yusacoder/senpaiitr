const iconPaths = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6A4.8 4.8 0 0 0 18.7 2S17.5 1.6 15 3.4a13.2 13.2 0 0 0-7 0C5.5 1.6 4.3 2 4.3 2a4.8 4.8 0 0 0-.1 3.2A5.2 5.2 0 0 0 2.8 9c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.3V22"/>',
  youtube: '<path d="M22 12s0-3.5-.5-5.2a2.7 2.7 0 0 0-1.9-1.9C17.9 4.4 12 4.4 12 4.4s-5.9 0-7.6.5a2.7 2.7 0 0 0-1.9 1.9C2 8.5 2 12 2 12s0 3.5.5 5.2a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-5.2.5-5.2Z"/><path d="m10 15.5 5-3.5-5-3.5v7Z"/>',
  twitter: '<path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.3 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.5 8.5 0 0 1 2 18.8a11.9 11.9 0 0 0 18.3-10 8.5 8.5 0 0 0 2.1-2.2Z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>'
};

const setText = (selector, value) => {
  if (typeof value !== 'string') return;
  document.querySelectorAll(selector).forEach((node) => { node.textContent = value; });
};

function setBackground(background = {}) {
  const root = document.documentElement;
  const image = background.image ? `url("${background.image.replaceAll('"', '%22')}")` : 'none';
  root.style.setProperty('--bg-image', image);
  root.style.setProperty('--bg-blur', `${Number(background.blur) || 0}px`);
  root.style.setProperty('--bg-saturation', String(Number(background.saturation) || 1));
  root.style.setProperty('--shade', String(Number(background.shade) || 0));
  root.style.setProperty('--bg-x', background.positionX || '50%');
  root.style.setProperty('--bg-y', background.positionY || '50%');
  root.style.setProperty('--bg-zoom', String(Number(background.zoom) || 1));
}

function setTheme(theme = {}) {
  const root = document.documentElement;
  const variables = {
    background: '--background', surface: '--surface', text: '--text',
    muted: '--muted', accent: '--accent', accentBright: '--accent-bright', border: '--border'
  };
  Object.entries(variables).forEach(([key, variable]) => {
    if (typeof theme[key] === 'string' && /^#[\da-f]{3,8}$/i.test(theme[key])) {
      root.style.setProperty(variable, theme[key]);
    }
  });
}

function renderAccounts(accounts = []) {
  const list = document.querySelector('[data-account-list]');
  const available = accounts.filter((account) => account && account.url && account.name);
  if (available.length === 0) {
    list.innerHTML = '<p class="empty-state">Bağlantılar yakında burada olacak.</p>';
    return;
  }
  list.replaceChildren(...available.map((account) => {
    const link = document.createElement('a');
    link.className = 'account-card';
    link.href = account.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${account.name} — yeni sekmede aç`);
    const icon = document.createElement('span');
    icon.className = 'account-icon';
    icon.setAttribute('aria-hidden', 'true');
    const path = iconPaths[account.icon] || iconPaths.link;
    icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
    const details = document.createElement('span');
    details.className = 'account-details';
    const name = document.createElement('span');
    name.className = 'account-platform';
    name.textContent = account.name;
    const subtitle = document.createElement('span');
    subtitle.className = 'account-subtitle';
    subtitle.textContent = account.username || account.description || '';
    details.append(name, subtitle);
    const arrow = document.createElement('span');
    arrow.className = 'account-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    link.append(icon, details, arrow);
    return link;
  }));
}

async function init() {
  try {
    const response = await fetch('./data/site.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Profil verisi yüklenemedi (${response.status})`);
    const site = await response.json();
    const profile = site.profile || {};
    setTheme(site.theme);
    setBackground(site.background);
    setText('[data-site-name]', site.name);
    setText('[data-status]', site.status);
    setText('[data-eyebrow]', profile.eyebrow);
    setText('[data-display-name]', profile.name);
    setText('[data-username]', profile.username);
    setText('[data-description]', profile.description);
    setText('[data-bio]', profile.bio);
    setText('[data-discover-title]', site.discover?.title);
    setText('[data-discover-description]', site.discover?.description);
    setText('[data-accounts-title]', site.accounts?.title);
    setText('[data-accounts-description]', site.accounts?.description);
    setText('[data-footer-text]', site.footer);
    const fallback = document.querySelector('[data-avatar-fallback]');
    fallback.textContent = profile.avatarFallback || (profile.name || 'S').trim().charAt(0).toUpperCase();
    const avatar = document.querySelector('[data-avatar]');
    if (profile.avatar) {
      avatar.src = profile.avatar;
      avatar.alt = `${profile.name || site.name} profil fotoğrafı`;
      avatar.hidden = false;
      fallback.hidden = true;
      avatar.addEventListener('error', () => { avatar.hidden = true; fallback.hidden = false; }, { once: true });
    }
    if (profile.verified) document.querySelector('[data-verified]').hidden = false;
    if (site.discover?.url) document.querySelector('[data-discover-link]').href = site.discover.url;
    renderAccounts(site.accounts?.items);
    document.title = `${profile.name || site.name} — bağlantıların burada`;
    const description = document.querySelector('meta[name="description"]');
    if (profile.description) description.content = profile.description;
  } catch (error) {
    console.error(error);
    document.querySelector('[data-account-list]').innerHTML = '<p class="empty-state">Bilgiler yüklenemedi. Siteyi yerel sunucuda çalıştırıp tekrar dene.</p>';
  }
}

init();

