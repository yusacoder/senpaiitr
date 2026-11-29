const icons = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
  tiktok: '<path d="M14 3v11.2a4.2 4.2 0 1 1-3.2-4.1M14 3c.5 3 2.3 4.8 5.3 5"/>',
  youtube: '<path d="M22 12s0-3.5-.5-5.2a2.7 2.7 0 0 0-1.9-1.9C17.9 4.4 12 4.4 12 4.4s-5.9 0-7.6.5a2.7 2.7 0 0 0-1.9 1.9C2 8.5 2 12 2 12s0 3.5.5 5.2a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-5.2.5-5.2Z"/><path d="m10 15.5 5-3.5-5-3.5v7Z"/>',
  x: '<path d="M4 4l16 16M20 4 4 20M4 4h4l12 16h-4L4 4Z"/>',
  twitter: '<path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.3 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.5 8.5 0 0 1 2 18.8a11.9 11.9 0 0 0 18.3-10 8.5 8.5 0 0 0 2.1-2.2Z"/>',
  discord: '<path d="M19.5 5.5A16 16 0 0 0 15.6 4l-.5 1a14.7 14.7 0 0 0-6.2 0l-.5-1a16 16 0 0 0-3.9 1.5C2 10 1.3 14.4 1.7 18.7A16 16 0 0 0 6.5 21l1-1.6-1.5-.8.4-.3a11.4 11.4 0 0 0 11.2 0l.4.3-1.5.8 1 1.6a16 16 0 0 0 4.8-2.3c.5-5-1-9.3-2.8-13.2ZM8.8 15.3c-1 0-1.7-.9-1.7-2s.7-2 1.7-2 1.7.9 1.7 2-.7 2-1.7 2Zm6.4 0c-1 0-1.7-.9-1.7-2s.7-2 1.7-2 1.7.9 1.7 2-.7 2-1.7 2Z"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6A4.8 4.8 0 0 0 18.7 2S17.5 1.6 15 3.4a13.2 13.2 0 0 0-7 0C5.5 1.6 4.3 2 4.3 2a4.8 4.8 0 0 0-.1 3.2A5.2 5.2 0 0 0 2.8 9c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.3V22"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>'
};

const $ = (selector, root = document) => root.querySelector(selector);
const setText = (selector, value) => {
  if (typeof value === 'string') document.querySelectorAll(selector).forEach((node) => { node.textContent = value; });
};

