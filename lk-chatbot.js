/* Lokesh Kumar Portfolio — Unified AI Chatbot Engine (v2026_v4) */
(function() {
  var CHAT_API_URL = 'https://lokesh-portfolio-bot.vercel.app/api/chat';
  var GREETING = "Hi! I'm Lokesh's AI assistant. Ask me about his 5 Flagship Engineering Systems, 4 CERN Zenodo DOIs, Hugging Face Dhatki NLP corpus, 5 independent concept simulations, Minute Mirror op-ed, or 16 verified credentials! 🚀";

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
      return "Lokesh's op-ed 'Why Fuel Cuts Rarely Reach the Kitchen Table' was published in Minute Mirror on December 2, 2026 (minutemirror.com.pk/why-fuel-cuts-rarely-reach-the-kitchen-table-668344/). Categorized strictly as national press public commentary (separate from academic preprints), it analyzes Pakistan's asymmetric fuel-to-freight price ratchet and proposes automated bidirectional fare formulas tied to fortnightly petroleum notifications. See lokeshkumar.me/research.html#public-commentary.";
    }

    // 2. The Broken Ladder / AI Fault Line
    if (hasAny(query, ['broken ladder', 'fault line', 'aifaultline', 'feudalism', 'whitepaper', 'labor', 'entry-level', '23959078', '23959079'])) {
      return "'The Broken Ladder: Generative AI, Digital Feudalism, and the Structural Collapse of Entry-Level Tech Employment for Global South Graduates' (Nov 2026, v1 DOI: 10.5281/zenodo.23959079 | Zenodo Concept DOI: 10.5281/zenodo.23959078) is an open-access socio-technical whitepaper archived on CERN Zenodo and indexed in the open-research tracker AI Fault Line (aifaultline.com). It proposes a 4-pillar sovereign AI workforce and education policy framework.";
    }

    // 3. Dhatki NLP / Hugging Face Dataset / Latency
    if (hasAny(query, ['dhatki', 'hugging face', 'huggingface', 'nlp', 'dialect', 'bpe', 'corpus', 'dataset', 'latency', '14.2', '0.0034'])) {
      return "Lokesh authored 'Benchmarking Intent Classification in Extremely Low-Resource Indo-Aryan Dialects: An Empirical Study on Dhatki Agricultural Telemetry' (CERN Zenodo Preprint, DOI: 10.5281/zenodo.23958454) and open-sourced the first 1,000-utterance MIT-licensed Parquet corpus on Hugging Face (lokeshsonara/dhatki-agri-intents). His dual-path edge architecture pairs a 0.0034 ms deterministic lexical/phonetic baseline router (used in the SAU-MUET IDAS voice co-pilot) with a custom vernacular BPE + INT8 quantized DistilBERT neural classifier achieving 89.4% Micro-F1 at 14.2 ms edge CPU inference latency.";
    }

    // 4. Agri-IDAS / Edge IoT / TechRxiv / EPICS / 13-Step Audit
    if (hasAny(query, ['agri-idas', 'agriidas', 'idas', 'lora', 'iot', 'telemetry', 'techrxiv', 'epics', 'grant', 'audit', 'osrm', 'chowdhry'])) {
      return "Agri-IDAS (agri-idas.tech) is Lokesh's flagship cyber-physical arid agritech system. Its CERN Zenodo Technical Report (DOI: 10.5281/zenodo.23970079) documents ESP32-S3/STM32 nodes, 868 MHz LoRa (5.2 km), solar MPPT, and SQLite ring-buffers delivering 99.4% telemetry integrity across 12-hour blackouts and 38.6% water savings at 48°C. A joint SAU-MUET preprint with Prof. Dr. Bhawani Shankar Chowdhry (field-partnered with SPO) rectified a 17.07% OSRM routing error (p=0.0017) with 0.0034 ms lexical Dhatki routing and 747.92 ms voice turnaround (<1.0 s ISO 26262), backed by an EPICS in IEEE $9,175 grant dossier and a 13-Step Literature Audit Dossier.";
    }

    // 5. Predatory Debt Policy Brief / Cyber-Extortion / APK Forensics / SPO
    if (hasAny(query, ['predatory', 'extortion', 'suicide', 'policy brief', 'blackmail', 'shewa', 'spo', 'fia', 'apk', 'forensic', 'cyber'])) {
      return "Co-authored with Shewa Ram Suthar (Program Manager Sindh, SPO), 'Do States Eat Their Own? Predatory Debt, Digital Blackmail & Thar's Suicide Crisis' (CERN Zenodo Policy Brief, DOI: 10.5281/zenodo.23955391) pairs static Android APK permission forensics of unlicensed mobile loan apps with a three-tiered FIA cybercrime enforcement, SECP regulatory, and community mental health strategy.";
    }

    // 6. General Research, Publications, DOIs, ORCID, Google Scholar
    if (hasAny(query, ['research', 'paper', 'publication', 'zenodo', 'doi', 'scholar', 'orcid', 'preprint', 'bibtex'])) {
      return "Lokesh has 4 peer-citable open-access records on the CERN Zenodo Open Research Archive with persistent DataCite DOIs (2026): (1) Agri-IDAS Edge Telemetry Technical Report (10.5281/zenodo.23970079), (2) Dhatki Low-Resource NLP Preprint (10.5281/zenodo.23958454 + Hugging Face dataset), (3) The Broken Ladder Whitepaper (v1 DOI: 10.5281/zenodo.23959079 / Concept DOI: 10.5281/zenodo.23959078, indexed in the open-research tracker AI Fault Line), and (4) Thar Predatory Debt Policy Brief with Shewa Ram Suthar (10.5281/zenodo.23955391), plus a joint SAU-MUET Agri-Logistics IDAS preprint and a Minute Mirror op-ed. ORCID: 0009-0006-6510-6393 | Full dossier: lokeshkumar.me/research.html.";
    }

    // 7. S-Jeewlani Jewellers & NexusOmni
    if (hasAny(query, ['jeewlani', 'gold', 'sarafa', 'jewel', 'bullion', 'nexusomni', 'nexus', 'legal', 'contract'])) {
      return "Among Lokesh's 5 real Tier-1 Flagship Systems are S-Jeewlani Jewellers (sjeewlanijewellers.com + Android app on Google Play Store — a Next.js 15/React commercial bullion platform with automated Sindh Sarafa live gold rate sync, transparent pricing calculator, and WhatsApp alerts) and NexusOmni (nexus-omni-tdue.vercel.app — an AI legal contract clause extraction & 0-100 liability risk scoring engine).";
    }

    // 8. General Projects / Flagship Systems (checked before simulation-only branch so "flagship systems and simulations?" returns full 2-tier answer)
    if (hasAny(query, ['flagship', 'project', 'built', 'portfolio', 'catalog', 'tier'])) {
      return "Lokesh organizes his engineering portfolio into 2 verified tiers: Tier 1 — 5 Real Flagship Production & Research Systems (Agri-IDAS Edge Telemetry, Dhatki-Agri-Intents NLP Corpus & Pipeline, Cyber-Extortion Defense APK Forensics, S-Jeewlani Jewellers Web + Google Play Store Android App, and NexusOmni AI Legal Risk Engine); and Tier 2 — 5 self-initiated Independent Concept Prototypes & Simulations (Sentinel Cyber SOC, Power Grid SCADA, Agri-Logistics IDAS Cloud, FuelWatch, and SmartBank 360 — NOT official corporate client work). Explore both tiers at lokeshkumar.me/projects.html (or lokeshkumar.me/projects.html#simulations).";
    }

    // 9. Specific Independent Concept Prototypes & Simulations (Tier 2)
    if (hasAny(query, ['simulation', 'prototype', 'sentinel', 'soc', 'scada', 'power grid', 'fuelwatch', 'smartbank'])) {
      return "Alongside his 5 real Flagship Systems, Lokesh showcases 5 clearly labeled self-initiated Independent Concept Prototypes & Simulations (NOT official corporate client work): (1) Sentinel Cyber SOC (telecom security operations & RBAC/ISO 27001 simulation), (2) Power Grid SCADA (transmission load dispatch & 50 Hz frequency balancing simulation), (3) Agri-Logistics IDAS Cloud (NetworkX/Folium multi-stop agricultural routing prototype), (4) FuelWatch (downstream fuel logistics & depot inventory HUD simulation), and (5) SmartBank 360 (branch liquidity & rule-based AML velocity monitoring simulation). See lokeshkumar.me/projects.html#simulations.";
    }

    // 10. Work Experience & Internships
    if (hasAny(query, ['experience', 'intern', 'alkhidmat', 'phc', 'hindu council', 'interns pakistan', 'work history'])) {
      return "Lokesh has completed 3 internships: (1) Summer Intern — Volunteer Management Dept., Alkhidmat Foundation Pakistan (Jun–Aug 2026, 8 weeks, earned Achievement Award, Ref: AKFP/VM/2883); (2) Data, Operations & AI Intern, Pakistan Hindu Council (Mar–May 2026, Python/Pandas pipelines, privacy anonymization & NLP/RAG retrieval); and (3) Web Development Intern, Interns Pakistan (Dec 2024–Jan 2025, front-end sprint delivery rated above expectations).";
    }

    // 11. Certifications, IEEE, Honors (16 Verified Credentials)
    if (hasAny(query, ['certif', 'ieee', 'lums', 'pepsico', 'google', 'ibm', 'deeplearning', 'michigan', 'award', 'honor', 'nestgen', 'quizoff', 'course', 'credential'])) {
      return "Lokesh holds 16 verified credentials & honors across 8+ global institutions: IEEE Student Member (#99402233, Karachi Section), IEEE Computer Society Member (2026), LUMSx & PepsiCo Roshan Kal Academy (Business Communication & AI for Professionals, Oct 2026), Alkhidmat Achievement Award (Aug 2026), IEEE Karachi Section SAC Talk Series, University of Michigan Python, Google Foundations of Cybersecurity (ID: 3NZWPQQJBMQ5), Google Agile Essentials Specialization, IBM Software Engineering, DeepLearning.AI AI For Everyone, World Bank MSME Finance, Nestlé NESTGEN 2026 (16-Module Suite), QuizOff 2026, National Talent Award, DigiSkills KFP, Interns Pakistan, and SAU STEP.";
    }

    // 12. Recommendations & Testimonials
    if (hasAny(query, ['recommend', 'testimonial', 'endorse', 'talpur', 'magsi', 'shahzaib', 'professor', 'supervisor'])) {
      return "Lokesh holds official recommendations from Prof. Dr. Mir Sajjad Hussain Talpur (Director ITC, SAU Tandojam — noting his 3.65 third-year GPA & 'technical maturity well beyond typical undergraduate standards'), Dr. Arif Hussain Magsi (Academic Coordinator, SAU — praising his end-to-end SDLC & Google Play Store launch of S-Jeewlani Jewellers), Shewa Ram Suthar (Program Manager Sindh, SPO — official NPO support letter), and Shahzaib Khan (Founder, Interns Pakistan). Read them at lokeshkumar.me/testimonials.html.";
    }

    // 13. Technical Skills & Leadership (WEF 2027)
    if (hasAny(query, ['python', 'skill', 'stack', 'language', 'tech', 'framework', 'cloud', 'react', 'next', 'leadership', 'wef'])) {
      return "Lokesh's WEF 2027-aligned skill profile spans 4 Core Engineering Domains plus Technical Leadership: (1) AI, Low-Resource NLP & Agentic Systems (Python, Hugging Face, custom BPE, INT8 quantization, DistilBERT, RAG, Gemini API); (2) Cybersecurity, Privacy & APK Forensics (Android static permission auditing, data anonymization, threat modeling, Google Cybersecurity); (3) Edge IoT & Geospatial Systems (ESP32-S3, 868 MHz LoRa, Solar MPPT, SQLite ring-buffers, OSRM routing, NetworkX, Folium/Leaflet GIS, InfluxDB); (4) Full-Stack & Cloud Engineering (Next.js 15, React, TypeScript, SQL, Android Play Store SDLC, Vercel, Docker, Git); plus Lead Systems Architecture & stakeholder leadership across SAU, MUET, SPO, and Alkhidmat. See lokeshkumar.me/skills.html.";
    }

    // 14. Education & Academic Record (Expected July 2027)
    if (hasAny(query, ['education', 'college', 'university', 'sau', 'gpa', 'cgpa', 'marks', 'hsc', 'ssc', 'degree', 'graduat'])) {
      return "Lokesh is a Final-Year BS Software Engineering student at Sindh Agriculture University (SAU), Tando Jam (Expected Graduation: July 2027; CGPA 3.00 / 4.0, with 3.65 GPA in advanced third-year engineering coursework: Formal Methods, Software Architecture, Information Security, AI & ML). Pre-university: BISE Mirpurkhas HSC-II Pre-Medical — 1,036 / 1,100 (94.18%, Grade A-1 from Govt. Degree College Mithi) and SSC-II — 611 / 850 (71.88%, Grade A).";
    }

    // 15. Contact, Availability, Resume
    if (hasAny(query, ['contact', 'email', 'phone', 'whatsapp', 'hire', 'job', 'available', 'resume', 'cv', 'linkedin', 'github'])) {
      return "Lokesh is open to international MSc research fellowships, research collaborations, internships, and software engineering roles in AI/NLP, Edge IoT, Cybersecurity, and Data Systems upon BS completion (July 2027). Email: lokeshsoni653@gmail.com | Phone/WhatsApp: 0303-3021048 | ORCID: 0009-0006-6510-6393 | Redacted Public CV PDF & contact form: lokeshkumar.me/contact.html.";
    }

    // Default response
    return "Lokesh Kumar (ORCID: 0009-0006-6510-6393 | IEEE Student Member #99402233) is a Software Engineering Researcher & Lead Systems Architect at Sindh Agriculture University (SAU), Tando Jam (Expected Graduation: July 2027). Ask me about his 5 Flagship Systems, 4 CERN Zenodo DOIs, Hugging Face Dhatki corpus, 5 independent concept simulations, Minute Mirror op-ed, 16 verified credentials, or contact details!";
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
