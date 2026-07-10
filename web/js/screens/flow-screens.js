// ============ FLOW SCREENS ============
const flowScreens = {

  // ======== DIARY FLOW ========

  // Calendar screen
  'diary-calendar': () => {
    const tb = topBar('dashboard');
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('sm'));
    c.appendChild(h('h2', {}, 'Diary'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Track your daily reflections'));
    c.appendChild(spacer('lg'));

    const todayStr = new Date().toISOString().split('T')[0];

    // Calendar header with month nav
    const header = h('div', { className: 'calendar-header' });
    const prevBtn = h('button', {
      className: 'calendar-nav', innerHTML: IC.arrowLeft, onClick: () => {
        state.calendarMonth--;
        if (state.calendarMonth < 0) { state.calendarMonth = 11; state.calendarYear--; }
        rebuildAndNav('diary-calendar');
      }
    });
    const monthLabel = h('h3', {}, MONTHS[state.calendarMonth] + ' ' + state.calendarYear);
    const nextBtn = h('button', {
      className: 'calendar-nav', innerHTML: IC.arrowRight, onClick: () => {
        state.calendarMonth++;
        if (state.calendarMonth > 11) { state.calendarMonth = 0; state.calendarYear++; }
        rebuildAndNav('diary-calendar');
      }
    });
    header.appendChild(prevBtn);
    header.appendChild(monthLabel);
    header.appendChild(nextBtn);
    c.appendChild(header);

    // Weekday labels
    const weekdays = h('div', { className: 'calendar-weekdays' });
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(d => {
      weekdays.appendChild(h('span', {}, d));
    });
    c.appendChild(weekdays);

    // Calendar grid
    const grid = h('div', { className: 'calendar-grid' });
    const year = state.calendarYear;
    const month = state.calendarMonth;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const startOffset = (firstDay === 0 ? 6 : firstDay - 1); // Monday start

    // Empty cells before first day
    for (let i = 0; i < startOffset; i++) {
      grid.appendChild(h('div', { className: 'calendar-day empty' }));
    }

    // Day cells
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
      const cellDate = new Date(year, month, d);
      const isFuture = cellDate > new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const hasEntry = !!state.diaryEntries[dateStr];
      let cls = 'calendar-day';
      if (isToday) cls += ' today';
      if (hasEntry) cls += ' has-entry';
      if (isFuture) cls += ' future';

      const dayBtn = h('button', {
        className: cls, onClick: () => {
          if (isFuture) return;
          state.selectedDate = dateStr;
          rebuildAndNav('diary-entry');
        }
      }, String(d));

      // Mood indicator dot
      if (hasEntry) {
        const rating = state.diaryEntries[dateStr].rating || 0;
        if (rating) {
          const emojis = { 5: '😄', 4: '🙂', 3: '😐', 2: '😔', 1: '😞' };
          const emojiDiv = h('div', { style: 'font-size: 10px; position: absolute; bottom: 2px;' });
          emojiDiv.innerText = emojis[rating];
          dayBtn.appendChild(emojiDiv);
        } else {
          const dot = h('div', { className: 'calendar-mood-dot' });
          dayBtn.appendChild(dot);
        }
      }

      grid.appendChild(dayBtn);
    }
    c.appendChild(grid);
    c.appendChild(spacer());

    // Today button
    if (!state.diaryEntries[todayStr]) {
      c.appendChild(h('button', {
        className: 'btn btn-primary', onClick: () => {
          state.selectedDate = todayStr;
          rebuildAndNav('diary-entry');
        }
      }, 'Write Today\'s Entry'));
    } else {
      c.appendChild(h('button', {
        className: 'btn btn-secondary', onClick: () => {
          state.selectedDate = todayStr;
          rebuildAndNav('diary-entry');
        }
      }, 'View Today\'s Entry'));
    }

    c.appendChild(spacer('lg'));
    s.appendChild(c);
    s.appendChild(navBar('space'));
    return s;
  },

  // New Dedicated Diary Entry Screen
  'diary-entry': () => {
    const s = h('div');
    s.appendChild(statusBar());
    const date = state.selectedDate || new Date().toISOString().split('T')[0];
    const displayDate = new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    s.appendChild(topBar('diary-calendar', displayDate));

    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('lg'));

    // Prompts (Optional)
    const prompts = h('div', { style: 'background: var(--accent-light); padding: 16px; border-radius: var(--radius); margin-bottom: 24px;' });
    prompts.appendChild(h('p', { style: 'font-size: 13px; color: var(--accent); font-weight: 600; margin-bottom: 8px;' }, 'REFLECTIONS'));
    prompts.appendChild(h('p', { style: 'font-size: 14px; color: var(--text-secondary); line-height: 1.4;' }, 'What made you feel good today? What was challenging? What are you proud of?'));
    c.appendChild(prompts);

    // Main Journal Input
    const journalArea = h('div', { className: 'card', style: 'padding: 0; overflow: hidden; border: 1px solid var(--border); display: flex; flex-direction: column;' });
    const ta = h('textarea', {
      className: 'diary-input-clean',
      placeholder: 'Write your thoughts here...',
      style: 'flex: 1; min-height: 300px; border: none; box-shadow: none; padding: 24px; font-size: 16px; line-height: 1.6;'
    });

    const entry = state.diaryEntries[date];
    if (entry) {
      ta.value = entry.journal || entry.quick || '';
    }

    ta.addEventListener('input', (e) => {
      if (!state.diaryEntries[date]) {
        state.diaryEntries[date] = { rating: 0, happy: '', difficult: '', proud: '' };
      }
      state.diaryEntries[date].journal = e.target.value;
    });

    journalArea.appendChild(ta);

    // Mood Selector inside journal area, at bottom
    const moodWrap = h('div', { style: 'padding: 16px 24px; border-top: 1px solid var(--border); background: var(--bg);' });
    moodWrap.appendChild(h('div', { style: 'font-size: 13px; font-weight: 500; color: var(--text-secondary); margin-bottom: 8px;' }, 'How are you feeling today?'));
    const moodSel = h('div', { className: 'mood-selector', style: 'padding: 0; justify-content: space-between;' });
    const moodEmojis = [
      { r: 5, e: '😄' }, { r: 4, e: '🙂' }, { r: 3, e: '😐' }, { r: 2, e: '😔' }, { r: 1, e: '😞' }
    ];
    let currentRating = entry ? entry.rating : 0;
    
    moodEmojis.forEach(m => {
      const opt = h('button', { className: 'mood-option' + (currentRating === m.r ? ' selected' : '') });
      opt.innerText = m.e;
      opt.addEventListener('click', () => {
        currentRating = m.r;
        if (!state.diaryEntries[date]) state.diaryEntries[date] = { rating: 0, happy: '', difficult: '', proud: '' };
        state.diaryEntries[date].rating = m.r;
        moodSel.querySelectorAll('.mood-option').forEach(el => el.classList.remove('selected'));
        opt.classList.add('selected');
      });
      moodSel.appendChild(opt);
    });
    moodWrap.appendChild(moodSel);
    journalArea.appendChild(moodWrap);

    c.appendChild(journalArea);
    c.appendChild(spacer('xl'));

    const saveBtn = h('button', { className: 'btn btn-primary', onClick: () => nav('diary-reflection') }, 'Save Entry');
    c.appendChild(saveBtn);

    return createScreen(c, { topBar: tb });
  },

  // View a saved entry
  // ---- DIARY REFLECTION (After Save) ----
  'diary-reflection': () => {
    const c = h('div', { className: 'screen-content centered padded-bottom' });
    c.appendChild(spacer('xl'));
    
    const date = state.selectedDate || new Date().toISOString().split('T')[0];
    const entry = state.diaryEntries[date];
    const rating = entry ? entry.rating : 0;
    const emojis = { 5: '😄', 4: '🙂', 3: '😐', 2: '😔', 1: '😞', 0: '✍️' };
    
    const summary = h('div', { className: 'reflection-summary' });
    summary.appendChild(h('div', { className: 'reflection-emoji' }, emojis[rating] || '✍️'));
    summary.appendChild(h('h2', {}, 'Entry Saved'));
    summary.appendChild(spacer('sm'));
    
    const excerpts = entry ? (entry.journal || entry.happy || entry.quick || '') : '';
    if (excerpts) {
      summary.appendChild(h('p', { className: 'subtitle', style: 'font-style: italic;' }, `"${excerpts.substring(0, 60)}${excerpts.length > 60 ? '...' : ''}"`));
      summary.appendChild(spacer('sm'));
    }
    
    const messages = [
      "Every step forward is progress.",
      "Thank you for taking time for yourself.",
      "Your feelings are valid.",
      "A moment of reflection goes a long way."
    ];
    summary.appendChild(h('p', { style: 'font-size: 14px; font-weight: 500; color: var(--accent);' }, messages[Math.floor(Math.random() * messages.length)]));
    
    c.appendChild(summary);
    c.appendChild(spacer('xl'));
    
    c.appendChild(zebraMascot());
    c.appendChild(spacer('xl'));
    
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('diary-calendar') }, 'Back to Calendar'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('dashboard') }, 'Go Home'));
    
    return createScreen(c, { topBar: tb });
  },

  // ======== PANIC SUPPORT FLOW ========
  'panic-a': () => {
    const tb = topBar('dashboard');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(h('button', { className: 'btn-panic', onClick: () => nav('panic-b') }, 'Press when overwhelmed'));
    return createScreen(c, { topBar: tb });
  },

  'panic-b': () => {
    const tb = topBar('dashboard');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    const bc = h('div', { className: 'breathing-container' });
    const circle = h('div', { className: 'breathing-circle' }, 'Breathe');
    bc.appendChild(circle);
    const label = h('div', { className: 'breathing-label' }, 'Inhale slowly... hold... exhale...');
    bc.appendChild(label);
    c.appendChild(bc);
    c.appendChild(spacer('xl'));
    c.appendChild(h('p', { className: 'subtitle', style: 'text-align:center' }, 'Follow the circle. Breathe in as it grows, out as it shrinks.'));
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('panic-c') }, 'Continue when ready'));
    c.appendChild(spacer('xl'));
    return createScreen(c, { topBar: tb });
  },

  // Grounding screens generated from data
  ...(() => {
    const groundingSteps = [
      { id: 'panic-c', num: '5', text: 'things you can see', next: 'panic-d' },
      { id: 'panic-d', num: '4', text: 'things you can feel', next: 'panic-e' },
      { id: 'panic-e', num: '3', text: 'things you can hear', next: 'panic-f' },
      { id: 'panic-f', num: '2', text: 'things you can smell', next: 'panic-g' },
      { id: 'panic-g', num: '1', text: 'thing you can taste', next: 'panic-h' },
    ];
    const screens = {};
    groundingSteps.forEach((step, i) => {
      screens[step.id] = () => {
        const tb = topBar(i === 0 ? 'panic-b' : groundingSteps[i - 1].id);
    const c = h('div', { className: 'screen-content centered' });
        c.appendChild(progressDots(5, i));
        c.appendChild(spacer('xl'));
        c.appendChild(h('div', { className: 'grounding-number' }, step.num));
        c.appendChild(h('h2', { className: 'grounding-text' }, step.text));
        c.appendChild(spacer());
        c.appendChild(h('p', { className: 'grounding-hint' }, 'Think of them in your mind. Take your time.'));
        c.appendChild(spacer('xl'));
        c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav(step.next) }, 'Continue when ready'));
        c.appendChild(spacer('xl'));
        return createScreen(c, { topBar: tb });
      };
    });
    return screens;
  })(),

  'panic-h': () => {
    const tb = topBar('panic-g');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(zebraMascot());
    c.appendChild(spacer());
    c.appendChild(h('h2', {}, 'You are here. You are safe.'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('p', { className: 'subtitle' }, 'You just took a real step in caring for yourself. This moment of calm belongs to you.'));
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('dashboard', false) }, 'Return Home'));
    c.appendChild(spacer('xl'));
    return createScreen(c, { topBar: tb });
  },

  // ======== DECISION GUIDE FLOW ========
  'decision-1': () => {
    const tb = topBar('dashboard');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 0));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What decision are you facing?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Describe what is on your mind'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Write here...', rows: '4' });
    ta.value = state.decision.question;
    ta.addEventListener('input', e => state.decision.question = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-2'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-2': () => {
    const tb = topBar('decision-1');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'You are thinking about: ' + (state.decision.question || '...')));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-3') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-3': () => {
    const tb = topBar('decision-2');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 1));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What are your options?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'List the choices you are considering'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Option A, Option B...', rows: '4' });
    ta.value = state.decision.options;
    ta.addEventListener('input', e => state.decision.options = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-4'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-4': () => {
    const tb = topBar('decision-3');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'You are considering multiple options'));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-5') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-5': () => {
    const tb = topBar('decision-4');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 2));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What matters most to you?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Select what resonates'));
    c.appendChild(spacer());
    const grid = h('div', { className: 'option-grid' });
    ['Growth', 'Stability', 'Passion', 'Money', 'Freedom', 'Security'].forEach(val => {
      const chip = h('button', {
        className: 'option-chip' + (state.decision.values.includes(val) ? ' selected' : ''),
        onClick: () => {
          const idx = state.decision.values.indexOf(val);
          if (idx >= 0) state.decision.values.splice(idx, 1);
          else state.decision.values.push(val);
          chip.classList.toggle('selected');
        }
      }, val);
      grid.appendChild(chip);
    });
    c.appendChild(grid);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-6'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-6': () => {
    const tb = topBar('decision-5');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    const vals = state.decision.values.length > 0 ? state.decision.values.join(', ') : '...';
    card.appendChild(h('div', { className: 'reflection-value' }, 'You value: ' + vals));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-7') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-7': () => {
    const tb = topBar('decision-6');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 3));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'How do you feel about each option?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Rate from 1 (uncertain) to 5 (confident)'));
    c.appendChild(spacer());
    const optText = state.decision.options || 'Option A, Option B';
    optText.split(',').map(o => o.trim()).filter(Boolean).forEach(opt => {
      const row = h('div', { style: 'margin-bottom: 16px; width: 100%;' });
      row.appendChild(h('div', { style: 'font-size:14px;font-weight:500;margin-bottom:8px;' }, opt));
      const dots = h('div', { className: 'rating-dots' });
      for (let i = 1; i <= 5; i++) {
        const dot = h('button', {
          className: 'rating-dot' + (state.decision.feelings[opt] === i ? ' selected' : ''),
          onClick: () => {
            state.decision.feelings[opt] = i;
            dots.querySelectorAll('.rating-dot').forEach((d, idx) => d.classList.toggle('selected', idx === i - 1));
          }
        }, String(i));
        dots.appendChild(dot);
      }
      row.appendChild(dots);
      c.appendChild(row);
    });
    c.appendChild(spacer());
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-8'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-8': () => {
    const tb = topBar('decision-7');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    const entries = Object.entries(state.decision.feelings);
    let best = entries.length > 0 ? entries.sort((a, b) => b[1] - a[1])[0][0] : '...';
    card.appendChild(h('div', { className: 'reflection-value' }, 'You feel more positive about: ' + best));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-9') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-9': () => {
    const tb = topBar('decision-8');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 4));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What worries you the most?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Name your biggest concern'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Write here...', rows: '4' });
    ta.value = state.decision.worry;
    ta.addEventListener('input', e => state.decision.worry = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-10'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-10': () => {
    const tb = topBar('decision-9');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'Your main concern is: ' + (state.decision.worry || '...')));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-11') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-11': () => {
    const tb = topBar('decision-10');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 5));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'List pros and cons'));
    c.appendChild(h('p', { className: 'subtitle' }, 'For your main options'));
    c.appendChild(spacer());
    const prosG = h('div', { className: 'input-group' });
    prosG.appendChild(h('label', {}, 'Pros'));
    const prosI = h('textarea', { className: 'input-field', placeholder: 'What speaks for it...', rows: '3' });
    prosI.value = state.decision.pros;
    prosI.addEventListener('input', e => state.decision.pros = e.target.value);
    prosG.appendChild(prosI);
    c.appendChild(prosG);
    const consG = h('div', { className: 'input-group' });
    consG.appendChild(h('label', {}, 'Cons'));
    const consI = h('textarea', { className: 'input-field', placeholder: 'What speaks against it...', rows: '3' });
    consI.value = state.decision.cons;
    consI.addEventListener('input', e => state.decision.cons = e.target.value);
    consG.appendChild(consI);
    c.appendChild(consG);
    c.appendChild(spacer());
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-12'); } }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-12': () => {
    const tb = topBar('decision-11');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    const list = h('ul', { className: 'summary-list' });
    const items = [
      ['Values', state.decision.values.join(', ') || 'Not selected'],
      ['Feelings', Object.entries(state.decision.feelings).map(([k, v]) => k + ': ' + v + '/5').join(', ') || 'Not rated'],
      ['Concerns', state.decision.worry || 'Not stated'],
    ];
    items.forEach(([label, val]) => {
      const li = h('li');
      li.appendChild(h('span', { className: 'summary-bullet' }));
      li.appendChild(h('div', {}, h('strong', {}, label + ': '), val));
      list.appendChild(li);
    });
    card.appendChild(list);
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-13') }, 'Continue'));
    return createScreen(c, { topBar: tb });
  },

  'decision-13': () => {
    const tb = topBar('decision-12');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(7, 6));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'If no one judged you, what would you choose?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Be honest with yourself'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Your honest answer...', rows: '3' });
    ta.value = state.decision.freeChoice;
    ta.addEventListener('input', e => state.decision.freeChoice = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer());
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('decision-14'); } }, 'Continue'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('button', { className: 'btn btn-ghost', onClick: () => { rebuildAndNav('decision-14'); } }, 'Skip'));
    return createScreen(c, { topBar: tb });
  },

  'decision-14': () => {
    const tb = topBar('decision-13');
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('lg'));
    c.appendChild(zebraMascot());
    c.appendChild(spacer('sm'));
    c.appendChild(h('h2', { style: 'text-align:center' }, 'You\'ve taken time to understand yourself'));
    c.appendChild(spacer('sm'));
    c.appendChild(h('p', { className: 'subtitle', style: 'text-align:center' }, 'There is no perfect choice, only what aligns with you.'));
    c.appendChild(spacer());
    // Summary
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'label' }, 'Your Journey'));
    card.appendChild(spacer('sm'));
    const list = h('ul', { className: 'summary-list' });
    [
      ['Decision', state.decision.question || '...'],
      ['Options', state.decision.options || '...'],
      ['Values', state.decision.values.join(', ') || '...'],
      ['Concern', state.decision.worry || '...'],
      ['Heart says', state.decision.freeChoice || '...'],
    ].forEach(([label, val]) => {
      const li = h('li');
      li.appendChild(h('span', { className: 'summary-bullet' }));
      li.appendChild(h('div', {}, h('strong', {}, label + ': '), val));
      list.appendChild(li);
    });
    card.appendChild(list);
    c.appendChild(card);
    c.appendChild(spacer());
    c.appendChild(h('button', {
      className: 'btn btn-primary', onClick: () => {
        state.decisionHistory.push({
          title: state.decision.question || 'My Decision',
          summary: 'Considered options based on: ' + (state.decision.values.join(', ') || 'personal thoughts'),
          date: new Date().toLocaleDateString()
        });
        state.decision = { question: '', options: '', values: [], feelings: {}, worry: '', pros: '', cons: '', freeChoice: '' };
        nav('history', false);
      }
    }, 'Finish'));
    c.appendChild(spacer('lg'));
    return createScreen(c, { topBar: tb });
  },
};