function safeUrl(value, { allowHash = false } = {}) {
  if (typeof value !== 'string' || !value.trim()) return '';
  const candidate = value.trim();
  if (allowHash && /^#[\w-]+$/.test(candidate)) return candidate;
  try {
    const url = new URL(candidate, window.location.href);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function setTheme(theme = {}) {
  const variables = {
    background: '--background', surface: '--surface', text: '--text', muted: '--muted',
    accent: '--accent', accentLight: '--accent-light', white: '--white', border: '--border',
    verified: '--verified', avatarFrame: '--avatar-frame'
  };
  for (const [key, variable] of Object.entries(variables)) {
    const value = theme[key];
    if (typeof value === 'string' && /^#[\da-f]{3,8}$/i.test(value)) {
      document.documentElement.style.setProperty(variable, value);
    }
  }
}

function setBackground(background = {}) {
  const root = document.documentElement;
  const bound = (value, fallback, min, max) => {
    const numeric = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(numeric) ? numeric : fallback));
  };
  const imageUrl = safeUrl(background.image);
  root.style.setProperty('--bg-image', imageUrl ? `url(${JSON.stringify(imageUrl)})` : 'none');
  if (imageUrl) {
    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.addEventListener('error', () => {
      console.warn('Arka plan görseli yüklenemedi:', imageUrl);
      root.style.setProperty('--bg-image', 'none');
    }, { once: true });
    probe.src = imageUrl;
  }
  root.style.setProperty('--bg-blur', `${bound(background.blur, 0, 0, 50)}px`);
  root.style.setProperty('--bg-shade', String(bound(background.shade, 0, 0, 1)));
  root.style.setProperty('--bg-saturation', String(bound(background.saturation, 1, 0, 2)));
  root.style.setProperty('--bg-zoom', String(bound(background.zoom, 1, 1, 2.5)));
  root.style.setProperty('--bg-x', `${bound(background.positionX, 50, 0, 100)}%`);
  root.style.setProperty('--bg-y', `${bound(background.positionY, 50, 0, 100)}%`);
}

function makeVerifiedBadge(label) {
  const badge = document.createElement('span');
  badge.className = 'verified-mark';
  badge.textContent = '✓';
  badge.setAttribute('role', 'img');
  badge.setAttribute('aria-label', label);
  return badge;
}

function makeAccountCard(account, labels) {
  const link = document.createElement('a');
  link.className = 'account-card';
  link.href = safeUrl(account.url);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const openLabel = labels.openAccount || '';
  link.setAttribute('aria-label', `${account.name}${account.username ? ` ${account.username}` : ''} ${openLabel}`.trim());

  const avatarWrap = document.createElement('span');
  avatarWrap.className = 'account-icon';
  avatarWrap.setAttribute('aria-hidden', 'true');
  const platform = String(account.platform || account.icon || '').toLowerCase();
  const path = icons[platform] || icons.link;
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.6');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.innerHTML = path;
  avatarWrap.append(icon);
  const avatarUrl = safeUrl(account.avatarUrl);
  if (avatarUrl) {
    const avatar = document.createElement('img');
    avatar.className = 'account-avatar';
    avatar.referrerPolicy = 'no-referrer';
    avatar.src = avatarUrl;
    avatar.alt = '';
    avatar.loading = 'lazy';
    avatarWrap.classList.add('has-avatar');
    avatar.addEventListener('error', () => { avatar.remove(); avatarWrap.classList.remove('has-avatar'); }, { once: true });
    avatarWrap.append(avatar);
  }

  const details = document.createElement('span');
  details.className = 'account-details';
  const nameRow = document.createElement('span');
  nameRow.className = 'account-name-row';
  const name = document.createElement('span');
  name.className = 'account-platform';
  name.textContent = account.name;
  nameRow.append(name);
  if (account.verified === true) nameRow.append(makeVerifiedBadge(labels.accountBadge || ''));
  const username = document.createElement('span');
  username.className = 'account-username';
  username.textContent = account.username || '';
  username.hidden = !account.username;
  const description = document.createElement('span');
  description.className = 'account-description';
  description.textContent = account.description || '';
  description.hidden = !account.description;
  details.append(nameRow, username, description);

  const arrow = document.createElement('span');
  arrow.className = 'account-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  link.append(avatarWrap, details, arrow);
  return link;
}

function renderAccounts(accounts, general) {
  const list = $('[data-account-list]');
  const items = Array.isArray(accounts) ? accounts
    .filter((account) => account && account.visible !== false && safeUrl(account.url) && account.name)
    .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)) : [];
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = general.emptyAccountsText || '';
    list.append(empty);
    return;
  }
  const labels = general.labels || {};
  list.append(...items.map((account) => makeAccountCard(account, labels)));
}

function setPage(page, general, { updateHistory = true } = {}) {
  const selected = page === 'accounts' ? 'accounts' : 'home';
  $('#home-view').hidden = selected !== 'home';
  $('#accounts-view').hidden = selected !== 'accounts';
  document.querySelectorAll('[data-page-target]').forEach((link) => {
    const active = link.dataset.pageTarget === selected;
    link.classList.toggle('is-selected', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (updateHistory) history.replaceState(null, '', `#${selected}`);
  document.title = selected === 'accounts'
    ? `${general.accountsPageTitle} — ${general.siteTitle}`
    : general.siteTitle;
}

function setupNavigation(general) {
  const labels = general.navigation || {};
  setText('[data-home-label]', labels.home);
  setText('[data-accounts-label]', labels.accounts);
  const navLabel = labels.ariaLabel || '';
  $('[data-bottom-nav]').setAttribute('aria-label', navLabel);
  document.querySelectorAll('[data-page-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      setPage(link.dataset.pageTarget, general);
    });
  });
  $('[data-brand-link]').addEventListener('click', (event) => {
    event.preventDefault();
    setPage('home', general);
  });
  window.addEventListener('hashchange', () => setPage(location.hash.slice(1), general, { updateHistory: false }));
  setPage(location.hash.slice(1), general, { updateHistory: false });
}

