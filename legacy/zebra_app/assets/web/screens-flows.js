// ============ FLOW SCREENS ============
const flowScreens = {

  // ======== DIARY FLOW ========

  // Calendar screen
  'diary-calendar': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('dashboard'));
    const c = h('div', { className: 'screen-content padded-bottom' });
    c.appendChild(spacer('sm'));
    c.appendChild(h('h2', {}, 'Diary'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Track your daily reflections'));
    c.appendChild(spacer());

    // Calendar header with month nav
    const header = h('div', { className: 'calendar-header' });
    const prevBtn = h('button', { className: 'calendar-nav', innerHTML: IC.arrowLeft, onClick: () => {
      state.calendarMonth--;
      if (state.calendarMonth < 0) { state.calendarMonth = 11; state.calendarYear--; }
      rebuildAndNav('diary-calendar');
    }});
    const monthLabel = h('h3', {}, MONTHS[state.calendarMonth] + ' ' + state.calendarYear);
    const nextBtn = h('button', { className: 'calendar-nav', innerHTML: IC.arrowRight, onClick: () => {
      state.calendarMonth++;
      if (state.calendarMonth > 11) { state.calendarMonth = 0; state.calendarYear++; }
      rebuildAndNav('diary-calendar');
    }});
    header.appendChild(prevBtn);
    header.appendChild(monthLabel);
    header.appendChild(nextBtn);
    c.appendChild(header);

    // Weekday labels
    const weekdays = h('div', { className: 'calendar-weekdays' });
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d => {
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
      const hasEntry = !!state.diaryEntries[dateStr];
      let cls = 'calendar-day';
      if (isToday) cls += ' today';
      if (hasEntry) cls += ' has-entry';

      const dayBtn = h('button', { className: cls, onClick: () => {
        state.selectedDate = dateStr;
        if (hasEntry) {
          rebuildAndNav('diary-day-view');
        } else {
          // Start new entry for this date
          state.diary = { rating: 0, happy: '', difficult: '', proud: '' };
          rebuildAndNav('diary-a');
        }
      }}, String(d));
      grid.appendChild(dayBtn);
    }
    c.appendChild(grid);
    c.appendChild(spacer());

    // Today button
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    if (!state.diaryEntries[todayStr]) {
      c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => {
        state.selectedDate = todayStr;
        state.diary = { rating: 0, happy: '', difficult: '', proud: '' };
        rebuildAndNav('diary-a');
      }}, 'Write Today\'s Entry'));
    } else {
      c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => {
        state.selectedDate = todayStr;
        rebuildAndNav('diary-day-view');
      }}, 'View Today\'s Entry'));
    }

    c.appendChild(spacer('lg'));
    s.appendChild(c);
    s.appendChild(navBar('space'));
    return s;
  },

  // View a saved entry
  'diary-day-view': () => {
    const dateStr = state.selectedDate;
    const entry = state.diaryEntries[dateStr];
    if (!entry) return null;

    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-calendar'));
    const c = h('div', { className: 'screen-content' });
    c.appendChild(spacer());

    // Format date nicely
    const d = new Date(dateStr + 'T00:00:00');
    const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const formatted = dayNames[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate();
    c.appendChild(h('h2', {}, formatted));
    c.appendChild(spacer());

    // Rating
    const ratingCard = h('div', { className: 'day-entry-card' });
    ratingCard.appendChild(h('h4', {}, 'Day Rating'));
    const starDisplay = h('div', { className: 'star-display' });
    for (let i = 1; i <= 5; i++) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.innerHTML = '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
      if (i <= entry.rating) svg.classList.add('filled');
      starDisplay.appendChild(svg);
    }
    ratingCard.appendChild(starDisplay);
    c.appendChild(ratingCard);

    // Text entries
    [
      ['What made you happy', entry.happy],
      ['What was difficult', entry.difficult],
      ['What made you proud', entry.proud],
    ].forEach(([title, text]) => {
      const card = h('div', { className: 'day-entry-card' });
      card.appendChild(h('h4', {}, title));
      card.appendChild(h('p', {}, text || 'Not answered'));
      c.appendChild(card);
    });

    c.appendChild(spacer());
    c.appendChild(h('div', { className: 'supportive-msg' }, 'Every entry is a step toward understanding yourself better.'));
    c.appendChild(spacer('lg'));
    s.appendChild(c);
    return s;
  },

  'diary-a': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-calendar'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(5, 0));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'How was your day?'));
    c.appendChild(h('p', { className: 'subtitle' }, 'Rate on a scale of 1 to 5'));
    c.appendChild(spacer());
    // Stars
    const stars = h('div', { className: 'star-rating' });
    for (let i = 1; i <= 5; i++) {
      const star = h('div', {
        className: 'star' + (i <= state.diary.rating ? ' filled' : ''),
        innerHTML: IC.star,
        onClick: () => {
          state.diary.rating = i;
          stars.querySelectorAll('.star').forEach((st, idx) => {
            st.classList.toggle('filled', idx < i);
          });
        }
      });
      star.style.width = '44px';
      star.style.height = '44px';
      star.style.cursor = 'pointer';
      stars.appendChild(star);
    }
    c.appendChild(stars);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('diary-b') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'diary-b': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-a'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(5, 1));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What made you feel happy today?'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Write your thoughts...', rows: '4' });
    ta.value = state.diary.happy;
    ta.addEventListener('input', e => state.diary.happy = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('diary-c') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'diary-c': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-b'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(5, 2));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What did you find difficult today?'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Write your thoughts...', rows: '4' });
    ta.value = state.diary.difficult;
    ta.addEventListener('input', e => state.diary.difficult = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => nav('diary-d') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'diary-d': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-c'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(5, 3));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'What made you feel proud?'));
    c.appendChild(spacer());
    const ta = h('textarea', { className: 'input-field', placeholder: 'Write your thoughts...', rows: '4' });
    ta.value = state.diary.proud;
    ta.addEventListener('input', e => state.diary.proud = e.target.value);
    c.appendChild(ta);
    c.appendChild(spacer('lg'));
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => { rebuildAndNav('diary-e'); } }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'diary-e': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('diary-d'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(progressDots(5, 4));
    c.appendChild(spacer('lg'));
    c.appendChild(h('h2', {}, 'Your Entry'));
    c.appendChild(spacer());
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'label' }, 'Summary'));
    card.appendChild(spacer('sm'));
    const list = h('ul', { className: 'summary-list' });
    const starText = state.diary.rating > 0 ? state.diary.rating + ' out of 5' : 'Not rated';
    [
      ['Day rating', starText],
      ['Happy', state.diary.happy || 'Not answered'],
      ['Difficult', state.diary.difficult || 'Not answered'],
      ['Proud', state.diary.proud || 'Not answered'],
    ].forEach(([label, val]) => {
      const li = h('li');
      li.appendChild(h('span', { className: 'summary-bullet' }));
      li.appendChild(h('div', {}, h('strong', {}, label + ': '), val));
      list.appendChild(li);
    });
    card.appendChild(list);
    c.appendChild(card);
    c.appendChild(h('div', { className: 'supportive-msg' }, 'Taking time to reflect shows real strength. Every small step counts toward understanding yourself better.'));
    c.appendChild(spacer());
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => {
      // Save entry
      if (state.selectedDate) {
        state.diaryEntries[state.selectedDate] = { ...state.diary };
      }
      state.diary = { rating: 0, happy: '', difficult: '', proud: '' };
      rebuildAndNav('diary-calendar');
    }}, 'Save Entry'));
    s.appendChild(c);
    return s;
  },

  // ======== PANIC SUPPORT FLOW ========
  'panic-a': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('dashboard'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(h('button', { className: 'btn-panic', onClick: () => nav('panic-b') }, 'Press when overwhelmed'));
    s.appendChild(c);
    return s;
  },

  'panic-b': () => {
    const s = h('div');
    s.appendChild(statusBar());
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
    s.appendChild(c);
    return s;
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
        const s = h('div');
        s.appendChild(statusBar());
        s.appendChild(topBar(i === 0 ? 'panic-b' : groundingSteps[i - 1].id));
        const c = h('div', { className: 'screen-content centered' });
        c.appendChild(progressDots(5, i));
        c.appendChild(spacer('xl'));
        c.appendChild(h('div', { className: 'grounding-number' }, step.num));
        c.appendChild(h('h2', {}, step.text));
        c.appendChild(spacer());
        c.appendChild(h('p', { className: 'subtitle' }, 'Think of them in your mind. Take your time.'));
        c.appendChild(spacer('xl'));
        c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav(step.next) }, 'Continue when ready'));
        c.appendChild(spacer('xl'));
        s.appendChild(c);
        return s;
      };
    });
    return screens;
  })(),

  'panic-h': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('panic-g'));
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
    s.appendChild(c);
    return s;
  },

  // ======== DECISION GUIDE FLOW ========
  'decision-1': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('personal-space'));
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
    s.appendChild(c);
    return s;
  },

  'decision-2': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-1'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'You are thinking about: ' + (state.decision.question || '...')));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-3') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'decision-3': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-2'));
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
    s.appendChild(c);
    return s;
  },

  'decision-4': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-3'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'You are considering multiple options'));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-5') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'decision-5': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-4'));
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
    s.appendChild(c);
    return s;
  },

  'decision-6': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-5'));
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
    s.appendChild(c);
    return s;
  },

  'decision-7': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-6'));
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
    s.appendChild(c);
    return s;
  },

  'decision-8': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-7'));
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
    s.appendChild(c);
    return s;
  },

  'decision-9': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-8'));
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
    s.appendChild(c);
    return s;
  },

  'decision-10': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-9'));
    const c = h('div', { className: 'screen-content centered' });
    c.appendChild(spacer('xl'));
    c.appendChild(h('div', { className: 'label' }, 'Your thoughts so far'));
    c.appendChild(spacer('sm'));
    const card = h('div', { className: 'reflection-card' });
    card.appendChild(h('div', { className: 'reflection-value' }, 'Your main concern is: ' + (state.decision.worry || '...')));
    c.appendChild(card);
    c.appendChild(spacer('xl'));
    c.appendChild(h('button', { className: 'btn btn-secondary', onClick: () => nav('decision-11') }, 'Continue'));
    s.appendChild(c);
    return s;
  },

  'decision-11': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-10'));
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
    s.appendChild(c);
    return s;
  },

  'decision-12': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-11'));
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
    s.appendChild(c);
    return s;
  },

  'decision-13': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-12'));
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
    s.appendChild(c);
    return s;
  },

  'decision-14': () => {
    const s = h('div');
    s.appendChild(statusBar());
    s.appendChild(topBar('decision-13'));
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
    c.appendChild(h('button', { className: 'btn btn-primary', onClick: () => {
      state.decision = { question: '', options: '', values: [], feelings: {}, worry: '', pros: '', cons: '', freeChoice: '' };
      nav('dashboard', false);
    }}, 'Finish'));
    c.appendChild(spacer('lg'));
    s.appendChild(c);
    return s;
  },
};
