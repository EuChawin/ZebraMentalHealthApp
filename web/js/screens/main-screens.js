// ============ SHARED RENDERERS ============
function renderLikeButton(p, likeBtn) {
  const isLiked = state.likedPosts.has(p.id);
  likeBtn.className = 'post-action' + (isLiked ? ' liked' : '');
  likeBtn.innerHTML = IC.heart + `<span>${p.likes}</span>`;
}

function handleLikeToggle(p, likeBtn, e) {
  if (e) e.stopPropagation();
  if (state.likedPosts.has(p.id)) {
    state.likedPosts.delete(p.id);
    p.likes = Math.max(0, p.likes - 1);
  } else {
    state.likedPosts.add(p.id);
    p.likes++;
  }
  renderLikeButton(p, likeBtn);
}

function renderPostCard(p, isDetail = false) {
  const card = h('div', { className: isDetail ? 'post-detail-body' : 'post-card clickable' });
  if (!isDetail) {
    card.addEventListener('click', () => {
      state._viewPost = p;
      rebuildAndNav('post-detail');
    });
  }
  
  const headerRow = h('div', { className: 'post-header-row' });
  headerRow.appendChild(h('span', { className: 'category-label', style: 'margin: 0;' }, p.cat));
  const modLabel = h('span', { className: 'post-moderation-label' });
  modLabel.innerHTML = '🛡️ Monitored for safety';
  headerRow.appendChild(modLabel);
  card.appendChild(headerRow);
  
  card.appendChild(h('div', { className: 'post-anon' }, p.author || 'Anonymous'));
  card.appendChild(h('p', { className: 'post-text' }, p.text));
  
  const actions = h('div', { className: 'post-actions' });
  const likeBtn = h('button', { onClick: (e) => handleLikeToggle(p, likeBtn, e) });
  renderLikeButton(p, likeBtn);
  
  const replyBtn = h('button', { className: 'post-action' });
  replyBtn.innerHTML = IC.msg + `<span>${(p.comments||[]).length}</span>`;
  actions.appendChild(likeBtn);
  actions.appendChild(replyBtn);
  card.appendChild(actions);
  
  return card;
}

