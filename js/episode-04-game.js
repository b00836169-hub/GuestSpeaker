// "The Convergence Test": Episode 04 game.
// An original pitch-deck studio, built from real DOM, not canvas.
// Not any real client or product. A class simulation, for this project.
// Mounts into #six-pitch on the page.
(() => {
  const mount = document.getElementById('six-pitch');
  if (!mount) return;
  const $ = s => mount.querySelector(s);

  const coverScreen = $('#six-cover-screen');
  const endScreen = $('#six-end-screen');
  const playBtn = $('#six-play-btn');
  const againBtn = $('#six-again-btn');
  const decision = $('#six-decision');
  const decisionStep = $('#six-decision-step');
  const decisionQ = $('#six-decision-q');
  const decisionOptions = $('#six-decision-options');
  const pitchBody = $('#six-pitch-body');
  const endTitle = $('#six-end-title');
  const aiPanel = $('#six-ai-panel');

  // Three choices. Each "strong" pick is worth one point toward reading distinct.
  const STEPS = [
    {
      label: 'Concept',
      q: 'Which concept goes in the deck?',
      key: 'concept',
      options: [
        { tag: 'Default', strong: false, text: 'A talking mascot explains the toy’s features.' },
        { tag: 'Distinct', strong: true, text: 'The toy stays a mystery. Kids assemble clues before they ever see it.' }
      ]
    },
    {
      label: 'Execution',
      q: 'How do you show it?',
      key: 'execution',
      options: [
        {
          tag: 'Default', strong: false,
          text: 'Three bullet points and a stock photo of a smiling child.',
          html: '<p>Kids love surprises. Our toy is fun, engaging and educational. Parents will trust the brand.</p>'
        },
        {
          tag: 'Distinct', strong: true,
          text: 'A 15-second prototype demo, filmed on a phone, showing the mystery unfold.',
          html: '<p><strong>Prototype demo, shot on a phone:</strong></p><ul><li>Box opens, no label, no explanation</li><li>Clue one at 00:04, clue two at 00:09</li><li>Reveal at 00:14, kid’s reaction, unscripted</li></ul>'
        }
      ]
    },
    {
      label: 'Close',
      q: 'How do you ask for the decision?',
      key: 'close',
      options: [
        { tag: 'Default', strong: false, text: 'We believe this will perform well in the market.' },
        { tag: 'Distinct', strong: true, text: 'Pilot with 200 families in Q1. Measure replay rate. Decide on a national launch from that.' }
      ]
    }
  ];

  let stepIndex = 0;
  let score = 0;
  let picks = {};

  function fillerCard() {
    const d = document.createElement('div');
    d.className = 'filler-card';
    d.innerHTML = '<div class="filler-avatar"></div><div class="filler-lines"><div class="filler-line w60"></div><div class="filler-line w40"></div></div>';
    return d;
  }

  function draftCard() {
    const d = document.createElement('div');
    d.className = 'slide-card is-draft';
    d.id = 'six-draft-slide';
    d.innerHTML = `
      <div class="slide-head">
        <div class="slide-avatar">TB</div>
        <div class="slide-id"><span class="slide-name">Toy Brand</span><span class="slide-sub">Pitch deck · Drafting…</span></div>
      </div>
      <p class="slide-placeholder" id="six-draft-text">Building the deck, one slide at a time…</p>
    `;
    return d;
  }

  function renderDeck() {
    pitchBody.innerHTML = '';
    pitchBody.appendChild(fillerCard());
    pitchBody.appendChild(draftCard());
    pitchBody.appendChild(fillerCard());
  }

  function updateDraftPreview() {
    const el = $('#six-draft-text');
    if (!el) return;
    const bits = [];
    if (picks.concept) bits.push(`<strong>${picks.concept.text}</strong>`);
    if (picks.execution) bits.push(picks.execution.html);
    if (picks.close) bits.push(`<span class="slide-evidence">${picks.close.text}</span>`);
    el.outerHTML = bits.length
      ? `<div class="slide-text" id="six-draft-text">${bits.join('')}</div>`
      : '<p class="slide-placeholder" id="six-draft-text">Building the deck, one slide at a time…</p>';
  }

  function showDecision() {
    const step = STEPS[stepIndex];
    decisionStep.textContent = `${stepIndex + 1} / ${STEPS.length} · ${step.label}`;
    decisionQ.textContent = step.q;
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
    picks[step.key] = opt;
    if (opt.strong) score++;
    updateDraftPreview();
    stepIndex++;
    if (stepIndex < STEPS.length) {
      showDecision();
    } else {
      decision.hidden = true;
      finishPitch();
    }
  }

  function finishPitch() {
    const draft = $('#six-draft-slide');
    if (draft) {
      draft.classList.remove('is-draft');
      draft.id = '';
      const sub = draft.querySelector('.slide-sub');
      if (sub) sub.textContent = 'Pitch deck · Final';
      draft.innerHTML = `
        <div class="slide-head">
          <div class="slide-avatar">TB</div>
          <div class="slide-id"><span class="slide-name">Toy Brand</span><span class="slide-sub">Pitch deck · Final</span></div>
        </div>
        <div class="slide-headline">${picks.concept.text}</div>
        <div class="slide-text">${picks.execution.html}<p class="slide-evidence">${picks.close.text}</p></div>
        <p class="slide-meta"><span class="countup" data-to="74">0</span>% of a test panel asked where to buy it</p>
        <div class="slide-actions"><span class="slide-action">Like</span><span class="slide-action">Note</span><span class="slide-action">Share</span><span class="slide-action">Save</span></div>
      `;
    }
    const metaEl = draft ? draft.querySelector('.slide-meta .countup') : null;
    if (metaEl && window.ep04CountUp) window.ep04CountUp(metaEl);
    setTimeout(showEnd, 900);
  }

  function showEnd() {
    const distinct = score >= 2;
    endTitle.innerHTML = distinct ? 'Distinct.' : 'Indistinct.';
    const dots = [0, 1, 2].map(i => `<span class="score-dot${i < score ? ' is-on' : ''}"></span>`).join('');

    if (distinct) {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Client reaction</span>
        <p class="ai-panel-text">"This one stands out from the other three decks on the table. The demo made the difference, not the slides."</p>
        <p class="ai-panel-source">Source: a fictional client, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 distinct choices</span></div>
      `;
    } else {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Client reaction</span>
        <p class="ai-panel-text">"This reads like the other decks we've already seen this week. Nothing here we couldn't have written ourselves with the same prompt."</p>
        <p class="ai-panel-source">Source: a fictional client, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 distinct choices</span></div>
      `;
    }
    endScreen.hidden = false;
  }

  function resetGame() {
    stepIndex = 0; score = 0; picks = {};
    endScreen.hidden = true;
    renderDeck();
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
