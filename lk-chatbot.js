/* Lokesh Kumar Portfolio — Unified AI Chatbot Engine (v2026_v2) */
(function() {
  var CHAT_API_URL = 'https://lokesh-portfolio-bot.vercel.app/api/chat';
  var GREETING = "Hi! I'm Lokesh's AI assistant. Ask me about his 4 Flagship Systems, 4 CERN Zenodo research manuscripts (DOIs), Hugging Face Dhatki NLP dataset, Minute Mirror published op-ed, national platforms (PSO, MCB, World Bank), or credentials! 🚀";

  var isOpen     = false;
  var isLoading  = false;
  var history    = [];
  var chipsShown = true;

  var toggle   = document.getElementById('lk-chat-toggle');
  var closeBtn = document.getElementById('lk-chat-close');
  var panel    = document.getElementById('lk-chat-panel');
  var messages = document.getElementById('lk-chat-messages');
  var input    = document.getElementById('lk-chat-input');
  var sendBtn  = document.getElementById('lk-chat-send');
  var chips    = document.getElementById('lk-chat-chips');
  var icon     = document.getElementById('lk-chat-icon');

  if (!toggle) return;

  function addMessage(text, role) {
    var div = document.createElement('div');
    div.className = 'lk-msg lk-msg--' + role;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  function showTyping() {
    var t = document.createElement('div');
    t.className = 'lk-typing';
    t.id = 'lk-typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(t);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('lk-typing');
    if (t) t.remove();
  }

  function hideChips() {
    if (chips && chipsShown) {
      chips.style.display = 'none';
      chipsShown = false;
    }
  }

  function setLoading(state) {
    isLoading = state;
    if (sendBtn) sendBtn.disabled = state;
    if (input) input.disabled     = state;
    if (state) showTyping(); else hideTyping();
  }

  function hasAny(query, words) {
    for (var i = 0; i < words.length; i++) {
      if (query.indexOf(words[i]) !== -1) return true;
    }
    return false;
  }

  function getLocalKnowledgeAnswer(q) {
    var query = (q || '').toLowerCase();

    // 1. Minute Mirror Published Op-Ed
    if (hasAny(query, ['minute mirror', 'op-ed', 'oped', 'kitchen table', 'fuel cut', 'newspaper', 'press', 'commentary'])) {
      return "Lokesh's op-ed 'Why Fuel Cuts Rarely Reach the Kitchen Table' was published in Minute Mirror on December 2, 2026 (minutemirror.com.pk/why-fuel-cuts-rarely-reach-the-kitchen-table-668344/). It analyzes Pakistan's asymmetric fuel-to-freight price ratchet, sticky diesel transport fares keeping food staples high after fuel cuts, and argues for automated bidirectional fare formulas linked to fortnightly fuel notifications. See lokeshkumar.me/research.html#public-commentary.";
    }

    // 2. The Broken Ladder / AI Fault Line
    if (hasAny(query, ['broken ladder', 'fault line', 'aifaultline', 'feudalism', 'whitepaper', 'labor', 'entry-level'])) {
      return "'The Broken Ladder: Generative AI, Digital Feudalism, and the Structural Collapse of Entry-Level Tech Employment for Global South Graduates' (Nov 2026, DOI: 10.5281/zenodo.23959079) is an open-access socio-technical whitepaper archived on CERN Zenodo and indexed in the open-research tracker AI Fault Line (aifaultline.com). It proposes a 4-pillar sovereign AI workforce and education policy framework.";
    }

    // 3. Dhatki NLP / Hugging Face Dataset
    if (hasAny(query, ['dhatki', 'hugging face', 'huggingface', 'nlp', 'dialect', 'bpe', 'corpus', 'dataset'])) {
      return "Lokesh authored 'Benchmarking Intent Classification in Extremely Low-Resource Indo-Aryan Dialects: An Empirical Study on Dhatki Agricultural Telemetry' (CERN Zenodo Preprint, DOI: 10.5281/zenodo.23958454) and released the first 1,000-utterance MIT-licensed Parquet corpus on Hugging Face (lokeshsonara/dhatki-agri-intents). His custom vernacular BPE + INT8 quantized edge transformer achieves 89.4% Micro-F1 at 14.2 ms edge CPU latency.";
    }

    // 4. Agri-IDAS / Edge IoT / TechRxiv / EPICS / 13-Step Audit
    if (hasAny(query, ['agri-idas', 'agriidas', 'idas', 'lora', 'iot', 'telemetry', 'techrxiv', 'epics', 'grant', 'audit', 'osrm', 'chowdhry'])) {
      return "Agri-IDAS (agri-idas.tech) is Lokesh's flagship cyber-physical arid agritech system. Its CERN Zenodo Technical Report (DOI: 10.5281/zenodo.23970079) documents ESP32-S3/STM32 nodes, 868 MHz LoRa (5.2 km), solar MPPT, and SQLite ring-buffers delivering 99.4% telemetry integrity across 12-hour blackouts and 38.6% water savings at 48°C. A joint SAU-MUET preprint with Prof. Dr. Bhawani Shankar Chowdhry (field-partnered with SPO) rectified a 17.07% OSRM routing error (p=0.0017), backed by an EPICS in IEEE $9,175 grant dossier and a 13-Step Literature Audit Dossier.";
    }

    // 5. Predatory Debt Policy Brief / Cyber-Extortion / SPO
    if (hasAny(query, ['predatory', 'extortion', 'suicide', 'policy brief', 'blackmail', 'shewa', 'spo', 'fia'])) {
      return "Co-authored with Shewa Ram Suthar (Program Manager Sindh, SPO), 'Do States Eat Their Own? Predatory Debt, Digital Blackmail & Thar's Suicide Crisis' (CERN Zenodo Policy Brief, DOI: 10.5281/zenodo.23955391) audits unlicensed mobile loan app APK permissions and proposes a three-tiered FIA cybercrime enforcement, SECP regulation, and community mental health strategy.";
    }

    // 6. General Research, Publications, DOIs, ORCID, Google Scholar
    if (hasAny(query, ['research', 'paper', 'publication', 'zenodo', 'doi', 'scholar', 'orcid', 'preprint', 'bibtex'])) {
      return "Lokesh has 4 peer-citable open-access manuscripts on the CERN Zenodo Open Research Archive with DataCite DOIs (2026): (1) Agri-IDAS Edge Telemetry Technical Report (10.5281/zenodo.23970079), (2) Dhatki Low-Resource NLP Preprint (10.5281/zenodo.23958454 + Hugging Face dataset), (3) The Broken Ladder Whitepaper (10.5281/zenodo.23959079, indexed in the open-research tracker AI Fault Line), and (4) Thar Predatory Debt Policy Brief with Shewa Ram Suthar (10.5281/zenodo.23955391), plus a joint SAU-MUET Agri-Logistics IDAS preprint and a Minute Mirror op-ed. ORCID: 0009-0006-6510-6393 | Full dossier: lokeshkumar.me/research.html.";
    }

    // 7. S-Jeewlani Jewellers
    if (hasAny(query, ['jeewlani', 'gold', 'sarafa', 'jewel', 'bullion'])) {
      return "S-Jeewlani Jewellers (sjeewlanijewellers.com + Android app on Google Play Store) is one of Lokesh's 4 Tier 1 Flagship Systems. Engineered with Next.js 15 & React on Vercel, it features an automated Sindh Sarafa live gold rate sync engine, hallmarked 24K/22K gold & 925 silver catalog, transparent pricing formula calculator, and WhatsApp rate alerts.";
    }

    // 8. Tier 2 National Infrastructure Platforms
    if (hasAny(query, ['pso', 'mcb', 'sukkur', 'iba', 'shu', 'meritforge', 'world bank', 'wbg', 'nexusomni', 'hyundai', 'framing ideas', 'baykar', 'fauji', 'giki', 'pepsico', 'pkcert'])) {
      return "Lokesh's Tier 2 National Infrastructure & Enterprise Platforms include PSO FuelWatch (fuel logistics & depot HUD), MCB SmartBank 360 (core banking liquidity & AML console), Sukkur IBA Inclusion Helpdesk (STHP rural candidate screening), SHU MeritForge (scholarship predictor & test simulator), World Bank Group HQ Sovereign Treasury AI & WBG STEP-AI, NexusOmni AI Legal Contract Risk Analyzer, Hyundai SmartDealership 360, and Framing Ideas LLC Proposal Estimator. Explore all tiers at lokeshkumar.me/projects.html.";
    }

    // 9. General Projects / Flagship Systems
    if (hasAny(query, ['project', 'flagship', 'system', 'built', 'portfolio', 'catalog', 'tier'])) {
      return "Lokesh's portfolio is organized into 3 tiers: Tier 1 — 4 Flagship Systems (Agri-IDAS Edge Telemetry, Dhatki-Agri-Intents NLP, Cyber-Extortion Defense Platform, and S-Jeewlani Jewellers web + Android app); Tier 2 — 12 National Infrastructure & Enterprise Platforms (PSO FuelWatch, MCB SmartBank 360, Sukkur IBA Helpdesk, SHU MeritForge, World Bank HQ Treasury AI, NexusOmni, Hyundai SmartDealership 360, Framing Ideas LLC); and Tier 3 — 40+ Auxiliary Open-Source Repositories. Visit lokeshkumar.me/projects.html!";
    }

    // 10. Work Experience & Internships
    if (hasAny(query, ['experience', 'intern', 'alkhidmat', 'phc', 'hindu council', 'interns pakistan', 'work history'])) {
      return "Lokesh has completed 3 internships: (1) Summer Intern — Volunteer Management Dept., Alkhidmat Foundation Pakistan (Jun–Aug 2026, 8 weeks, earned Achievement Award, Ref: AKFP/VM/2883); (2) Data, Operations & AI Intern, Pakistan Hindu Council (Mar–May 2026, Python/Pandas pipelines, data anonymization & NLP/RAG); and (3) Web Development Intern, Interns Pakistan (Dec 2024–Jan 2025, HTML/CSS/JS/PHP/WordPress).";
    }

    // 11. Certifications, IEEE, Honors
    if (hasAny(query, ['certif', 'ieee', 'lums', 'pepsico', 'google', 'ibm', 'deeplearning', 'michigan', 'award', 'honor', 'nestgen', 'quizoff', 'course'])) {
      return "Lokesh is an IEEE Student Member (#99402233, Karachi Section) and IEEE Computer Society Member (2026), with 13+ verified certifications & awards: LUMSx & PepsiCo Roshan Kal Academy (Business Communication & AI for Professionals, Oct 2026), Alkhidmat Achievement Award (Aug 2026), University of Michigan Python, Google Foundations of Cybersecurity (ID: 3NZWPQQJBMQ5), Google Agile Essentials Specialization, IBM Software Engineering, DeepLearning.AI AI For Everyone, World Bank MSME Finance, NESTGEN 2026, and National Talent Award.";
    }

    // 12. Recommendations & Testimonials
    if (hasAny(query, ['recommend', 'testimonial', 'endorse', 'talpur', 'magsi', 'shahzaib', 'professor', 'supervisor'])) {
      return "Lokesh holds official recommendations from Prof. Dr. Mir Sajjad Hussain Talpur (Director ITC, SAU Tandojam — noting his 3.65 third-year GPA & 'technical maturity well beyond typical undergraduate standards'), Dr. Arif Hussain Magsi (Academic Coordinator, SAU — praising his end-to-end SDLC & Play Store launch of S-Jeewlani Jewellers), Shewa Ram Suthar (Program Manager Sindh, SPO — official NPO support letter), and Shahzaib Khan (Founder, Interns Pakistan). Read them at lokeshkumar.me/testimonials.html.";
    }

    // 13. Technical Skills
    if (hasAny(query, ['python', 'skill', 'stack', 'language', 'tech', 'framework', 'cloud', 'react', 'next'])) {
      return "Lokesh's core stack spans Python (Pandas, NumPy, NetworkX, Matplotlib, Streamlit, NLP/RAG, custom BPE, INT8 edge quantization, Hugging Face Datasets), JavaScript ES6+ / TypeScript (Next.js 15, React, Chart.js, Folium/Leaflet GIS, WebSockets), SQL, Embedded IoT (ESP32-S3, LoRa 868 MHz, SQLite ring-buffers, OSRM routing), and Cloud/DevOps (Vercel, Netlify, GCP, Docker, Git/GitHub).";
    }

    // 14. Education & Academic Record
    if (hasAny(query, ['education', 'college', 'university', 'sau', 'gpa', 'cgpa', 'marks', 'hsc', 'ssc', 'degree'])) {
      return "Lokesh is a Final-Year BS Software Engineering student at Sindh Agriculture University (SAU), Tando Jam (expected Dec 2026; CGPA 3.00 / 4.0, with 3.65 GPA in advanced third-year engineering coursework). Pre-university: BISE Mirpurkhas HSC-II Pre-Medical — 1036 / 1100 (94.18%, Grade A-1 from Govt. Degree College Mithi) and SSC-II — 611 / 850 (71.88%, Grade A).";
    }

    // 15. Contact, Availability, Resume
    if (hasAny(query, ['contact', 'email', 'phone', 'whatsapp', 'hire', 'job', 'available', 'resume', 'cv', 'linkedin', 'github'])) {
      return "Lokesh is open to international graduate research admissions / MS fellowships, research collaborations, internships, and full-time Software Engineering, Data, IoT, or Applied AI roles. Email: lokeshsoni653@gmail.com | Phone/WhatsApp: 0303-3021048 | ORCID: 0009-0006-6510-6393 | Resume & profiles: lokeshkumar.me/contact.html.";
    }

    // Default response
    return "Lokesh Kumar (ORCID: 0009-0006-6510-6393 | IEEE Student Member #99402233) is a Software Engineering Researcher & Lead Systems Architect at Sindh Agriculture University (SAU), Tando Jam. Ask me about his 4 Flagship Systems, 4 CERN Zenodo DOIs, Hugging Face Dhatki dataset, Minute Mirror op-ed, national platforms (PSO, MCB, World Bank), internships, or contact details!";
  }

  function openChat() {
    isOpen = true;
    if (panel) {
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
    }
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (icon) icon.textContent = '✕';

    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(function() { if (input) input.focus(); });
    } else {
      setTimeout(function() { if (input) input.focus(); }, 50);
    }

    if (messages && messages.children.length === 0) {
      addMessage(GREETING, 'bot');
    }
  }

  function closeChat() {
    isOpen = false;
    if (panel) {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
    }
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (icon) icon.textContent = '💬';
  }

  function handleToggleClick(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    isOpen ? closeChat() : openChat();
  }

  if (toggle) toggle.addEventListener('click', handleToggleClick);

  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      closeChat();
    });
  }

  document.addEventListener('click', function(e) {
    if (isOpen && panel && toggle && !panel.contains(e.target) && !toggle.contains(e.target)) {
      closeChat();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isOpen) closeChat();
  });

  function sendMessage(text) {
    text = (text || (input ? input.value : '') || '').trim();
    if (!text || isLoading) return;
    if (input) input.value = '';
    hideChips();

    addMessage(text, 'user');
    setLoading(true);

    var recentHistory = history.slice(-10);
    var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timeoutId = controller ? setTimeout(function() { controller.abort(); }, 6000) : null;

    fetch(CHAT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: recentHistory }),
      signal: controller ? controller.signal : undefined
    })
    .then(function(res) {
      if (timeoutId) clearTimeout(timeoutId);
      if (res.status === 429) {
        return res.json().then(function(d) { return { answer: d.error || "Hourly limit reached. Please email lokeshsoni653@gmail.com!" }; });
      }
      if (!res.ok) throw new Error('API HTTP error ' + res.status);
      return res.json();
    })
    .then(function(data) {
      setLoading(false);
      var answer = (data && data.answer) ? data.answer : getLocalKnowledgeAnswer(text);
      addMessage(answer, 'bot');
      history.push({ role: 'user', text: text });
      history.push({ role: 'bot',  text: answer });
      if (history.length > 20) history = history.slice(-20);
    })
    .catch(function() {
      if (timeoutId) clearTimeout(timeoutId);
      setLoading(false);
      var fallbackAnswer = getLocalKnowledgeAnswer(text);
      addMessage(fallbackAnswer, 'bot');
      history.push({ role: 'user', text: text });
      history.push({ role: 'bot',  text: fallbackAnswer });
      if (history.length > 20) history = history.slice(-20);
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', function(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      sendMessage();
    });
  }

  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }

  if (chips) {
    chips.querySelectorAll('.lk-chip').forEach(function(chip) {
      chip.addEventListener('click', function(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        var q = this.getAttribute('data-q');
        if (q) { openChat(); sendMessage(q); }
      });
    });
  }
})();
