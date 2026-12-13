// "Discovery Map": Episode 05 game.
// An original routing desk, built from real DOM, not canvas.
// Not any real product. A class simulation, for this project.
// Mounts into #map-route on the page.
(() => {
  const mount = document.getElementById('map-route');
  if (!mount) return;
  const $ = s => mount.querySelector(s);

  const coverScreen = $('#map-cover-screen');
  const endScreen = $('#map-end-screen');
  const playBtn = $('#map-play-btn');
  const againBtn = $('#map-again-btn');
  const decision = $('#map-decision');
  const decisionStep = $('#map-decision-step');
  const decisionQ = $('#map-decision-q');
  const decisionOptions = $('#map-decision-options');
  const mapBody = $('#map-feed-body');
  const endTitle = $('#map-end-title');
  const aiPanel = $('#map-ai-panel');

  // Three shopper questions. Each "strong" pick is worth one point toward being found.
  const STEPS = [
    {
      label: 'Inspiration', avatar: 'S1', name: 'Shopper 1', q: 'What’s a fun dinner idea tonight?',
      question: 'Routing one question: "What’s a fun dinner idea tonight?"',
      options: [
        { tag: 'Mismatched', strong: false, text: 'A banner ad on a news site.' },
        { tag: 'Matched', strong: true, text: 'A 20-second recipe demo on TikTok.' }
      ]
    },
    {
      label: 'Comparison', avatar: 'S2', name: 'Shopper 2', q: 'Which phone has the better battery life?',
      question: 'Routing one question: "Which phone has the better battery life?"',
      options: [
        { tag: 'Mismatched', strong: false, text: 'A 15-second video with no real numbers.' },
        { tag: 'Matched', strong: true, text: 'A detailed comparison thread on Reddit.' }
      ]
    },
    {
      label: 'Transaction', avatar: 'S3', name: 'Shopper 3', q: 'Book me a ride to the airport, now.',
      question: 'Routing one question: "Book me a ride to the airport, now."',
      options: [
        { tag: 'Mismatched', strong: false, text: 'An AI chat assistant that can’t complete bookings yet.' },
        { tag: 'Matched', strong: true, text: 'The ride app’s own booking flow.' }
      ]
    }
  ];

  let stepIndex = 0;
  let score = 0;

  function ticketCard(step, i) {
    const d = document.createElement('div');
    d.className = 'ticket-card is-open';
    d.id = `map-ticket-${i}`;
    d.innerHTML = `
      <div class="ticket-head">
        <div class="ticket-avatar">${step.avatar}</div>
        <div class="ticket-id"><span class="ticket-name">${step.name}</span><span class="ticket-sub">${step.label} · Routing…</span></div>
      </div>
      <p class="ticket-q">${step.q}</p>
      <p class="ticket-placeholder" id="map-ticket-${i}-route">Waiting on a routing decision…</p>
    `;
    return d;
  }

  function renderDesk() {
    mapBody.innerHTML = '';
    STEPS.forEach((step, i) => mapBody.appendChild(ticketCard(step, i)));
  }

  function resolveTicket(i, opt) {
    const card = $(`#map-ticket-${i}`);
    if (!card) return;
    card.classList.remove('is-open');
    const sub = card.querySelector('.ticket-sub');
    if (sub) sub.textContent = `${STEPS[i].label} · Routed`;
    const routeEl = $(`#map-ticket-${i}-route`);
    const outcome = opt.strong
      ? `Found what they needed.`
      : `Scrolled past, didn’t stop.`;
    if (routeEl) {
      routeEl.outerHTML = `
        <div class="ticket-route" id="map-ticket-${i}-route"><strong>${opt.tag}:</strong> ${opt.text}</div>
        <p class="ticket-outcome">${outcome}</p>
        <div class="ticket-tags"><span class="ticket-tag">${opt.strong ? 'Qualified' : 'Bounced'}</span></div>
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
    resolveTicket(stepIndex, opt);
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
    const found = score >= 2;
    endTitle.innerHTML = found ? 'Found.' : 'Lost in the feed.';
    const dots = [0, 1, 2].map(i => `<span class="score-dot${i < score ? ' is-on' : ''}"></span>`).join('');

    if (found) {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Routing report</span>
        <p class="ai-panel-text">Most questions reached a channel built for that job: a demo for inspiration, a thread for comparison, the app itself for the booking.</p>
        <p class="ai-panel-source">Source: a fictional routing desk, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 well-matched</span></div>
      `;
    } else {
      aiPanel.innerHTML = `
        <span class="ai-panel-label">Routing report</span>
        <p class="ai-panel-text">More than one question landed on a channel that wasn't built for that task. The shopper scrolled past, instead of finding an answer.</p>
        <p class="ai-panel-source">Source: a fictional routing desk, built for this project</p>
        <div class="score-row"><div class="score-meter">${dots}</div><span class="score-label">${score} / 3 well-matched</span></div>
      `;
    }
    endScreen.hidden = false;
  }

  function resetGame() {
    stepIndex = 0; score = 0;
    endScreen.hidden = true;
    renderDesk();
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