function renderProfile(site) {
  const profile = site.profile || {};
  const general = site.general || {};
  const brand = general.brandName || '';
  setText('[data-brand-name]', brand);
  const brandJp = $('[data-brand-jp]');
  brandJp.textContent = general.brandNameJp || '';
  brandJp.hidden = !general.brandNameJp;
  setText('[data-profile-name]', profile.name);
  setText('[data-profile-username]', profile.username);
  setText('[data-profile-bio]', profile.bio);
  setText('[data-profile-tag]', profile.tag);
  setText('[data-welcome]', general.welcomeText);
  setText('[data-accounts-kicker]', general.accountsPageKicker);
  setText('[data-accounts-title]', general.accountsPageTitle);
  setText('[data-accounts-description]', general.accountsPageDescription);
  setText('[data-footer-text]', general.footerText);

  const brandLink = $('[data-brand-link]');
  brandLink.setAttribute('aria-label', `${brand} ${general.navigation?.home || ''}`.trim());
  const profileTag = $('[data-profile-tag]');
  profileTag.hidden = !profile.tag;

  const fallback = $('[data-avatar-fallback]');
  fallback.textContent = profile.avatarFallback || (profile.name || brand).trim().charAt(0).toUpperCase();
  const avatarUrl = safeUrl(profile.photoUrl);
  const avatar = $('[data-avatar]');
  if (avatarUrl) {
    avatar.addEventListener('error', () => { avatar.hidden = true; fallback.hidden = false; }, { once: true });
    avatar.alt = `${profile.name || brand} ${general.labels?.profilePhoto || ''}`.trim();
    avatar.hidden = false;
    fallback.hidden = true;
    avatar.src = avatarUrl;
  }
  $('[data-avatar-wrap]')?.classList.toggle('has-frame', profile.avatarFrame?.enabled === true);
  if (typeof profile.avatarFrame?.color === 'string' && /^#[\da-f]{3,8}$/i.test(profile.avatarFrame.color)) {
    document.documentElement.style.setProperty('--avatar-frame', profile.avatarFrame.color);
  }

  const nameRow = $('.profile-name-row');
  if (profile.verified === true) nameRow.append(makeVerifiedBadge(general.labels?.profileBadge || ''));

  const intro = site.introCard || {};
  const introCard = $('[data-intro-card]');
  if (intro.enabled === true && intro.title) {
    setText('[data-intro-title]', intro.title);
    setText('[data-intro-description]', intro.description || '');
    const href = safeUrl(intro.url, { allowHash: true });
    if (href) introCard.href = href;
    else introCard.removeAttribute('href');
    introCard.hidden = false;
    if (!href) introCard.classList.add('is-static');
  }

  const footerBrand = $('[data-footer-brand]');
  footerBrand.textContent = brand;
  footerBrand.href = '#home';
  const powered = general.poweredBy || {};
  const poweredLink = $('[data-powered-by]');
  const poweredUrl = safeUrl(powered.url);
  if (powered.enabled === true && powered.label && poweredUrl) {
    poweredLink.textContent = powered.label;
    poweredLink.href = poweredUrl;
    poweredLink.target = '_blank';
    poweredLink.rel = 'noopener noreferrer';
    poweredLink.hidden = false;
  }
}

async function init() {
  try {
    const response = await fetch('./data.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`data.json yüklenemedi (${response.status})`);
    const site = await response.json();
    const general = site.general || {};
    setTheme(site.theme);
    setBackground(site.background);
    document.documentElement.classList.toggle('no-animations', general.animationsEnabled === false);
    const title = general.siteTitle || general.brandName || '';
    document.title = title;
    $('meta[name="description"]').content = general.metaDescription || '';
    $('meta[name="theme-color"]').content = site.theme?.background || '#100b19';
    renderProfile(site);
    renderAccounts(site.accounts, general);
    setupNavigation(general);
  } catch (error) {
    console.error(error);
    const list = $('[data-account-list]');
    if (list) {
      list.replaceChildren();
      const message = document.createElement('p');
      message.className = 'empty-state';
      message.textContent = 'İçerik yüklenemedi. Siteyi bir web sunucusu üzerinden aç (file:// çalışmaz).';
      list.append(message);
    }
    setPage(location.hash.slice(1), {}, { updateHistory: false });
  }
}

init();

