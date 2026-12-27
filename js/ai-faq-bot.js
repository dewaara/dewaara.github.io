(() => {
  /* =========================================================
     1. Clean FAQ Accordion + Show More Toggle
     ========================================================= */
  const faqList = document.getElementById('faqAccordionList');
  const showMoreBtn = document.getElementById('faqShowMoreBtn');

  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;

      const currentItem = btn.closest('.faq-item');
      const isOpen = currentItem.classList.contains('is-open');

      faqList.querySelectorAll('.faq-item.is-open').forEach((item) => {
        item.classList.remove('is-open');
        const qBtn = item.querySelector('.faq-question');
        const ans = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon i');
        if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
        if (ans) ans.hidden = true;
        if (icon) icon.className = 'fa-solid fa-plus';
      });

      if (!isOpen) {
        currentItem.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        const ans = currentItem.querySelector('.faq-answer');
        const icon = currentItem.querySelector('.faq-icon i');
        if (ans) ans.hidden = false;
        if (icon) icon.className = 'fa-solid fa-minus';
      }
    });
  }

  if (showMoreBtn && faqList) {
    let expanded = false;
    showMoreBtn.addEventListener('click', () => {
      expanded = !expanded;
      faqList.querySelectorAll('.faq-extra').forEach((item) => {
        item.hidden = !expanded;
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
     2. SalonAI Assistant
     ========================================================= */
  const streamEl = document.getElementById('faqAiStream');
  const formEl = document.getElementById('faqAiForm');
  const inputEl = document.getElementById('faqAiInput');
  const resetBtn = document.getElementById('faqAiResetBtn');
  const piiNoteEl = document.getElementById('faqAiPiiNote');

  if (!streamEl || !formEl || !inputEl) return;

  const STORAGE_KEY = 'salonapp_faq_ai_thread_v4';
  const KB_URL = 'js/faq-kb.json';
  const PROXY_ENDPOINT = ''; // Paste deployed Cloudflare Worker URL here
  const REPLY_DELAY_MS = 850; // Realistic 💬 typing delay
  const COOLDOWN_MS = 700;

  let lastSendTime = 0;
  let isTyping = false;

  let welcomeMsg =
    "Hi! Browse Top Asked Questions on the left — or type any other query here and I'll help right away.";

  let initialSuggestions = [
    'How do customer booking fees (₹5, ₹10, ₹20) work?',
    'Are there any commissions for salon partners?',
    'How do I register my salon?',
  ];

  let kbItems = [
    {
      keys: ['price', 'pricing', 'plan', 'cost', 'free', 'charge', 'fee', 'city', '5', '10', '20'],
      source: 'FAQ',
      answer:
        'For customers, browsing is free and a nominal booking service charge of ₹5, ₹10, or ₹20 applies based on city tier (X, Y, or Z). For salon partners, flexible subscription plans apply.',
      nextQuestions: [
        'Are there any commissions for salon partners?',
        'What payment options are supported?',
      ],
    },
    {
      keys: ['commission', 'hidden', 'cut', 'deduction', 'subscription', 'partner fee', 'owner charge'],
      source: 'FAQ',
      answer:
        'Salon partners pay only their subscription plan with zero per-booking commissions or hidden cuts from service earnings.',
      nextQuestions: [
        'How do I register my salon?',
        'Can I manage staff and shifts on SalonApp?',
      ],
    },
    {
      keys: ['book', 'booking', 'appointment', 'slot', 'reserve', 'time'],
      source: 'FAQ',
      answer:
        'Open SalonApp, choose a nearby salon, select your services and stylist, pick a time slot, and tap Confirm Booking.',
      nextQuestions: [
        'Can I cancel or reschedule my appointment?',
        'What payment options are supported?',
      ],
    },
    {
      keys: ['register', 'partner', 'salon owner', 'signup', 'join', 'list salon'],
      source: 'FAQ',
      answer:
        'Click Download App or visit the Salons / Partner section to create your salon profile, add services, and start accepting bookings.',
      nextQuestions: [
        'Are there any commissions for salon partners?',
        'Can I manage staff and shifts on SalonApp?',
      ],
    },
    {
      keys: ['refund', 'cancel', 'reschedule', 'policy'],
      source: 'Policy',
      answer:
        'You can cancel or reschedule from My Bookings before the salon cutoff window. Applicable fees and refunds follow the footer policy.',
      nextQuestions: [
        'What payment options are supported?',
        'How can I contact customer support?',
      ],
    },
    {
      keys: ['payment', 'pay', 'upi', 'card', 'payout', 'net banking'],
      source: 'FAQ',
      answer:
        'SalonApp supports UPI, debit/credit cards, net banking, and Pay-at-Salon options with transparent payout tracking.',
      nextQuestions: [
        'Is my personal and business data secure?',
        'How do customer booking fees (₹5, ₹10, ₹20) work?',
      ],
    },
    {
      keys: ['support', 'contact', 'human', 'help', 'email'],
      source: 'Support',
      answer:
        'Need direct team assistance? Click Contact Us right below this chat box to jump to our support form.',
      nextQuestions: [
        'How do customer booking fees (₹5, ₹10, ₹20) work?',
        'How do I register my salon?',
      ],
    },
  ];

  function createWelcomeEntry() {
    return {
      role: 'bot',
      text: welcomeMsg,
      source: '',
      suggestions: initialSuggestions,
    };
  }

  function loadThread() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) && saved.length ? saved : [createWelcomeEntry()];
    } catch {
      return [createWelcomeEntry()];
    }
  }

  let thread = loadThread();

  function saveThread() {
    try {
      const clean = thread.filter((m) => !m.typing).slice(-20);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage quota limits
    }
  }

  function renderThread() {
    streamEl.innerHTML = '';

    thread.forEach((msg, index) => {
      const row = document.createElement('div');
      row.className = `faq-ai-msg ${msg.role === 'user' ? 'is-user' : 'is-bot'}`;

      if (msg.role === 'bot') {
        const avatar = document.createElement('span');
        avatar.className = 'faq-ai-msg-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';
        row.appendChild(avatar);
      }

      const bubble = document.createElement('div');
      bubble.className = 'faq-ai-bubble';

      if (msg.typing) {
        bubble.innerHTML = `
          <span class="faq-ai-typing" aria-label="SalonAI is typing">
            <span class="faq-ai-typing-icon" aria-hidden="true">💬</span>
            <span class="faq-ai-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
          </span>
        `;
      } else {
        bubble.textContent = msg.text;

        if (msg.role === 'bot' && msg.source) {
          const tag = document.createElement('span');
          tag.className = 'faq-ai-source';
          tag.textContent = `Source: ${msg.source}`;
          bubble.appendChild(tag);
        }
      }

      row.appendChild(bubble);
      streamEl.appendChild(row);

      // Render Next / Related Question suggestions only after the latest bot reply
      const isLast = index === thread.length - 1;
      if (
        isLast &&
        msg.role === 'bot' &&
        !msg.typing &&
        Array.isArray(msg.suggestions) &&
        msg.suggestions.length
      ) {
        const sugBox = document.createElement('div');
        sugBox.className = 'faq-ai-suggestions';

        const sugLabel = document.createElement('span');
        sugLabel.className = 'faq-ai-sug-label';
        sugLabel.textContent = 'Related questions you can ask:';
        sugBox.appendChild(sugLabel);

        msg.suggestions.slice(0, 3).forEach((qText) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'faq-ai-sug-btn';
          btn.innerHTML = `<i class="fa-solid fa-arrow-turn-up fa-rotate-90" aria-hidden="true"></i><span>${qText}</span>`;
          btn.addEventListener('click', () => handleQuery(qText));
          sugBox.appendChild(btn);
        });

        streamEl.appendChild(sugBox);
      }
    });

    streamEl.scrollTop = streamEl.scrollHeight;
  }

  async function loadExternalKb() {
    try {
      const res = await fetch(KB_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.items) && data.items.length) {
        kbItems = data.items;
      }
      if (Array.isArray(data?.initialSuggestions) && data.initialSuggestions.length) {
        initialSuggestions = data.initialSuggestions;
      }
      if (data?.piiNotice && piiNoteEl) {
        piiNoteEl.textContent = data.piiNotice;
      }
      if (data?.welcomeMessage) {
        welcomeMsg = data.welcomeMessage;
        if (thread.length === 1 && thread[0].role === 'bot') {
          thread[0] = createWelcomeEntry();
          renderThread();
        }
      }
    } catch {
      // Fallback to built-in KB
    }
  }

  function matchLocalFaq(query) {
  const q = query
    .toLowerCase()
    .replace(/[?!.,।]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  let best = null;
  let bestScore = 0;

  for (const item of kbItems) {
    let score = 0;
    for (const k of item.keys || []) {
      const key = k.toLowerCase().trim();
      if (key && q.includes(key)) {
        // Multi-word phrase matches get slightly higher weight
        score += key.includes(' ') ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = {
        text: item.answer,
        source: item.source || 'FAQ',
        suggestions: Array.isArray(item.nextQuestions) ? item.nextQuestions : [],
      };
    }
  }
  return best;
}


  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function getReply(query) {
    const delayPromise = wait(REPLY_DELAY_MS);
    const local = matchLocalFaq(query);

    if (local) {
      await delayPromise;
      return local;
    }

    if (PROXY_ENDPOINT) {
      try {
        const res = await fetch(PROXY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: query }),
        });
        if (res.ok) {
          const data = await res.json();
          await delayPromise;
          if (data?.reply) {
            return {
              text: String(data.reply),
              source: 'SalonAI',
              suggestions: initialSuggestions.slice(0, 2),
            };
          }
        }
      } catch {
        // Fall through to safe fallback
      }
    }

    await delayPromise;
    return {
      text: "I don't have an exact match for that yet. Try one of the related questions below or click 'Contact Us' for human support.",
      source: 'Support',
      suggestions: initialSuggestions.slice(0, 2),
    };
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

    const replyObj = await getReply(text);
    thread[thread.length - 1] = {
      role: 'bot',
      text: replyObj.text,
      source: replyObj.source,
      suggestions: replyObj.suggestions,
    };

    isTyping = false;
    saveThread();
    renderThread();
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    handleQuery(val);
  });

  resetBtn?.addEventListener('click', () => {
    isTyping = false;
    thread = [createWelcomeEntry()];
    saveThread();
    renderThread();
    inputEl.focus();
  });

  renderThread();
  loadExternalKb();
})();