// ============ MAIN SCREENS ============
const mainScreens = {

  // ---- LOGIN ----
  login: () => {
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
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('consent', false) }, 'Log In'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('signup') }, 'Create an account'));
    c.appendChild(spacer('xl'));
    return createScreen(c);
  },

  // ---- SIGN UP ----
  signup: () => {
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
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('consent', false) }, 'Sign Up'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('login') }, 'Already have an account'));
    c.appendChild(spacer('xl'));
    return createScreen(c);
  },

  // ---- CONSENT ----
  consent: () => {
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('h2', {}, 'Your privacy matters'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Your data is private and under your control.'));
    c.appendChild(spacer('lg'));
    
    const list = h('ul', { className: 'consent-list' });
    ['Your entries are personal', 'You control what you share', 'You can delete your data anytime'].forEach(text => {
      const li = h('li');
      li.appendChild(h('span', { className: 'summary-bullet' }));
      li.appendChild(h('span', {}, text));
      list.appendChild(li);
    });
    c.appendChild(list);
    c.appendChild(spacer('lg'));
    
    let chk1 = false, chk2 = false;
    const btn = h('button', { className: 'btn btn-primary', disabled: 'true' }, 'Continue');
    btn.style.opacity = '0.5';
    
    const checkState = () => {
      if (chk1 && chk2) {
        btn.removeAttribute('disabled');
        btn.style.opacity = '1';
      } else {
        btn.setAttribute('disabled', 'true');
        btn.style.opacity = '0.5';
      }
    };
    
    const cg1 = h('label', { className: 'checkbox-group' });
    const i1 = h('input', { type: 'checkbox' });
    i1.addEventListener('change', e => { chk1 = e.target.checked; checkState(); });
    cg1.appendChild(i1);
    cg1.appendChild(h('span', {}, 'I understand and agree'));
    
    const cg2 = h('label', { className: 'checkbox-group' });
    const i2 = h('input', { type: 'checkbox' });
    i2.addEventListener('change', e => { chk2 = e.target.checked; checkState(); });
    cg2.appendChild(i2);
    cg2.appendChild(h('span', {}, 'I understand how my data is used'));
    
    c.appendChild(cg1);
    c.appendChild(cg2);
    c.appendChild(spacer('lg'));
    
    btn.addEventListener('click', () => { if(chk1 && chk2) nav('dashboard', false); });
    c.appendChild(btn);
    c.appendChild(spacer('xl'));
    return createScreen(c);
  },

  // ---- HISTORY ----
  history: () => {
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'History'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Your past records'));
    c.appendChild(spacer('lg'));
    
    // Tabs
    const tabs = h('div', { className: 'tab-bar' });
    let activeTab = 'Diary';
    const listContainer = h('div');
    
    function renderList() {
      listContainer.innerHTML = '';
      if (activeTab === 'Diary') {
        const entries = Object.entries(state.diaryEntries || {}).sort((a,b) => a[0] < b[0] ? 1 : -1);
        if (entries.length === 0) {
          listContainer.appendChild(h('div', { className: 'supportive-msg' }, "You haven't written any diary entries yet."));
        } else {
          entries.forEach(([date, item]) => {
            const card = h('div', { className: 'card', style: 'margin-bottom:12px;', onClick: () => {
              state._viewDiary = { date, item };
              nav('diary-summary');
            }});
            card.appendChild(h('div', { className: 'label' }, date));
            card.appendChild(spacer('xs'));
            card.appendChild(h('h3', {}, 'Diary Entry'));
            card.appendChild(spacer('xs'));
            card.appendChild(h('p', { className: 'subtitle' }, item.happy ? `Highlight: ${item.happy}` : 'Read your reflection.'));
            listContainer.appendChild(card);
          });
        }
      } else {
        if (!state.decisionHistory || state.decisionHistory.length === 0) {
          listContainer.appendChild(h('div', { className: 'supportive-msg' }, "You haven't saved any decisions yet."));
        } else {
          state.decisionHistory.slice().reverse().forEach(item => {
            const card = h('div', { className: 'card', style: 'margin-bottom:12px; cursor:pointer;', onClick: () => {
              state._viewDecision = item;
              nav('decision-summary');
            }});
            card.appendChild(h('div', { className: 'label' }, item.date));
            card.appendChild(spacer('xs'));
            card.appendChild(h('h3', {}, item.title));
            card.appendChild(spacer('xs'));
            card.appendChild(h('p', { className: 'subtitle' }, item.summary));
            listContainer.appendChild(card);
          });
        }
      }
    }

    ['Diary', 'Decisions'].forEach((t, i) => {
      tabs.appendChild(h('button', {
        className: 'tab' + (i === 0 ? ' active' : ''),
        style: 'flex: 1; text-align: center;',
        onClick: (e) => {
          tabs.querySelectorAll('.tab').forEach(tb => tb.classList.remove('active'));
          e.target.classList.add('active');
          activeTab = t;
          renderList();
        }
      }, t));
    });
    c.appendChild(tabs);
    c.appendChild(spacer('sm'));
    c.appendChild(listContainer);
    renderList();
    
    c.appendChild(spacer('xl'));
    return createScreen(c, { navBar: navBar('history') });
  },

  // ---- DASHBOARD ----
  dashboard: () => {
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('lg'));
    
    // Top
    const greetingContainer = h('div', { style: 'padding: 0 16px;' });
    greetingContainer.appendChild(h('h1', { style: 'text-align: left; font-size: 26px;' }, `Hello, ${state.user.name}`));
    greetingContainer.appendChild(h('p', { className: 'subtitle', style: 'text-align: left; margin-top: 4px;' }, 'Take a moment for yourself today'));
    c.appendChild(greetingContainer);
    c.appendChild(spacer('sm'));
    
    // Recent mood indicator strip
    const trendWrap = h('div', { className: 'mood-strip' });
    const trendHeader = h('div', { style: 'width: 100%; display: flex; flex-direction: column; gap: 12px;' });
    
    const thTitle = h('div', { style: 'display: flex; justify-content: space-between; align-items: baseline;' });
    thTitle.appendChild(h('span', { style: 'font-size: 15px; font-weight: 600;' }, 'Your Recent Mood'));
    thTitle.appendChild(h('span', { style: 'font-size: 11px; color: var(--text-tertiary);' }, 'Every day is different, and that\'s okay'));
    trendHeader.appendChild(thTitle);
    
    const emojis = { 5: '😄', 4: '🙂', 3: '😐', 2: '😔', 1: '😞' };
    const getBg = (r) => r >= 4 ? 'rgba(91,166,122,0.15)' : r === 3 ? 'rgba(234,179,8,0.15)' : 'rgba(212,84,78,0.15)';
    const strip = h('div', { style: 'display: flex; justify-content: space-between; width: 100%;' });
    
    // Generate last 7 days
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
      const entry = state.diaryEntries[dateStr];
      const rating = entry && entry.rating ? entry.rating : 0;
      
      const dayDiv = h('div', { className: 'mood-day' });
      const emojiDiv = h('div', { className: 'mood-emoji' + (!rating ? ' none' : '') });
      if (rating) {
        emojiDiv.style.background = getBg(rating);
        emojiDiv.innerText = emojis[rating];
      }
      dayDiv.appendChild(emojiDiv);
      dayDiv.appendChild(h('span', {}, dayName));
      strip.appendChild(dayDiv);
    }
    trendHeader.appendChild(strip);
    trendWrap.appendChild(trendHeader);
    
    c.appendChild(trendWrap);
    c.appendChild(spacer('sm'));

    // Middle focus: Diary navigation trigger — tapping opens today's diary entry
    const qeContainer = h('div', { style: 'background: var(--bg-secondary); padding: 14px 16px; border-radius: var(--radius);' });
    qeContainer.appendChild(h('h2', { style: 'font-size: 16px; margin-bottom: 8px; text-align: center;' }, 'How are you feeling today?'));
    
    const qeTrigger = h('div', {
      className: 'diary-input-clean',
      style: 'cursor: pointer; user-select: none; color: var(--text-tertiary); min-height: 38px; display: flex; align-items: center;',
      onClick: () => {
        const todayStr = new Date().toISOString().split('T')[0];
        state.selectedDate = todayStr;
        nav('diary-entry');
      }
    }, 'Write in your diary\u2026');
    qeContainer.appendChild(qeTrigger);
    
    c.appendChild(qeContainer);
    c.appendChild(spacer('sm'));

    // Below: Cards
    const c1 = h('div', { className: 'card', onClick: () => nav('decision-1') });
    c1.style.display = 'flex';
    c1.style.alignItems = 'center';
    c1.style.gap = '16px';
    const i1 = h('div', { className: 'card-icon', innerHTML: IC.compass, style: 'margin-bottom: 0;' });
    i1.style.background = 'var(--accent-light)';
    c1.appendChild(i1);
    const c1Text = h('div');
    c1Text.appendChild(h('div', { className: 'card-title' }, 'Think It Through'));
    c1Text.appendChild(h('div', { className: 'card-subtitle' }, 'Decision guide'));
    c1.appendChild(c1Text);
    c.appendChild(c1);
    c.appendChild(spacer('sm'));

    // Grid: Breathe + Insight Check
    const grid = h('div', { className: 'home-actions-grid' });
    
    // Breathe
    const orbWrap = h('div', { className: 'breathing-orb-wrap', onClick: () => nav('panic-b'), style: 'margin: 0; padding: 12px 0; justify-content: center;' });
    const orb = h('div', { className: 'breathing-orb', style: 'width: 80px; height: 80px; font-size: 13px;' });
    orb.appendChild(h('span', { className: 'breathing-orb-text' }, 'Breathe'));
    orbWrap.appendChild(orb);
    grid.appendChild(orbWrap);

    // Insight Check Live Card
    const liveInsight = h('div', { className: 'insight-live-card', onClick: () => nav('personal-space') });
    liveInsight.style.cursor = 'pointer';
    const liveTitle = h('div', { className: 'insight-live-title' });
    liveTitle.appendChild(h('span', { innerHTML: IC.lightbulb, style: 'width: 16px; height: 16px; display: inline-block;' }));
    liveTitle.appendChild(h('span', {}, 'Insight Check'));
    liveInsight.appendChild(liveTitle);
    liveInsight.appendChild(h('div', { className: 'insight-live-text' }, 'You seem slightly reflective today. Taking short pauses may help you stay focused and balanced.'));
    liveInsight.appendChild(h('div', { className: 'insight-live-footer' }, 'Based on recent activity'));
    grid.appendChild(liveInsight);
    
    c.appendChild(grid);
    c.appendChild(spacer('xs'));

    // Wearable Signal Card
    const wearCard = h('div', { className: 'wearable-card' });
    const wearIcon = h('div', { className: 'wearable-card-icon', innerHTML: IC.watch });
    const wearBody = h('div', { className: 'wearable-card-body' });
    wearBody.appendChild(h('div', { className: 'wearable-card-title' }, 'Wearable Signal'));
    wearBody.appendChild(h('div', { className: 'wearable-card-desc' }, 'Your wearable suggests mild stress'));
    wearBody.appendChild(h('div', { className: 'wearable-card-sync' }, 'Synced from smartwatch'));
    wearCard.appendChild(wearIcon);
    wearCard.appendChild(wearBody);
    c.appendChild(wearCard);
    
    c.appendChild(spacer('sm'));
    return createScreen(c, { navBar: navBar('home') });
  },

  // ---- PERSONAL SPACE ----
  'personal-space': () => {
    const c = h('div', { className: 'screen-content centered padded-bottom' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('h2', {}, 'Personal Space'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Your personal toolkit'));
    c.appendChild(spacer('lg'));

    const menu = h('div', { className: 'menu-list' });
    [
      { icon: IC.book, title: 'Diary', screen: 'diary-calendar' },
      { icon: IC.shield, title: 'Panic Support', screen: 'panic-b' },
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
    return createScreen(c, { navBar: navBar('space') });
  },

  // ---- COMMUNITY ----
  community: () => {
    const c = h('div', { className: 'screen-content padded-bottom' });
    const tb = topBar('profile', 'Community');
    c.appendChild(spacer('sm'));
    
    // Moderation Badge
    const modBadge = h('div', { className: 'moderation-badge' });
    modBadge.innerHTML = '🛡️ AI Moderated · Safe Space';
    c.appendChild(h('div', { style: 'text-align: center;' }, modBadge));
    c.appendChild(h('p', { className: 'subtitle', style: 'text-align: center; font-size: 12px; margin-top: 0; margin-bottom: 16px;' }, 'Content is reviewed to maintain a respectful environment'));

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
      let allPosts = posts;
      if (activeTab === 'All') {
        allPosts = [...state.userPosts.map(p => ({...p, cat: p.cat})), ...posts];
      } else {
        allPosts = [...state.userPosts.filter(p => p.cat === activeTab), ...posts];
      }
      
      allPosts.forEach(p => {
        postsContainer.appendChild(renderPostCard(p, false));
      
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
    // FAB Button & Modal
    const fab = h('button', { className: 'fab-create', innerHTML: '+', onClick: () => overlay.classList.add('active') });
    

    const overlay = h('div', { className: 'create-post-overlay', onClick: (e) => {
      if (e.target === overlay) overlay.classList.remove('active');
    }});
    const modal = h('div', { className: 'create-post-modal' });
    modal.appendChild(h('h3', { style: 'margin-bottom: 16px;' }, 'Create a Post'));
    
    const catSelect = h('select', { className: 'input-field', style: 'margin-bottom: 12px;' });
    ['Study', 'Relationships', 'Life', 'Others'].forEach(opt => {
      catSelect.appendChild(h('option', { value: opt }, opt));
    });
    modal.appendChild(catSelect);
    
    const textInput = h('textarea', { className: 'input-field', placeholder: 'Share what\'s on your mind...', rows: '4', style: 'margin-bottom: 16px;' });
    modal.appendChild(textInput);
    
    const submitBtn = h('button', { className: 'btn btn-primary', onClick: () => {
      if (!textInput.value.trim()) return;
      state.userPosts.unshift({
        id: 'u' + Date.now(),
        cat: catSelect.value,
        text: textInput.value.trim(),
        likes: 0,
        comments: [],
        author: 'Anonymous'
      });
      textInput.value = '';
      overlay.classList.remove('active');
      renderPosts();
    }}, 'Post Anonymously');
    modal.appendChild(submitBtn);
    
    overlay.appendChild(modal);

    return createScreen(c, { topBar: tb, fab: fab, overlay: overlay });
  },

  // ---- POST DETAIL ----
  'post-detail': () => {
    const p = state._viewPost;
    if (!p) return null;
    const c = h('div', { className: 'screen-content padded-bottom' });
    const tb = topBar('community');

    // Post body
    const body = renderPostCard(p, true);
    c.appendChild(body);

    // Comments
    const commentsWrap = h('div', { className: 'comments-section' });
    const countLabel = h('div', { className: 'comment-count-label' }, (p.comments||[]).length + ' comments');
    commentsWrap.appendChild(countLabel);

    function renderComments() {
      // Remove old comments (keep label and input row)
      commentsWrap.querySelectorAll('.comment-card').forEach(el => el.remove());
      countLabel.textContent = (p.comments||[]).length + ' comments';
      replyBtn.innerHTML = IC.msg + `<span>${(p.comments||[]).length}</span>`;
      (p.comments||[]).forEach(cm => {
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
      if (!p.comments) p.comments = [];
      p.comments.push({ author: 'You', text: val, time: 'Just now' });
      commentInput.value = '';
      renderComments();
    }});
    inputRow.appendChild(commentInput);
    inputRow.appendChild(sendBtn);
    commentsWrap.appendChild(inputRow);

    c.appendChild(commentsWrap);
    c.appendChild(spacer('lg'));
    return createScreen(c);
  },

  // ---- PROFILE ----
  profile: () => {
    const top = h('div', { className: 'top-bar' });
    top.appendChild(h('span')); // empty left
    top.appendChild(h('span', { className: 'top-bar-title' }, 'Profile'));
    const setBtn = h('button', { className: 'back-btn', innerHTML: IC.settings, onClick: () => nav('settings') });
    top.appendChild(setBtn);

    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('sm'));
    
    const header = h('div', { className: 'profile-header' });
    const avatar = h('div', { className: 'profile-avatar', innerHTML: IC.user });
    header.appendChild(avatar);
    header.appendChild(h('h2', {}, state.user.name));
    header.appendChild(h('p', { className: 'subtitle', style: 'margin-top: 4px;' }, state.user.email));
    c.appendChild(header);
    c.appendChild(spacer('lg'));
    
    // SECTION 1: Your Journey
    c.appendChild(h('h3', { style: 'font-size: 14px; color: var(--text-secondary); margin-bottom: 12px; padding: 0 4px;' }, 'Your Journey'));
    const statsGrid = h('div', { style: 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px;' });
    
    const totalEntries = Object.keys(state.diaryEntries).length;
    const totalDecisions = state.decisionHistory.length;
    let streak = 0;
    let d = new Date();
    while (state.diaryEntries[d.toISOString().split('T')[0]]) { streak++; d.setDate(d.getDate() - 1); }
    if (streak === 0) {
       d = new Date(); d.setDate(d.getDate() - 1);
       while (state.diaryEntries[d.toISOString().split('T')[0]]) { streak++; d.setDate(d.getDate() - 1); }
    }

    const statCard = (label, val) => {
      const card = h('div', { className: 'card', style: 'padding: 16px; text-align: center;' });
      card.appendChild(h('div', { style: 'font-size: 24px; font-weight: 700; color: var(--accent); margin-bottom: 4px;' }, String(val)));
      card.appendChild(h('div', { style: 'font-size: 12px; color: var(--text-secondary); line-height: 1.2;' }, label));
      return card;
    };
    
    statsGrid.appendChild(statCard('Reflections written', totalEntries));
    statsGrid.appendChild(statCard('Decisions made', totalDecisions));
    statsGrid.appendChild(statCard('Current streak (days)', streak));
    c.appendChild(statsGrid);

    // SECTION 2: Insights
    c.appendChild(h('h3', { style: 'font-size: 14px; color: var(--text-secondary); margin-bottom: 12px; padding: 0 4px;' }, 'Insights'));
    const insightCard = h('div', { className: 'card', style: 'background: var(--accent-light); padding: 16px; margin-bottom: 24px;' });
    insightCard.appendChild(h('p', { style: 'font-size: 14px; color: var(--text-primary); margin-bottom: 8px; font-weight: 500;' }, '💡 You’ve been more consistent this week.'));
    insightCard.appendChild(h('p', { style: 'font-size: 14px; color: var(--text-primary); font-weight: 500;' }, '💡 You tend to reflect more in the evening.'));
    c.appendChild(insightCard);

    // SECTION 3: Recent Activity
    c.appendChild(h('h3', { style: 'font-size: 14px; color: var(--text-secondary); margin-bottom: 12px; padding: 0 4px;' }, 'Recent Activity'));
    const activityList = h('div', { style: 'display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px;' });
    
    const entries = Object.keys(state.diaryEntries).sort().reverse();
    if (entries.length > 0) {
      const lastE = state.diaryEntries[entries[0]];
      const a1 = h('div', { className: 'card', style: 'padding: 12px 16px; display: flex; align-items: center; gap: 12px;' });
      a1.appendChild(h('div', { style: 'font-size: 20px;' }, '📝'));
      const a1Text = h('div');
      a1Text.appendChild(h('div', { style: 'font-size: 14px; font-weight: 500;' }, 'Diary Entry'));
      a1Text.appendChild(h('div', { style: 'font-size: 12px; color: var(--text-tertiary);' }, (lastE.journal || 'Reflected on the day').substring(0, 30) + '...'));
      a1.appendChild(a1Text);
      activityList.appendChild(a1);
    }
    if (state.decisionHistory.length > 0) {
      const lastD = state.decisionHistory[state.decisionHistory.length - 1];
      const a2 = h('div', { className: 'card', style: 'padding: 12px 16px; display: flex; align-items: center; gap: 12px;' });
      a2.appendChild(h('div', { style: 'font-size: 20px;' }, '⚖️'));
      const a2Text = h('div');
      a2Text.appendChild(h('div', { style: 'font-size: 14px; font-weight: 500;' }, 'Decision'));
      a2Text.appendChild(h('div', { style: 'font-size: 12px; color: var(--text-tertiary);' }, lastD.title));
      a2.appendChild(a2Text);
      activityList.appendChild(a2);
    }
    if (activityList.children.length === 0) {
      activityList.appendChild(h('div', { style: 'font-size: 13px; color: var(--text-tertiary); text-align: center; padding: 16px;' }, 'No recent activity yet.'));
    }
    c.appendChild(activityList);

    // SECTION 4: Options
    c.appendChild(h('h3', { style: 'font-size: 14px; color: var(--text-secondary); margin-bottom: 12px; padding: 0 4px;' }, 'Options'));
    const menu = h('div', { className: 'menu-list' });
    [
      { icon: IC.community, title: 'Community Support', screen: 'community' },
      { icon: IC.settings, title: 'Settings', screen: 'settings' }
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
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => nav('login', false) }, 'Log Out'));
    
    return createScreen(c, { topBar: top, navBar: navBar('profile') });
  },

  // ---- SETTINGS ----
  settings: () => {
    const c = h('div', { className: 'screen-content padded-bottom' });
    const tb = topBar('profile', 'Settings');
    c.appendChild(spacer());

    const settingsList = [
      { label: 'Dark Mode', desc: 'Switch appearance', key: 'darkMode', action: (on) => {
        state.darkMode = on;
        document.documentElement.setAttribute('data-theme', on ? 'dark' : '');
        document.querySelectorAll('.screen').forEach(sc => {
          if (!sc.classList.contains('active')) sc.remove();
        });
      }},
      { label: 'Support Zebra', desc: 'Help us keep this space running', key: 'donate', action: () => nav('donate'), icon: IC.heart },
      { label: 'Help / FAQ', desc: 'Find answers', key: 'faq' },
      { label: 'About Zebra', desc: 'App version and info', key: 'about' },
      { label: 'Contact Support', desc: 'Reach out to us', key: 'contact' },
    ];
    settingsList.forEach(st => {
      const row = h('div', { className: 'setting-row' });
      const left = h('div');
      
      const labelRow = h('div', { style: 'display: flex; align-items: center; gap: 8px;' });
      if (st.icon) {
        labelRow.appendChild(h('span', { innerHTML: st.icon, style: 'width: 16px; height: 16px; color: var(--danger);' }));
      }
      labelRow.appendChild(h('span', { className: 'setting-label' }, st.label));
      
      left.appendChild(labelRow);
      left.appendChild(h('div', { className: 'setting-desc' }, st.desc));
      row.appendChild(left);
      
      if (st.key === 'darkMode') {
        const tog = h('button', { className: 'toggle' + (state[st.key] ? ' on' : '') });
        tog.addEventListener('click', () => {
          state[st.key] = !state[st.key];
          tog.classList.toggle('on', state[st.key]);
          if (st.action) st.action(state[st.key]);
        });
        row.appendChild(tog);
      } else {
        const chev = h('div', { innerHTML: IC.chevron, style: 'color: var(--text-tertiary); width: 20px; height: 20px;' });
        row.appendChild(chev);
        row.style.cursor = 'pointer';
        if (st.action) row.addEventListener('click', st.action);
      }
      
      c.appendChild(row);
    });

    return createScreen(c);
  },

  // ---- DONATE ----
  donate: () => {
    const c = h('div', { className: 'screen-content padded-bottom' });
    const tb = topBar('settings', 'Support Zebra');
    c.appendChild(spacer('lg'));
    
    // Header
    const header = h('div', { style: 'text-align: center;' });
    header.appendChild(zebraMascot());
    header.appendChild(spacer('sm'));
    header.appendChild(h('h2', {}, 'Support Zebra'));
    header.appendChild(h('p', { className: 'subtitle', style: 'margin-top: 4px;' }, 'Help us keep this safe space growing'));
    c.appendChild(header);
    c.appendChild(spacer('lg'));
    
    // Content
    const content = h('div', { className: 'card' });
    content.appendChild(h('p', { style: 'font-size: 14px; line-height: 1.5; color: var(--text-primary); text-align: center;' }, 
      'Zebra is built to support people through stress, reflection, and decision-making. Your support helps us improve the experience and reach more users.'));
    c.appendChild(content);
    c.appendChild(spacer('lg'));

    // Donation Tiers
    const tiersWrap = h('div', { style: 'display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 16px;' });
    
    const createTier = (amount, desc, isSelected = false) => {
      const btn = h('button', { 
        className: 'card clickable' + (isSelected ? ' selected-tier' : ''),
        style: 'padding: 16px; display: flex; align-items: center; justify-content: space-between; border: 2px solid ' + (isSelected ? 'var(--accent)' : 'transparent') + '; text-align: left;'
      });
      const left = h('div', { style: 'display: flex; flex-direction: column; align-items: flex-start; gap: 4px;' });
      left.appendChild(h('span', { style: 'font-size: 18px; font-weight: 700; color: ' + (isSelected ? 'var(--accent)' : 'var(--text-primary)') }, amount));
      left.appendChild(h('span', { style: 'font-size: 12px; color: var(--text-secondary);' }, desc));
      btn.appendChild(left);
      
      const radio = h('div', { style: 'width: 20px; height: 20px; border-radius: 50%; border: 2px solid ' + (isSelected ? 'var(--accent)' : 'var(--border)') + '; background: ' + (isSelected ? 'var(--accent)' : 'transparent') + '; box-shadow: inset 0 0 0 3px var(--bg);' });
      btn.appendChild(radio);
      
      btn.addEventListener('click', () => {
        tiersWrap.querySelectorAll('.card').forEach(c => {
          c.style.borderColor = 'transparent';
          c.classList.remove('selected-tier');
          const r = c.querySelector('div:last-child');
          if (r && r.style.borderRadius === '50%') {
            r.style.borderColor = 'var(--border)';
            r.style.background = 'transparent';
          }
          const t = c.querySelector('span:first-child');
          if (t) t.style.color = 'var(--text-primary)';
        });
        btn.style.borderColor = 'var(--accent)';
        btn.classList.add('selected-tier');
        radio.style.borderColor = 'var(--accent)';
        radio.style.background = 'var(--accent)';
        left.querySelector('span').style.color = 'var(--accent)';
      });
      
      return btn;
    };

    tiersWrap.appendChild(createTier('$2', 'Support a small step'));
    tiersWrap.appendChild(createTier('$5', 'Help improve features', true));
    tiersWrap.appendChild(createTier('$10', 'Support the community'));
    
    const customTier = h('div', { className: 'card', style: 'padding: 16px; display: flex; align-items: center; gap: 12px;' });
    customTier.appendChild(h('span', { style: 'font-size: 18px; font-weight: 700;' }, '$'));
    const customInput = h('input', { type: 'number', placeholder: 'Custom amount', style: 'border: none; background: transparent; font-size: 16px; width: 100%; outline: none; color: var(--text-primary); font-family: var(--font);' });
    customTier.appendChild(customInput);
    
    customTier.addEventListener('click', () => {
        tiersWrap.querySelectorAll('.card').forEach(c => {
          c.style.borderColor = 'transparent';
          c.classList.remove('selected-tier');
          const r = c.querySelector('div:last-child');
          if (r && r.style.borderRadius === '50%') {
            r.style.borderColor = 'var(--border)';
            r.style.background = 'transparent';
          }
          const t = c.querySelector('span:first-child');
          if (t && c !== customTier) t.style.color = 'var(--text-primary)';
        });
        customTier.style.borderColor = 'var(--accent)';
        customInput.focus();
    });
    
    tiersWrap.appendChild(customTier);

    c.appendChild(tiersWrap);
    c.appendChild(spacer('lg'));

    // Trust Elements
    const trustWrap = h('div', { style: 'display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; align-items: center;' });
    const trust1 = h('div', { style: 'display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--success); font-weight: 500;' });
    trust1.innerHTML = '🔒 Secure donation';
    const trust2 = h('div', { style: 'display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-tertiary);' });
    trust2.innerHTML = '❤️ Your support goes directly to development';
    trustWrap.appendChild(trust1);
    trustWrap.appendChild(trust2);
    c.appendChild(trustWrap);

    // Call-to-Action
    c.appendChild(h('button', { className: 'btn btn-primary' }, 'Donate Now'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost' }, 'Learn More'));
    
    return createScreen(c);
  },

  // ---- DIARY SUMMARY ----
  'diary-summary': () => {
    const data = state._viewDiary;
    if (!data) return null;
    const { date, item } = data;
    const tb = topBar('history', 'Diary Entry');
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('sm'));
    
    const dCard = h('div', { className: 'card', style: 'cursor: default;' });
    dCard.appendChild(h('div', { className: 'label' }, date));
    dCard.appendChild(spacer('xs'));
    
    const moodRow = h('div', { style: 'display: flex; align-items: center; gap: 8px; margin-bottom: 12px;' });
    moodRow.appendChild(h('span', { style: 'font-size: 14px; font-weight: 500;' }, 'Mood Rating:'));
    const dots = h('div', { style: 'display: flex; gap: 4px;' });
    for(let i=1; i<=5; i++) {
      const dot = h('div', { style: `width: 8px; height: 8px; border-radius: 50%; background: ${i <= (item.rating || 3) ? 'var(--accent)' : 'var(--border)'};` });
      dots.appendChild(dot);
    }
    moodRow.appendChild(dots);
    dCard.appendChild(moodRow);
    
    const excerpt = item.happy || item.difficult || item.proud || 'No text entry provided.';
    dCard.appendChild(h('p', { className: 'subtitle', style: 'font-style: italic; border-left: 2px solid var(--border); padding-left: 10px;' }, `"${excerpt.substring(0, 80)}${excerpt.length > 80 ? '...' : ''}"`));
    dCard.appendChild(spacer('sm'));
    
    const summaryCard = h('div', { className: 'supportive-msg', style: 'margin: 0; background: var(--bg);' }, 
      'Today felt ' + ((item.rating || 3) >= 3 ? 'productive and positive.' : 'slightly challenging but you navigated it well.') + ' You managed to stay focused.'
    );
    dCard.appendChild(summaryCard);
    
    c.appendChild(dCard);
    c.appendChild(spacer('xl'));
    return createScreen(c, { topBar: tb });
  },

  // ---- DECISION SUMMARY ----
  'decision-summary': () => {
    const item = state._viewDecision;
    if (!item) return null;
    const tb = topBar('history', 'Decision Record');
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('sm'));
    
    c.appendChild(h('h2', {}, item.title || 'Decision'));
    c.appendChild(h('p', { className: 'label', style: 'margin-bottom: 20px;' }, item.date));
    
    const sections = [
      { title: 'Situation', content: item.summary },
      { title: 'Options considered', content: item.options },
      { title: 'Key thoughts', content: item.thoughts },
      { title: 'Emotional reflection', content: item.reflection },
      { title: 'Final outcome', content: item.outcome }
    ];
    
    sections.forEach((sec, idx) => {
      const block = h('div', { className: 'decision-section' });
      block.appendChild(h('div', { className: 'decision-section-title' }, `${idx + 1}. ${sec.title}`));
      const contentDiv = h('div', { className: 'decision-section-content' });
      contentDiv.innerHTML = sec.content;
      block.appendChild(contentDiv);
      c.appendChild(block);
    });
    
    c.appendChild(spacer('xl'));
    return createScreen(c, { topBar: tb });
  },
};
