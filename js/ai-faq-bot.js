(() => {
  const faqList = document.getElementById('faqAccordionList');
  const showMoreBtn = document.getElementById('faqShowMoreBtn');

  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;

      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');

      faqList.querySelectorAll('.faq-item.is-open').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const ans = el.querySelector('.faq-answer');
        if (ans) ans.hidden = true;
        const ic = el.querySelector('.faq-icon i');
        if (ic) ic.className = 'fa-solid fa-plus';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        const ans = item.querySelector('.faq-answer');
        if (ans) ans.hidden = false;
        const ic = item.querySelector('.faq-icon i');
        if (ic) ic.className = 'fa-solid fa-minus';
      }
    });
  }

  if (showMoreBtn && faqList) {
    let expanded = false;
    showMoreBtn.addEventListener('click', () => {
      expanded = !expanded;
      faqList.querySelectorAll('.faq-extra').forEach((el) => {
        el.hidden = !expanded;
      });
      showMoreBtn.setAttribute('aria-expanded', String(expanded));
      const label = showMoreBtn.querySelector('span');
      const icon = showMoreBtn.querySelector('i');
      if (label) {
        label.textContent = expanded ? 'Show fewer questions' : 'Show 3 more questions';
      }
      if (icon) {
        icon.className = expanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
      }
    });
  }

  /* =========================================================
     2. SalonAI Assistant (v2.1)
     ========================================================= */
  const streamEl = document.getElementById('faqAiStream');
  const formEl = document.getElementById('faqAiForm');
  const inputEl = document.getElementById('faqAiInput');
  const resetBtn = document.getElementById('faqAiResetBtn');
  const piiNoteEl = document.getElementById('faqAiPiiNote');

  if (!streamEl || !formEl || !inputEl) return;

  const KB_URL = 'data/faq-kb.json';
  const PROXY_ENDPOINT = ''; // Paste deployed Cloudflare Worker URL here
  const FORCE_ENGLISH_OUTPUT = true; // Set false to reply in detected en/hi/hinglish
  const REPLY_DELAY_MS = 800;
  const COOLDOWN_MS = 700;

  const SUGGESTION_LABELS = {
    overview: 'What is SalonApp?',
    booking: 'How do I book an appointment?',
    pricing_customer: 'How do customer booking charges?',
    service_pricing_addons: 'Can service prices change with add-ons?',
    offers_coupons: 'How do promo codes and offers work?',
    no_show_late: 'What happens if I am running late?',
    partner_subscription: 'Are there any commissions for salon partners?',
    register_salon: 'How do I register my salon?',
    partner_verification: 'What documents are needed for salon verification?',
    partner_payout_tax: 'How do partner payouts and GST invoices work?',
    shop_location: 'How do customers find nearby salons?',
    admin_dashboard: 'What features are in the Owner & Admin Dashboard?',
    payments: 'What payment methods are supported?',
    refund_cancel: 'How do cancellations and refunds work?',
    account_login_pii: 'How do I manage login or account deletion?',
    security_privacy: 'How is my data protected on SalonApp?',
    technology_devices: 'Which devices and browsers are supported?',
    support_contact: 'How can I contact customer support?',
  };

  let kb = null;
  let thread = [];
  let unrecognizedCount = 0;
  let lastSendTime = 0;
  let isTyping = false;

  const norm = (s = '') =>
    s
      .toLowerCase()
      .replace(/[?!.,।₹]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  function detectLang(text) {
    if (/[\u0900-\u097F]/.test(text)) return 'hi';
    const tokens = norm(text).split(' ');
    const hinglishHints = [
      'kaise', 'kya', 'hai', 'hain', 'kitna', 'kitne', 'kahan', 'kab',
      'karoon', 'karein', 'karna', 'madad', 'chahiye', 'paise', 'dukan',
      'samajh', 'nahi', 'batao', 'bataiye', 'mera', 'meri', 'aapka',
    ];
    return tokens.some((t) => hinglishHints.includes(t)) ? 'hinglish' : 'en';
  }

  const pickLang = (obj, lang) => {
    if (!obj || typeof obj !== 'object') return '';
    const target = FORCE_ENGLISH_OUTPUT ? 'en' : lang;
    return obj[target] || obj.en || obj.hinglish || obj.hi || '';
  };

  function getItemById(id) {
    return (kb?.items || []).find((i) => i.id === id) || null;
  }

  function getInitialSuggestions(lang) {
    return (kb?.initialSuggestions || []).map((s) => {
      const label = SUGGESTION_LABELS[s.itemId] || pickLang(s.label, lang);
      return {
        label,
        query: label,
      };
    });
  }

  function matchKb(rawQuery) {
    const q = norm(rawQuery);
    const lang = detectLang(rawQuery);
    const cfg = kb?.botConfig || {};
    const threshold = Number(cfg.matchThreshold ?? 0.6);

    // 1. Small talk check
    const greet = cfg.smallTalk?.greeting;
    if (greet) {
      const tokens = q.split(' ');
      const hitKw = (greet.keywords || []).some((k) => tokens.includes(norm(k)));
      const hitPh = (greet.phrases || []).some((p) => q.includes(norm(p)));
      if (hitKw || hitPh) {
        return {
          text: pickLang(greet.answer, lang),
          source: 'Greeting',
          suggestions: getInitialSuggestions(lang),
        };
      }
    }

    // 2. Weighted item scoring
    let best = null;
    let bestScore = 0;

    for (const item of kb?.items || []) {
      const kws = (item.keywords || []).map(norm).filter(Boolean);
      const phs = (item.phrases || []).map(norm).filter(Boolean);

      const kwHits = kws.filter((k) => q.includes(k)).length;
      const phHits = phs.filter((p) => q.includes(p)).length;

      const kwRatio = kws.length ? kwHits / Math.min(kws.length, 3) : 0;
      const phBonus = phHits > 0 ? 0.85 : 0;
      const prioBonus = (item.priority || 1) * 0.04;
      const score = Math.min(1, kwRatio * 0.65 + phBonus + prioBonus);

      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    if (best && bestScore >= threshold) {
      const suggestions = (best.nextItemIds || [])
        .map(getItemById)
        .filter(Boolean)
        .map((nxt) => {
          const label = SUGGESTION_LABELS[nxt.id] || pickLang(nxt.answer, lang);
          return {
            label,
            query: label,
          };
        });

      return {
        text: pickLang(best.answer, lang),
        source: best.source || 'FAQ',
        action: best.action
          ? {
              type: best.action.type,
              label: pickLang(best.action.label, lang),
              target: best.action.target,
            }
          : null,
        suggestions,
      };
    }

    return null;
  }

  function runAction(action) {
    if (!action) return;
    if (action.type === 'TRIGGER' && action.target === 'OPEN_CONTACT_FORM') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (action.type === 'LINK' && typeof action.target === 'string') {
      if (action.target.startsWith('#')) {
        document.querySelector(action.target)?.scrollIntoView({ behavior: 'smooth' });
      } else if (action.target.startsWith('https://')) {
        window.open(action.target, '_blank', 'noopener,noreferrer');
      }
    }
  }

  function renderThread() {
    streamEl.innerHTML = '';
    thread.forEach((m, idx) => {
      const row = document.createElement('div');
      row.className = `faq-ai-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`;

      if (m.role === 'bot') {
        const avatar = document.createElement('span');
        avatar.className = 'faq-ai-msg-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';
        row.appendChild(avatar);
      }

      const bubble = document.createElement('div');
      bubble.className = 'faq-ai-bubble';

      if (m.typing) {
        bubble.innerHTML = `
          <span class="faq-ai-typing" aria-label="SalonAI is typing">
            <span class="faq-ai-typing-icon" aria-hidden="true">💬</span>
            <span class="faq-ai-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
          </span>
        `;
      } else {
        bubble.textContent = m.text;

        if (m.role === 'bot' && m.source) {
          const tag = document.createElement('span');
          tag.className = 'faq-ai-source';
          tag.textContent = `Source: ${m.source}`;
          bubble.appendChild(tag);
        }

        if (m.role === 'bot' && m.action) {
          const actBtn = document.createElement('button');
          actBtn.type = 'button';
          actBtn.className = 'faq-ai-sug-btn';
          actBtn.style.marginTop = '8px';
          actBtn.textContent = m.action.label;
          actBtn.addEventListener('click', () => runAction(m.action));
          bubble.appendChild(actBtn);
        }
      }

      row.appendChild(bubble);
      streamEl.appendChild(row);

      if (idx === thread.length - 1 && m.role === 'bot' && !m.typing && m.suggestions?.length) {
        const box = document.createElement('div');
        box.className = 'faq-ai-suggestions';

        const sugLabel = document.createElement('span');
        sugLabel.className = 'faq-ai-sug-label';
        sugLabel.textContent = 'Related questions you can ask:';
        box.appendChild(sugLabel);

        m.suggestions.slice(0, 3).forEach((s) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'faq-ai-sug-btn';
          btn.innerHTML = `<i class="fa-solid fa-arrow-turn-up fa-rotate-90" aria-hidden="true"></i><span>${s.label}</span>`;
          btn.addEventListener('click', () => handleQuery(s.query));
          box.appendChild(btn);
        });
        streamEl.appendChild(box);
      }
    });
    streamEl.scrollTop = streamEl.scrollHeight;
  }

  async function handleQuery(rawText) {
    const text = rawText.trim();
    if (!text || isTyping) return;
    const now = Date.now();
    if (now - lastSendTime < COOLDOWN_MS) return;
    lastSendTime = now;
    isTyping = true;

    thread.push({ role: 'user', text });
    thread.push({ role: 'bot', typing: true });
    renderThread();

    const lang = detectLang(text);
    const delay = new Promise((r) => setTimeout(r, REPLY_DELAY_MS));
    let reply = matchKb(text);

    if (!reply && PROXY_ENDPOINT) {
      try {
        const res = await fetch(PROXY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            outputLang: FORCE_ENGLISH_OUTPUT ? 'en' : lang,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) {
            reply = {
              text: String(data.reply),
              source: 'SalonAI',
              suggestions: getInitialSuggestions(lang).slice(0, 2),
            };
          }
        }
      } catch {
        // Fall through to local fallback
      }
    }

    await delay;

    if (!reply) {
      unrecognizedCount += 1;
      const fb = kb?.botConfig?.fallback || {};
      const escalate = unrecognizedCount >= (fb.escalateToHumanAfter ?? 2);
      reply = {
        text: pickLang(fb.unrecognized, lang) || "I didn't catch that. Try Contact Us below.",
        source: 'Fallback',
        action: escalate
          ? { type: 'TRIGGER', label: 'Open Contact Form', target: 'OPEN_CONTACT_FORM' }
          : null,
        suggestions: getInitialSuggestions(lang),
      };
    } else {
      unrecognizedCount = 0;
    }

    thread[thread.length - 1] = { role: 'bot', ...reply };
    isTyping = false;
    renderThread();
  }

  async function init() {
    try {
      const res = await fetch(KB_URL, { cache: 'no-store' });
      if (res.ok) kb = await res.json();
    } catch {
      // Keep empty KB fallback if offline
    }

    const lang = kb?.botConfig?.defaultLanguage || 'en';
    if (piiNoteEl && kb?.botConfig?.piiNotice) {
      piiNoteEl.textContent = pickLang(kb.botConfig.piiNotice, lang);
    }

    thread = [
      {
        role: 'bot',
        text: pickLang(kb?.botConfig?.welcomeMessage, lang) || 'Hi! Ask your question.',
        source: '',
        suggestions: getInitialSuggestions(lang),
      },
    ];
    renderThread();
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = inputEl.value;
    inputEl.value = '';
    handleQuery(v);
  });

  resetBtn?.addEventListener('click', () => {
    unrecognizedCount = 0;
    isTyping = false;
    init();
    inputEl.focus();
  });

  init();
})();
