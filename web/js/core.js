// ============ ICONS (SVG strings) ============
const IC = {
  back: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>`,
  home: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9"/><path d="M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"/></svg>`,
  user: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0112 0v1"/></svg>`,
  community: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  settings: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  heart: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  msg: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
  book: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  shield: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  compass: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  star: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  chevron: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`,
  wifi: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 18c.7 0 1.3.6 1.3 1.3s-.6 1.2-1.3 1.2-1.3-.5-1.3-1.2.6-1.3 1.3-1.3zm0-4.5c2 0 3.8.8 5.1 2.1l-1.5 1.5c-1-1-2.3-1.5-3.6-1.5s-2.7.6-3.6 1.5L7 15.6c1.3-1.3 3.1-2.1 5-2.1zm0-4.5c3.2 0 6 1.3 8.1 3.4l-1.5 1.5C16.8 12.1 14.5 11 12 11s-4.8 1.1-6.6 2.9L3.9 12.4C6 10.3 8.8 9 12 9z"/></svg>`,
  bat: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="6" width="18" height="12" rx="2"/><rect x="21" y="9" width="2" height="6" rx="1"/><rect x="5" y="9" width="10" height="6" fill="var(--bg)"/></svg>`,
  signal: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="16" width="3" height="4" rx="1"/><rect x="7" y="12" width="3" height="8" rx="1"/><rect x="12" y="8" width="3" height="12" rx="1"/><rect x="17" y="4" width="3" height="16" rx="1"/></svg>`,
  send: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  arrowLeft: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>`,
  arrowRight: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`,
  history: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  watch: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6V3h6v3"/><path d="M9 18v3h6v-3"/><circle cx="12" cy="12" r="2"/><path d="M12 10v1"/></svg>`,
  sparkle: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>`,
  lightbulb: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5Z"/></svg>`,
};

