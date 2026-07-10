// ============ MAIN SCREENS ============
const mainScreens = {

  // ---- LOGIN ----
  login: () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'welcome-logo' }, 'Zebra'));
    c.appendChild(h('div', { className: 'welcome-tagline' }, 'Your calm space'));
    c.appendChild(spacer('lg'));
    const emailG = h('div', { className: 'input-group' });
    emailG.appendChild(h('label', {}, 'Email'));
    emailG.appendChild(h('input', { className: 'input-field', type: 'email', placeholder: 'you@example.com' }));
    c.appendChild(emailG);
    const passG = h('div', { className: 'input-group' });
    passG.appendChild(h('label', {}, 'Password'));
    passG.appendChild(h('input', { className: 'input-field', type: 'password', placeholder: 'Enter your password' }));
    c.appendChild(passG);
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('dashboard', false) }, 'Log In'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('signup') }, 'Create an account'));
    c.appendChild(spacer('xl'));
    s.appendChild(c);
    return s;
  },

  // ---- SIGN UP ----
  signup: () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'welcome-logo' }, 'Zebra'));
    c.appendChild(h('div', { className: 'welcome-tagline' }, 'Start your journey'));
    c.appendChild(spacer('lg'));
    ['Name', 'Email', 'Password'].forEach(label => {
      const g = h('div', { className: 'input-group' });
      g.appendChild(h('label', {}, label));
      g.appendChild(h('input', {
        className: 'input-field',
        type: label === 'Password' ? 'password' : label === 'Email' ? 'email' : 'text',
        placeholder: label === 'Name' ? 'Your name' : label === 'Email' ? 'you@example.com' : 'Create a password'
      }));
      c.appendChild(g);
    });
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('dashboard', false) }, 'Sign Up'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('login') }, 'Already have an account'));
    c.appendChild(spacer('xl'));
    s.appendChild(c);
    return s;
  },

  // ---- DASHBOARD ----
  dashboard: () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('lg'));
    c.appendChild(h('h1', {}, 'Hello, User'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Take a moment for yourself today'));
    c.appendChild(spacer('lg'));

    // Diary prompt
    const dp = h('div', { className: 'diary-prompt-box', onClick: () => nav('diary-calendar') });
    dp.appendChild(h('p', { className: 'diary-prompt-text' }, 'How are you feeling today?'));
    c.appendChild(dp);
    c.appendChild(spacer());

    // Main cards
    const row = h('div', { className: 'card-row' });
    const c1 = h('div', { className: 'card', onClick: () => nav('personal-space') });
    const i1 = h('div', { className: 'card-icon', innerHTML: IC.user });
    i1.style.background = 'var(--accent-light)';
    c1.appendChild(i1);
    c1.appendChild(h('div', { className: 'card-title' }, 'Personal Space'));
    c1.appendChild(h('div', { className: 'card-subtitle' }, 'Your tools'));
    row.appendChild(c1);

    const c2 = h('div', { className: 'card', onClick: () => nav('community') });
    const i2 = h('div', { className: 'card-icon', innerHTML: IC.community });
    i2.style.background = 'var(--accent-light)';
    c2.appendChild(i2);
    c2.appendChild(h('div', { className: 'card-title' }, 'Community'));
    c2.appendChild(h('div', { className: 'card-subtitle' }, 'Connect'));
    row.appendChild(c2);
    c.appendChild(row);
    c.appendChild(spacer());

    // Mood trend
    c.appendChild(h('div', { className: 'label' }, 'Recent Mood'));
    const trend = h('div', { className: 'mood-trend' });
    [60, 45, 70, 55, 80, 65, 75].forEach(v => {
      const bar = h('div', { className: 'mood-bar' });
      bar.style.height = v + '%';
      trend.appendChild(bar);
    });
    c.appendChild(trend);
    c.appendChild(spacer());

    // Quick access panic
    const qa = h('button', { className: 'quick-access', onClick: () => nav('panic-a') });
    qa.innerHTML = IC.shield + ' Panic Support';
    c.appendChild(qa);
    c.appendChild(spacer('lg'));

    s.appendChild(c);
    s.appendChild(navBar('home'));
    return s;
  },

  // ---- PERSONAL SPACE ----
  'personal-space': () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content centered padded-bottom' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('h2', {}, 'Personal Space'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Your personal toolkit'));
    c.appendChild(spacer('lg'));

    const menu = h('div', { className: 'menu-list' });
    [
      { icon: IC.book, title: 'Diary', screen: 'diary-calendar' },
      { icon: IC.shield, title: 'Panic Support', screen: 'panic-a' },
      { icon: IC.compass, title: 'Decision Guide', screen: 'decision-1' },
    ].forEach(item => {
      const mi = h('button', { className: 'menu-item', onClick: () => nav(item.screen) });
      const left = h('div', { className: 'menu-item-left' });
      left.appendChild(h('div', { className: 'menu-item-icon', innerHTML: item.icon }));
      left.appendChild(h('span', { className: 'menu-item-title' }, item.title));
      mi.appendChild(left);
      mi.appendChild(h('span', { className: 'menu-chevron', innerHTML: IC.chevron }));
      menu.appendChild(mi);
    });
    c.appendChild(menu);
    c.appendChild(spacer('xl'));
    s.appendChild(c);
    s.appendChild(navBar('space'));
    return s;
  },

  // ---- COMMUNITY ----
  community: () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer());
    c.appendChild(h('h2', {}, 'Community'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Anonymous, supportive space'));
    c.appendChild(spacer('sm'));

    const postsContainer = h('div');
    let activeTab = 'All';

    function getPostsForTab(tab) {
      if (tab === 'All') {
        const all = [];
        ['Study','Relationships','Life','Others'].forEach(cat => {
          (state.communityPosts[cat] || []).forEach(p => all.push({ ...p, cat }));
        });
        return all;
      }
      return (state.communityPosts[tab] || []).map(p => ({ ...p, cat: tab }));
    }

    function renderPosts() {
      postsContainer.innerHTML = '';
      const posts = getPostsForTab(activeTab);
      posts.forEach(p => {
        const card = h('div', { className: 'post-card clickable', onClick: () => {
          state._viewPost = p;
          rebuildAndNav('post-detail');
        }});
        card.appendChild(h('span', { className: 'category-label' }, p.cat));
        card.appendChild(h('div', { className: 'post-anon' }, 'Anonymous'));
        card.appendChild(h('p', { className: 'post-text' }, p.text));
        const actions = h('div', { className: 'post-actions' });
        const likeBtn = h('button', { className: 'post-action', onClick: (e) => {
          e.stopPropagation();
          p.likes++;
          likeBtn.innerHTML = IC.heart + `<span>${p.likes}</span>`;
        }});
        likeBtn.innerHTML = IC.heart + `<span>${p.likes}</span>`;
        const replyBtn = h('button', { className: 'post-action' });
        replyBtn.innerHTML = IC.msg + `<span>${p.comments.length}</span>`;
        actions.appendChild(likeBtn);
        actions.appendChild(replyBtn);
        card.appendChild(actions);
        postsContainer.appendChild(card);
      });
    }

    // Tabs
    const tabs = h('div', { className: 'tab-bar' });
    ['All', 'Study', 'Relationships', 'Life', 'Others'].forEach((t, i) => {
      tabs.appendChild(h('button', {
        className: 'tab' + (i === 0 ? ' active' : ''),
        onClick: (e) => {
          tabs.querySelectorAll('.tab').forEach(tb => tb.classList.remove('active'));
          e.target.classList.add('active');
          activeTab = t;
          renderPosts();
        }
      }, t));
    });
    c.appendChild(tabs);
    c.appendChild(postsContainer);
    renderPosts();
    c.appendChild(spacer('lg'));
    s.appendChild(c);
    s.appendChild(navBar('community'));
    return s;
  },

  // ---- POST DETAIL ----
  'post-detail': () => {
    const p = state._viewPost;
    if (!p) return null;
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('community'));
    const c = h('div', { className: 'screen-content padded-bottom' });

    // Post body
    const body = h('div', { className: 'post-detail-body' });
    body.appendChild(h('span', { className: 'category-label' }, p.cat));
    body.appendChild(h('div', { className: 'post-anon' }, 'Anonymous'));
    body.appendChild(h('p', { className: 'post-text' }, p.text));
    const actions = h('div', { className: 'post-actions' });
    const likeBtn = h('button', { className: 'post-action', onClick: () => {
      p.likes++;
      likeBtn.innerHTML = IC.heart + `<span>${p.likes}</span>`;
    }});
    likeBtn.innerHTML = IC.heart + `<span>${p.likes}</span>`;
    const replyBtn = h('button', { className: 'post-action' });
    replyBtn.innerHTML = IC.msg + `<span>${p.comments.length}</span>`;
    actions.appendChild(likeBtn);
    actions.appendChild(replyBtn);
    body.appendChild(actions);
    c.appendChild(body);

    // Comments
    const commentsWrap = h('div', { className: 'comments-section' });
    const countLabel = h('div', { className: 'comment-count-label' }, p.comments.length + ' comments');
    commentsWrap.appendChild(countLabel);

    function renderComments() {
      // Remove old comments (keep label and input row)
      commentsWrap.querySelectorAll('.comment-card').forEach(el => el.remove());
      countLabel.textContent = p.comments.length + ' comments';
      replyBtn.innerHTML = IC.msg + `<span>${p.comments.length}</span>`;
      p.comments.forEach(cm => {
        const cc = h('div', { className: 'comment-card' });
        cc.appendChild(h('div', { className: 'comment-author' }, cm.author));
        cc.appendChild(h('div', { className: 'comment-text' }, cm.text));
        cc.appendChild(h('div', { className: 'comment-time' }, cm.time));
        commentsWrap.appendChild(cc);
      });
    }
    renderComments();

    // Comment input
    const inputRow = h('div', { className: 'comment-input-row' });
    const commentInput = h('input', { className: 'comment-input', placeholder: 'Write a reply...' });
    const sendBtn = h('button', { className: 'comment-send', innerHTML: IC.send, onClick: () => {
      const val = commentInput.value.trim();
      if (!val) return;
      p.comments.push({ author: 'You', text: val, time: 'Just now' });
      commentInput.value = '';
      renderComments();
    }});
    inputRow.appendChild(commentInput);
    inputRow.appendChild(sendBtn);
    commentsWrap.appendChild(inputRow);

    c.appendChild(commentsWrap);
    c.appendChild(spacer('lg'));
    s.appendChild(c);
    return s;
  },

  // ---- SETTINGS ----
  settings: () => {
    const s = h('div');
    s.appendChild(statusBar());
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer());
    c.appendChild(h('h2', {}, 'Settings'));
    c.appendChild(spacer());

    const settingsList = [
      { label: 'Dark Mode', desc: 'Switch appearance', key: 'darkMode', action: (on) => {
        state.darkMode = on;
        document.documentElement.setAttribute('data-theme', on ? 'dark' : '');
        // Rebuild all screens on theme change
        document.querySelectorAll('.screen').forEach(sc => {
          if (!sc.classList.contains('active')) sc.remove();
        });
      }},
      { label: 'Notifications', desc: 'Push alerts and reminders', key: 'notifications' },
      { label: 'Connect Wearable', desc: 'Sync with your device', key: 'wearable' },
      { label: 'Privacy', desc: 'Control your data', key: 'privacy' },
    ];
    settingsList.forEach(st => {
      const row = h('div', { className: 'setting-row' });
      const left = h('div');
      left.appendChild(h('div', { className: 'setting-label' }, st.label));
      left.appendChild(h('div', { className: 'setting-desc' }, st.desc));
      row.appendChild(left);
      const tog = h('button', { className: 'toggle' + (state[st.key] ? ' on' : '') });
      tog.addEventListener('click', () => {
        state[st.key] = !state[st.key];
        tog.classList.toggle('on', state[st.key]);
        if (st.action) st.action(state[st.key]);
      });
      row.appendChild(tog);
      c.appendChild(row);
    });

    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('login', false) }, 'Log Out'));

    s.appendChild(c);
    s.appendChild(navBar('settings'));
    return s;
  },
};
