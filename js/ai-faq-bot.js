(() => {
  /* =========================================================
     1. Left FAQ Accordion + Show More Toggle
     ========================================================= */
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
     2. 3-Language Matching Engine (en / hi / hinglish)
     ========================================================= */
  const HINGLISH_TOKENS = new Set([
    'kaise', 'kya', 'kitna', 'kitni', 'kahan', 'kab', 'kyun', 'hai', 'hain',
    'ho', 'hoon', 'mein', 'me', 'se', 'aur', 'ya', 'ka', 'ki', 'ke', 'karo',
    'karein', 'karna', 'chahiye', 'batao', 'bataiye', 'madad', 'baat', 'jankari',
    'dukan', 'nazdiki', 'wapas', 'surakshit', 'paisa', 'paise', 'katega',
  ]);

  const SUGGESTION_LABELS = {
    overview: {
      en: 'What is SalonApp?',
      hi: 'SalonApp क्या है?',
      hinglish: 'SalonApp kya hai?',
    },
    booking: {
      en: 'How do I book an appointment?',
      hi: 'अपॉइंटमेंट कैसे बुक करें?',
      hinglish: 'Appointment kaise book karein?',
    },
    pricing_customer: {
      en: 'How do customer booking fees (₹5/₹10/₹20) work?',
      hi: 'कस्टमर बुकिंग फीस (₹5/₹10/₹20) कैसे काम करती है?',
      hinglish: 'Customer booking fees (₹5/₹10/₹20) kaise kaam karti hain?',
    },
    service_pricing_addons: {
      en: 'Can service prices change with add-ons?',
      hi: 'क्या ऐड-ऑन से सर्विस प्राइस बदल सकता है?',
      hinglish: 'Kya add-ons se service price badal sakta hai?',
    },
    offers_coupons: {
      en: 'How do promo codes and offers work?',
      hi: 'प्रोमो कोड और ऑफर कैसे काम करते हैं?',
      hinglish: 'Promo codes aur offers kaise kaam karte hain?',
    },
    no_show_late: {
      en: 'What happens if I am running late?',
      hi: 'देर होने पर क्या होता है?',
      hinglish: 'Late hone par kya hota hai?',
    },
    partner_subscription: {
      en: 'Are there any commissions for salon partners?',
      hi: 'सैलून पार्टनर्स के लिए कोई कमीशन है?',
      hinglish: 'Salon partners ke liye koi commission hai?',
    },
    register_salon: {
      en: 'How do I register my salon?',
      hi: 'मैं अपना सैलून कैसे रजिस्टर करूँ?',
      hinglish: 'Main apna salon kaise register karoon?',
    },
    partner_verification: {
      en: 'What documents are needed for verification?',
      hi: 'वेरिफिकेशन के लिए कौन से दस्तावेज चाहिए?',
      hinglish: 'Verification ke liye kaun se documents chahiye?',
    },
    partner_payout_tax: {
      en: 'How do payouts and GST invoices work?',
      hi: 'पेआउट और GST इनवॉइस कैसे काम करते हैं?',
      hinglish: 'Payout aur GST invoices kaise kaam karte hain?',
    },
    shop_location: {
      en: 'How do customers find nearby salons?',
      hi: 'ग्राहक नजदीकी सैलून कैसे खोजते हैं?',
      hinglish: 'Customers nearby salons kaise dhoondhte hain?',
    },
    admin_dashboard: {
      en: 'What is in the Owner & Admin Dashboard?',
      hi: 'ओनर और एडमिन डैशबोर्ड में क्या है?',
      hinglish: 'Owner aur Admin Dashboard mein kya hai?',
    },
    payments: {
      en: 'What payment methods are supported?',
      hi: 'कौन से पेमेंट तरीके उपलब्ध हैं?',
      hinglish: 'Kaun se payment methods supported hain?',
    },
    refund_cancel: {
      en: 'How do cancellations and refunds work?',
      hi: 'कैंसिलेशन और रिफंड कैसे काम करते हैं?',
      hinglish: 'Cancellation aur refund kaise kaam karte hain?',
    },
    account_login_pii: {
      en: 'How do I manage login or account deletion?',
      hi: 'लॉगिन या अकाउंट डिलीट कैसे करें?',
      hinglish: 'Login ya account delete kaise karein?',
    },
    security_privacy: {
      en: 'How is my data protected on SalonApp?',
      hi: 'SalonApp पर मेरा डेटा कैसे सुरक्षित है?',
      hinglish: 'SalonApp par mera data kaise safe hai?',
    },
    technology_devices: {
      en: 'Which devices and browsers are supported?',
      hi: 'कौन से डिवाइस और ब्राउज़र सपोर्टेड हैं?',
      hinglish: 'Kaun se devices aur browsers supported hain?',
    },
    support_contact: {
      en: 'How can I contact customer support?',
      hi: 'कस्टमर सपोर्ट से कैसे संपर्क करें?',
      hinglish: 'Customer support se kaise contact karein?',
    },
  };

  function normalizeText(text = '') {
    return text
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function detectLanguage(rawText, botConfig) {
    const supported = botConfig?.supportedLanguages || ['en'];
    const fallbackLang = botConfig?.defaultLanguage || 'en';

    if (/[\u0900-\u097F]/.test(rawText) && supported.includes('hi')) {
      return 'hi';
    }

    const tokens = normalizeText(rawText).split(' ').filter(Boolean);
    const hinglishHits = tokens.filter((t) => HINGLISH_TOKENS.has(t)).length;
    if (hinglishHits >= 1 && supported.includes('hinglish')) {
      return 'hinglish';
    }

    return fallbackLang;
  }

  function localizeField(value, lang, defaultLang = 'en') {
    if (typeof value === 'string') return value;
    if (!value || typeof value !== 'object') return null;
    return value[lang] ?? value[defaultLang] ?? Object.values(value)[0] ?? null;
  }

  function isAudienceAllowed(itemAudience = 'both', requestedAudience = 'both') {
    if (requestedAudience === 'both' || itemAudience === 'both') return true;
    return itemAudience === requestedAudience;
  }

  function scoreItem(item, normalizedQuery, queryTokens, tokenSet) {
    let score = 0;
    let phraseHits = 0;
    let keywordHits = 0;

    for (const phrase of item.phrases || []) {
      const p = normalizeText(phrase);
      if (p && normalizedQuery.includes(p)) {
        score += 3;
        phraseHits += 1;
      }
    }

    for (const kw of item.keywords || []) {
      const k = normalizeText(kw);
      if (!k) continue;
      if (k.includes(' ')) {
        if (normalizedQuery.includes(k)) {
          score += 2.5;
          phraseHits += 1;
        }
      } else if (
        tokenSet.has(k) ||
        (k.length >= 4 && queryTokens.some((t) => t.startsWith(k)))
      ) {
        score += 1.2;
        keywordHits += 1;
      }
    }

    const lengthFactor = Math.max(1, Math.min(queryTokens.length, 5));
    const confidence = Math.min(1, score / (lengthFactor * 0.9));
    const priority = item.priority ?? 99;

    return { score, confidence, phraseHits, keywordHits, priority };
  }

  function buildNextSuggestions(item, itemsById, lang, defaultLang) {
    return (item.nextItemIds || [])
      .map((id) => {
        const target = itemsById.get(id);
        if (!target) return null;
        const mappedLabel = localizeField(SUGGESTION_LABELS[id], lang, defaultLang);
        const label =
          mappedLabel ||
          localizeField(target.label, lang, defaultLang) ||
          localizeField(target.answer, lang, defaultLang)?.slice(0, 64) ||
          id;
        return { itemId: id, label };
      })
      .filter(Boolean);
  }

  function matchSmallTalk(botConfig, normalizedQuery, queryTokens, tokenSet, lang, defaultLang) {
    const smallTalk = botConfig?.smallTalk || {};
    for (const [key, entry] of Object.entries(smallTalk)) {
      const hasPhrase = (entry.phrases || []).some((p) =>
        normalizedQuery.includes(normalizeText(p))
      );
      const hasKeyword = (entry.keywords || []).some((k) =>
        tokenSet.has(normalizeText(k))
      );

      if ((hasPhrase || hasKeyword) && queryTokens.length <= 4) {
        return {
          matched: true,
          type: 'smallTalk',
          id: key,
          language: lang,
          answer: localizeField(entry.answer, lang, defaultLang),
          nextSuggestions: [],
          action: null,
          fallbackCount: 0,
          escalate: false,
        };
      }
    }
    return null;
  }

  function matchSalonBotQuery(botData, userMessage, options = {}) {
    const {
      audience = 'both',
      fallbackCount = 0,
      forceItemId = null,
      activeLang = null,
    } = options;

    const botConfig = botData?.botConfig || {};
    const defaultLang = botConfig.defaultLanguage || 'en';
    const threshold = botConfig.matchThreshold ?? 0.35;
    const items = botData?.items || [];
    const itemsById = new Map(items.map((item) => [item.id, item]));
    const lang = activeLang || detectLanguage(userMessage, botConfig);

    const formatItemResponse = (item, meta = {}) => ({
      matched: true,
      type: 'faq',
      id: item.id,
      source: item.source,
      audience: item.audience,
      language: lang,
      answer: localizeField(item.answer, lang, defaultLang),
      action: item.action
        ? {
            ...item.action,
            label: localizeField(item.action.label, lang, defaultLang),
          }
        : null,
      nextSuggestions: buildNextSuggestions(item, itemsById, lang, defaultLang),
      fallbackCount: 0,
      escalate: false,
      ...meta,
    });

    if (forceItemId && itemsById.has(forceItemId)) {
      return formatItemResponse(itemsById.get(forceItemId), { confidence: 1 });
    }

    const normalizedQuery = normalizeText(userMessage);
    const queryTokens = normalizedQuery ? normalizedQuery.split(' ') : [];
    const tokenSet = new Set(queryTokens);

    const smallTalkHit = matchSmallTalk(
      botConfig,
      normalizedQuery,
      queryTokens,
      tokenSet,
      lang,
      defaultLang
    );
    if (smallTalkHit) return smallTalkHit;

    const candidates = items
      .filter((item) => isAudienceAllowed(item.audience, audience))
      .map((item) => ({
        item,
        metrics: scoreItem(item, normalizedQuery, queryTokens, tokenSet),
      }))
      .filter(({ metrics }) => metrics.score > 0)
      .sort((a, b) => {
        if (b.metrics.score !== a.metrics.score) return b.metrics.score - a.metrics.score;
        if (b.metrics.phraseHits !== a.metrics.phraseHits) {
          return b.metrics.phraseHits - a.metrics.phraseHits;
        }
        return a.metrics.priority - b.metrics.priority;
      });

    const best = candidates[0];
    const passesThreshold =
      best &&
      (best.metrics.phraseHits > 0 ||
        best.metrics.keywordHits >= 1 ||
        best.metrics.confidence >= threshold);

    if (best && passesThreshold) {
      return formatItemResponse(best.item, {
        score: best.metrics.score,
        confidence: Number(best.metrics.confidence.toFixed(2)),
        runnerUpId: candidates[1]?.item.id ?? null,
      });
    }

    const nextFallbackCount = fallbackCount + 1;
    const escalateAfter = botConfig.fallback?.escalateToHumanAfter ?? 2;
    const escalate = nextFallbackCount >= escalateAfter;

    return {
      matched: false,
      type: 'fallback',
      id: null,
      language: lang,
      answer: localizeField(botConfig.fallback?.unrecognized, lang, defaultLang),
      action: escalate
        ? {
            type: 'TRIGGER',
            label:
              lang === 'hi'
                ? 'संपर्क फ़ॉर्म खोलें'
                : lang === 'hinglish'
                  ? 'Contact form open karein'
                  : 'Open Contact Form',
            target: botConfig.fallback?.escalationAction || 'OPEN_CONTACT_FORM',
          }
        : null,
      nextSuggestions: (botData?.initialSuggestions || []).map((s) => ({
        itemId: s.itemId,
        label: localizeField(s.label, lang, defaultLang),
      })),
      fallbackCount: nextFallbackCount,
      escalate,
    };
  }

  /* =========================================================
     3. SalonAI Assistant UI + 💬 Typing Delay + Chip Routing
     ========================================================= */
  const streamEl = document.getElementById('faqAiStream');
  const formEl = document.getElementById('faqAiForm');
  const inputEl = document.getElementById('faqAiInput');
  const resetBtn = document.getElementById('faqAiResetBtn');
  const piiNoteEl = document.getElementById('faqAiPiiNote');

  if (!streamEl || !formEl || !inputEl) return;

  const KB_URL = 'js/faq-kb.json';
  const PROXY_ENDPOINT = ''; // Optional Cloudflare Worker URL
  const REPLY_DELAY_MS = 800;
  const COOLDOWN_MS = 700;

  let kb = null;
  let thread = [];
  let fallbackCount = 0;
  let sessionLang = 'en';
  let lastSendTime = 0;
  let isTyping = false;

  function getInitialSuggestions(lang) {
    return (kb?.initialSuggestions || []).map((s) => ({
      itemId: s.itemId,
      label:
        localizeField(SUGGESTION_LABELS[s.itemId], lang, 'en') ||
        localizeField(s.label, lang, 'en'),
    }));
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
        sugLabel.textContent =
          sessionLang === 'hi'
            ? 'संबंधित प्रश्न:'
            : sessionLang === 'hinglish'
              ? 'Related questions:'
              : 'Related questions you can ask:';
        box.appendChild(sugLabel);

        m.suggestions.slice(0, 3).forEach((s) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'faq-ai-sug-btn';
          btn.innerHTML = `<i class="fa-solid fa-arrow-turn-up fa-rotate-90" aria-hidden="true"></i><span>${s.label}</span>`;
          btn.addEventListener('click', () => handleQuery(s.label, { forceItemId: s.itemId }));
          box.appendChild(btn);
        });

        streamEl.appendChild(box);
      }
    });

    streamEl.scrollTop = streamEl.scrollHeight;
  }

  async function handleQuery(rawText, { forceItemId = null } = {}) {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const now = Date.now();
    if (now - lastSendTime < COOLDOWN_MS) return;
    lastSendTime = now;
    isTyping = true;

    const detectedLang = detectLanguage(text, kb?.botConfig);
    if (!forceItemId) {
      sessionLang = detectedLang;
      if (piiNoteEl && kb?.botConfig?.piiNotice) {
        piiNoteEl.textContent = localizeField(
          kb.botConfig.piiNotice,
          sessionLang,
          kb.botConfig.defaultLanguage || 'en'
        );
      }
    }

    thread.push({ role: 'user', text });
    thread.push({ role: 'bot', typing: true });
    renderThread();

    const delay = new Promise((resolve) => setTimeout(resolve, REPLY_DELAY_MS));
    let result = matchSalonBotQuery(kb, text, {
      fallbackCount,
      forceItemId,
      activeLang: sessionLang,
    });

    if (!result.matched && !forceItemId && PROXY_ENDPOINT) {
      try {
        const res = await fetch(PROXY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, language: sessionLang }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) {
            fallbackCount = 0;
            result = {
              matched: true,
              type: 'ai',
              source: 'SalonAI',
              language: sessionLang,
              answer: String(data.reply),
              action: null,
              nextSuggestions: getInitialSuggestions(sessionLang).slice(0, 2),
            };
          }
        }
      } catch {
        // Keep local fallback result
      }
    }

    await delay;

    fallbackCount = result.fallbackCount ?? 0;
    thread[thread.length - 1] = {
      role: 'bot',
      text: result.answer,
      source: result.source || (result.matched ? 'FAQ' : 'Fallback'),
      action: result.action,
      suggestions: result.nextSuggestions || [],
    };

    isTyping = false;
    renderThread();
  }
async function init() {
    try {
      const res = await fetch(KB_URL, { cache: 'no-store' });
      if (res.ok) kb = await res.json();
    } catch {
      // Keep null KB if offline
    }

    const defaultLang = kb?.botConfig?.defaultLanguage || 'en';
    sessionLang = defaultLang;

    if (piiNoteEl && kb?.botConfig?.piiNotice) {
      piiNoteEl.textContent = localizeField(kb.botConfig.piiNotice, sessionLang, defaultLang);
    }

    thread = [
      {
        role: 'bot',
        text:
          localizeField(kb?.botConfig?.welcomeMessage, sessionLang, defaultLang) ||
          "Hi, I'm SalonAI. Ask me anything about salons.",
        source: '',
        action: null,
        suggestions: getInitialSuggestions(sessionLang),
      },
    ];
    renderThread();
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    handleQuery(val);
  });

  resetBtn?.addEventListener('click', () => {
    fallbackCount = 0;
    isTyping = false;
    init();
    inputEl.focus();
  });

  init();
})();