// ============ STATE ============
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const DATA = {
  history: [],
  decisionHistory: [
    {
      title: 'Choosing between studying or resting',
      date: 'Today',
      summary: 'The user felt tired but had an upcoming exam, creating a conflict between rest and productivity.',
      options: '<ul><li>Continue studying to stay on track</li><li>Take a break to recover energy</li></ul>',
      thoughts: 'Studying would help short-term goals, but rest might improve long-term performance.',
      reflection: 'Feeling slightly stressed and mentally drained',
      outcome: 'The user chose to take a short break and return to studying later.'
    }
  ],
  diaryEntries: {
    '2026-04-18': { rating: 4, happy: 'Had a good study session', difficult: 'Overthinking at night', proud: 'Stayed consistent with my routine' },
    '2026-04-20': { rating: 3, happy: 'Talked to a friend', difficult: 'Felt anxious about deadlines', proud: 'Asked for help when I needed it' },
    '2026-04-21': { rating: 5, happy: 'Finished a project', difficult: 'Nothing major', proud: 'Managed my time well' },
  },
  communityPosts: {
    All: null, // computed from others
    Study: [
      { id: 's1', text: 'Struggling to stay focused during exam season. Taking it one hour at a time.', likes: 12, comments: [
        { author: 'Anonymous', text: 'Same here. Pomodoro technique helps me a lot.', time: '2h ago' },
        { author: 'Anonymous', text: 'You are not alone in this. One step at a time.', time: '1h ago' },
        { author: 'Anonymous', text: 'Try studying in a new environment, it helped me refocus.', time: '45m ago' },
      ]},
      { id: 's2', text: 'Finally passed the exam I was dreading. Months of silent work paid off.', likes: 34, comments: [
        { author: 'Anonymous', text: 'Congratulations. That takes real discipline.', time: '5h ago' },
        { author: 'Anonymous', text: 'This gives me hope for my own exams.', time: '3h ago' },
      ]},
      { id: 's3', text: 'Does anyone else feel guilty when they take a break from studying?', likes: 21, comments: [
        { author: 'Anonymous', text: 'All the time. But rest is part of the process.', time: '1h ago' },
      ]},
    ],
    Relationships: [
      { id: 'r1', text: 'Learning that setting boundaries is not selfish. It is necessary.', likes: 31, comments: [
        { author: 'Anonymous', text: 'This took me years to understand. Well said.', time: '4h ago' },
        { author: 'Anonymous', text: 'Boundaries are an act of self-respect.', time: '2h ago' },
      ]},
      { id: 'r2', text: 'Missing someone and knowing they are not good for you is a strange kind of grief.', likes: 45, comments: [
        { author: 'Anonymous', text: 'Felt this deeply. It gets easier with time.', time: '6h ago' },
        { author: 'Anonymous', text: 'You are grieving the version of them you hoped for. That is valid.', time: '3h ago' },
        { author: 'Anonymous', text: 'Healing is not linear. Be patient with yourself.', time: '1h ago' },
      ]},
      { id: 'r3', text: 'Told my friend how I really felt today. It was terrifying but freeing.', likes: 28, comments: [
        { author: 'Anonymous', text: 'Vulnerability is strength. Proud of you.', time: '2h ago' },
      ]},
    ],
    Life: [
      { id: 'l1', text: 'Went for a walk today without my phone. It felt peaceful for the first time in weeks.', likes: 24, comments: [
        { author: 'Anonymous', text: 'I need to try this. My screen time is out of control.', time: '3h ago' },
        { author: 'Anonymous', text: 'Nature without distractions hits different.', time: '1h ago' },
      ]},
      { id: 'l2', text: 'Started cooking my own meals instead of ordering. Small win but it feels like progress.', likes: 19, comments: [
        { author: 'Anonymous', text: 'Small wins compound into big changes.', time: '5h ago' },
        { author: 'Anonymous', text: 'What did you make? Looking for easy recipes.', time: '2h ago' },
        { author: 'Anonymous', text: 'This inspired me to do the same today.', time: '30m ago' },
      ]},
    ],
    Others: [
      { id: 'o1', text: 'Some days are just about getting through. And that is enough.', likes: 18, comments: [
        { author: 'Anonymous', text: 'Surviving is an achievement too.', time: '4h ago' },
      ]},
      { id: 'o2', text: 'I wish people talked more about how exhausting it is to appear fine every day.', likes: 52, comments: [
        { author: 'Anonymous', text: 'The mask gets heavy. You do not have to wear it here.', time: '6h ago' },
        { author: 'Anonymous', text: 'This community is proof that you are not the only one feeling this.', time: '3h ago' },
        { author: 'Anonymous', text: 'Thank you for saying what so many of us feel.', time: '1h ago' },
        { author: 'Anonymous', text: 'It is okay to not be okay.', time: '45m ago' },
      ]},
      { id: 'o3', text: 'Journaling before bed has changed my sleep quality dramatically.', likes: 15, comments: [
        { author: 'Anonymous', text: 'What do you write about? Prompts or free form?', time: '2h ago' },
        { author: 'Anonymous', text: 'Trying this tonight. Thank you for sharing.', time: '1h ago' },
      ]},
    ],
  },
};

const state = {
  user: {
    name: 'User',
    email: 'user@example.com'
  },
  history: [...DATA.history],
  decisionHistory: [...DATA.decisionHistory],
  currentScreen: 'login',
  darkMode: false,
  diary: { rating: 0, happy: '', difficult: '', proud: '' },
  diaryEntries: JSON.parse(JSON.stringify(DATA.diaryEntries)),
  calendarMonth: new Date().getMonth(),
  calendarYear: new Date().getFullYear(),
  selectedDate: null,
  decision: { question: '', options: '', values: [], feelings: {}, worry: '', pros: '', cons: '', freeChoice: '' },
  notifications: true,
  wearable: false,
  privacy: true,
  communityPosts: JSON.parse(JSON.stringify(DATA.communityPosts)),
  userPosts: [],
  likedPosts: new Set(),
};

// ============ HELPERS ============
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') el.className = v;
    else if (k === 'innerHTML') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  }
  children.flat().forEach(c => {
    if (c == null) return;
    if (typeof c === 'string' || typeof c === 'number') {
      el.appendChild(document.createTextNode(String(c)));
    } else {
      el.appendChild(c);
    }
  });
  return el;
}

function topBar(backTo, title = '', ariaLabel = 'Go back') {
  const bar = h('div', { className: 'top-bar' },
    h('button', { className: 'back-btn', 'aria-label': ariaLabel, onClick: () => nav(backTo), innerHTML: IC.back + ' Back' }),
    title ? h('span', { className: 'top-bar-title' }, title) : h('span'),
    h('span')
  );
  return bar;
}

