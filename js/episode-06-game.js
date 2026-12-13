// "Build the Feed": Episode 06 game.
// An original launch-calendar builder, built from real DOM, not canvas.
// Not any real brand. A class simulation, for this project.
// Mounts into #feed-build on the page.
(() => {
  const mount = document.getElementById('feed-build');
  if (!mount) return;
  const $ = s => mount.querySelector(s);

  const coverScreen = $('#feed-cover-screen');
  const endScreen = $('#feed-end-screen');
  const playBtn = $('#feed-play-btn');
  const againBtn = $('#feed-again-btn');
  const decision = $('#feed-decision');
  const decisionStep = $('#feed-decision-step');
  const decisionQ = $('#feed-decision-q');
  const decisionOptions = $('#feed-decision-options');
  const calBody = $('#feed-calendar-body');
  const endTitle = $('#feed-end-title');
  const aiPanel = $('#feed-ai-panel');

  // Three funnel stages. Each "strong" pick is worth one point toward full-funnel.
  const STEPS = [
    {
      label: 'Upper funnel', avatar: 'UP', name: 'Upper funnel', sub: 'Awareness · Discovery',
      question: 'What goes in the upper funnel?',
      options: [
        { tag: 'Mismatched', strong: false, text: 'A static product shot with brand copy.' },
        { tag: 'Matched', strong: true, text: 'A 15-second UGC-style reaction video.' }
      ]
    },
    {
      label: 'Middle funnel', avatar: 'MID', name: 'Middle funnel', sub: 'Consideration · Trust',
      question: 'What goes in the middle funnel?',
      options: [
        { tag: 'Mismatched', strong: false, text: 'A press release, reposted as-is.' },
        { tag: 'Matched', strong: true, text: 'A creator demo, showing the new flavour in a real snack moment.' }
      ]
    },
    {
      label: 'Lower funnel', avatar: 'LOW', name: 'Lower funnel', sub: 'Conversion · Sales',
      question: 'What goes in the lower funnel?',
      options: [
        { tag: 'Mismatched', strong: false, text: 'A generic "Buy now" ad, no context.' },
        { tag: 'Matched', strong: true, text: 'A shoppable video linking straight to the product.' }
      ]
    }
  ];

  let stepIndex = 0;
  let score = 0;

  function stageCard(step, i) {
    const d = document.createElement('div');
    d.className = 'stage-card is-open';
    d.id = `feed-stage-${i}`;
    d.innerHTML = `
      <div class="stage-head">
        <div class="stage-avatar">${step.avatar}</div>
        <div class="stage-id"><span class="stage-name">${step.name}</span><span class="stage-sub">${step.sub}</span></div>
      </div>
      <p class="stage-placeholder" id="feed-stage-${i}-pick">Waiting on a content pick…</p>
    `;
    return d;
  }

  function renderCalendar() {
    calBody.innerHTML = '';
    STEPS.forEach((step, i) => calBody.appendChild(stageCard(step, i)));
  }

  function resolveStage(i, opt) {
    const card = $(`#feed-stage-${i}`);
    if (!card) return;
    card.classList.remove('is-open');
    const sub = card.querySelector('.stage-sub');
    if (sub) sub.textContent = `${STEPS[i].sub} · Scheduled`;
    const pickEl = $(`#feed-stage-${i}-pick`);
    const outcome = opt.strong
      ? 'Carried the audience to the next stage.'
      : 'Stalled: didn’t move anyone forward.';
    if (pickEl) {
      pickEl.outerHTML = `
        <div class="stage-pick" id="feed-stage-${i}-pick"><strong>${opt.tag}:</strong> ${opt.text}</div>
        <p class="stage-outcome">${outcome}</p>
        <div class="stage-tags"><span class="stage-tag">${opt.strong ? 'On funnel' : 'Off funnel'}</span></div>
      `;
    }
  }

  function showDecision() {
    const step = STEPS[stepIndex];
    decisionStep.textContent = `${stepIndex + 1} / ${STEPS.length} · ${step.label}`;
    decisionQ.textContent = step.question;
    decisionOptions.innerHTML = '';
    step.options.forEach(opt => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'decision-option';
      b.innerHTML = `<span class="decision-option-label">${opt.tag}</span><span class="decision-option-text">${opt.text}</span>`;
      b.addEventListener('click', () => choose(step, opt));
      decisionOptions.appendChild(b);
    });
    decision.hidden = false;
  }

  function choose(step, opt) {
    resolveStage(stepIndex, opt);
    if (opt.strong) score++;
    stepIndex++;
    if (stepIndex < STEPS.length) {
      showDecision();
    } else {
      decision.hidden = true;
      setTimeout(showEnd, 700);
    }
  }

  function showEnd() {
    const full = score >= 2;
    endTitle.innerHTML = full ? 'Full-funnel.' : 'Dropped off.';
    const dots = [0, 1, 2].map(i => `<span class="score-dot${i < score ? ' is-on' : ''}"></span>`).join('');

    if (full) {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Calendar review</span>
        <p class="ai-panel-text">Each stage earned its spot: entertaining at the top, demonstrated and trusted in the middle, easy to buy at the bottom. The scroll stayed connected.</p>
        <p class="ai-panel-source">Source: a fictional launch calendar, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 on funnel</span></div>
      `;
    } else {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Calendar review</span>
        <p class="ai-panel-text">More than one stage read like an ad, not content someone would choose to watch. The funnel broke before it reached a sale.</p>
        <p class="ai-panel-source">Source: a fictional launch calendar, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 on funnel</span></div>
      `;
    }
    endScreen.hidden = false;
  }

  function resetGame() {
    stepIndex = 0; score = 0;
    endScreen.hidden = true;
    renderCalendar();
    showDecision();
  }

  playBtn.addEventListener('click', () => {
    coverScreen.hidden = true;
    resetGame();
  });
  againBtn.addEventListener('click', () => {
    endScreen.hidden = true;
    resetGame();
  });
})();