function navBar(active = 'home') {
  const items = [
    { id: 'home', icon: IC.home, label: 'Home', screen: 'dashboard' },
    { id: 'space', icon: IC.compass, label: 'Space', screen: 'personal-space' },
    { id: 'history', icon: IC.history, label: 'History', screen: 'history' },
    { id: 'profile', icon: IC.user, label: 'Profile', screen: 'profile' },
  ];
  const bar = h('div', { className: 'nav-bar' });
  items.forEach(it => {
    bar.appendChild(h('button', {
      className: 'nav-item' + (active === it.id ? ' active' : ''),
      'aria-current': active === it.id ? 'page' : undefined,
      onClick: () => nav(it.screen, false),
      innerHTML: it.icon + `<span>${it.label}</span>`
    }));
  });
  return bar;
}

function spacer(size = '') {
  return h('div', { className: size ? `spacer-${size}` : 'spacer' });
}

function progressDots(total, current) {
  const wrap = h('div', { className: 'progress-dots' });
  for (let i = 0; i < total; i++) {
    wrap.appendChild(h('div', {
      className: 'progress-dot' + (i === current ? ' active' : i < current ? ' done' : '')
    }));
  }
  return wrap;
}

// ============ NAVIGATION ============
function nav(screenId, pushHistory = true) {
  if (pushHistory && state.currentScreen) state.history.push(state.currentScreen);
  state.currentScreen = screenId;
  renderScreen(screenId);
}

function goBack() {
  const prev = state.history.pop();
  if (prev) { state.currentScreen = prev; renderScreen(prev); }
}

function renderScreen(id) {
  const app = document.getElementById('app');
  // Keep nav bar screens from adding to history when switching tabs
  const allScreens = app.querySelectorAll('.screen');
  allScreens.forEach(s => s.classList.remove('active'));

  let screen = document.getElementById('screen-' + id);
  if (!screen) {
    screen = buildScreen(id);
    if (!screen) return;
    screen.id = 'screen-' + id;
    screen.className = 'screen';
    app.appendChild(screen);
  }
  // Force reflow then activate
  requestAnimationFrame(() => screen.classList.add('active'));
}

// ============ SCREEN BUILDER (dispatch) ============
function buildScreen(id) {
  // Remove old version if rebuilding
  const old = document.getElementById('screen-' + id);
  if (old) old.remove();

  const builders = {
    ...mainScreens,
    ...flowScreens,
  };
  const fn = builders[id];
  return fn ? fn() : null;
}

function rebuildAndNav(id) {
  const old = document.getElementById('screen-' + id);
  if (old) old.remove();
  nav(id);
}

// Zebra SVG mascot
function zebraMascot() {
  return h('div', { className: 'zebra-mascot', innerHTML: `<svg aria-hidden="true" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="40" cy="52" rx="22" ry="18" fill="var(--bg-tertiary)"/>
    <ellipse cx="40" cy="36" rx="16" ry="14" fill="var(--bg-secondary)" stroke="var(--text-tertiary)" stroke-width="1.5"/>
    <rect x="30" y="24" width="4" height="10" rx="2" fill="var(--text-tertiary)" transform="rotate(-15 32 24)"/>
    <rect x="46" y="24" width="4" height="10" rx="2" fill="var(--text-tertiary)" transform="rotate(15 48 24)"/>
    <circle cx="35" cy="35" r="2" fill="var(--text-primary)"/>
    <circle cx="45" cy="35" r="2" fill="var(--text-primary)"/>
    <path d="M37 41 Q40 44 43 41" stroke="var(--text-tertiary)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <line x1="32" y1="30" x2="38" y2="32" stroke="var(--text-tertiary)" stroke-width="1"/>
    <line x1="48" y1="30" x2="42" y2="32" stroke="var(--text-tertiary)" stroke-width="1"/>
    <line x1="34" y1="36" x2="28" y2="38" stroke="var(--text-tertiary)" stroke-width="1"/>
    <line x1="46" y1="36" x2="52" y2="38" stroke="var(--text-tertiary)" stroke-width="1"/>
  </svg>` });
}

function createScreen(content, options = {}) {
  const s = h('div', { className: 'screen-wrapper' });
  if (options.topBar) s.appendChild(options.topBar);
  s.appendChild(content);
  if (options.navBar) s.appendChild(options.navBar);
  if (options.fab) s.appendChild(options.fab);
  if (options.overlay) s.appendChild(options.overlay);
  return s;
}
