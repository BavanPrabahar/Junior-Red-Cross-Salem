/* ==========================================================================
   Ask JRC — question search over this website's own content.
   • Keyword search works instantly, with nothing to download.
   • "AI search" loads a multilingual sentence-embedding model from Hugging Face
     (Xenova/multilingual-e5-small, ~118 MB once, then cached by the browser) and
     runs it on the visitor's device with Transformers.js. It understands
     English and Tamil questions and finds the closest answer by meaning.
   • Answers always come from the site's checked content — nothing is generated.
   ========================================================================== */
(function () {
  "use strict";
  var J = window.JRC;
  if (!J) return;

  var MODEL = "Xenova/multilingual-e5-small";
  var LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6";
  var PREF = "jrc-ask-ai";
  var CACHE_KEY = "jrc-ask-index";

  var S = {
    en: {
      btn: "Ask JRC", title: "Ask JRC", ph: "Ask anything — e.g. what to do for a burn?",
      lead: "Type or speak a question in English or Tamil. Answers come from this website's checked content.",
      tryThese: "Try:", best: "Best answer", more: "Also see", open: "Open", none: "Sorry, I couldn't find that on this website. Try other words, or ask your JRC counsellor.",
      urgent: "If someone is in danger right now, call 108.", call: "Call 108",
      aiOff: "Keyword search", aiOn: "AI search is on — running on your device",
      aiTurnOn: "Turn on AI search", aiSize: "downloads the {model} model from Hugging Face (about 118 MB, only once)",
      aiLoading: "Downloading AI model… {p}%", aiIndex: "Preparing answers… {p}%", aiFail: "AI search could not load (check your internet). Keyword search still works.",
      speak: "Speak your question", listening: "Listening…", listen: "Read aloud",
      types: { firstaid: "First aid", quiz: "Did you know?", day: "Important day", faq: "FAQ", info: "JRC Salem" },
      match: "match", poweredBy: "AI model from Hugging Face · runs privately in your browser",
      examples: ["What to do for a snake bite?", "When is World Red Cross Day?", "How can my school start JRC?", "Who is the JRC convener?", "Nosebleed first aid", "Can students donate blood?"]
    },
    ta: {
      btn: "JRC-யிடம் கேள்", title: "JRC-யிடம் கேளுங்கள்", ph: "எதையும் கேளுங்கள் — எ.கா. தீக்காயத்துக்கு என்ன செய்வது?",
      lead: "ஆங்கிலம் அல்லது தமிழில் கேள்வியைத் தட்டச்சு செய்யுங்கள் அல்லது பேசுங்கள். பதில்கள் இந்த இணையதளத்தின் சரிபார்க்கப்பட்ட தகவல்களிலிருந்து வரும்.",
      tryThese: "முயலுங்கள்:", best: "சிறந்த பதில்", more: "இவற்றையும் பாருங்கள்", open: "திற", none: "மன்னிக்கவும், இந்த இணையதளத்தில் அது கிடைக்கவில்லை. வேறு சொற்களில் கேளுங்கள் அல்லது உங்கள் JRC ஆலோசகரிடம் கேளுங்கள்.",
      urgent: "யாராவது இப்போது ஆபத்தில் இருந்தால், 108 அழையுங்கள்.", call: "108 அழை",
      aiOff: "சொல் தேடல்", aiOn: "AI தேடல் இயக்கத்தில் — உங்கள் சாதனத்திலேயே இயங்குகிறது",
      aiTurnOn: "AI தேடலை இயக்கு", aiSize: "Hugging Face-இலிருந்து {model} மாதிரியைப் பதிவிறக்கும் (சுமார் 118 MB, ஒருமுறை மட்டும்)",
      aiLoading: "AI மாதிரி பதிவிறக்கம்… {p}%", aiIndex: "பதில்களைத் தயார் செய்கிறது… {p}%", aiFail: "AI தேடலை ஏற்ற முடியவில்லை (இணையத்தைச் சரிபாருங்கள்). சொல் தேடல் வேலை செய்யும்.",
      speak: "கேள்வியைப் பேசுங்கள்", listening: "கேட்கிறது…", listen: "படித்துக் காட்டு",
      types: { firstaid: "முதலுதவி", quiz: "தெரியுமா?", day: "முக்கிய நாள்", faq: "கேள்வி-பதில்", info: "JRC சேலம்" },
      match: "பொருத்தம்", poweredBy: "Hugging Face AI மாதிரி · உங்கள் உலாவியிலேயே தனிப்பட்ட முறையில் இயங்குகிறது",
      examples: ["பாம்பு கடித்தால் என்ன செய்வது?", "உலக செஞ்சிலுவை தினம் எப்போது?", "எங்கள் பள்ளியில் JRC தொடங்குவது எப்படி?", "JRC ஒருங்கிணைப்பாளர் யார்?", "மூக்கில் இரத்தம் வந்தால்", "மாணவர்கள் இரத்த தானம் செய்யலாமா?"]
    }
  };
  function L() { return S[J.lang] || S.en; }
  function fmt(s, v) { Object.keys(v || {}).forEach(function (k) { s = s.split("{" + k + "}").join(v[k]); }); return s; }

  /* ---------------- data loading ---------------- */
  function loadScript(src) {
    return new Promise(function (res) {
      if (document.querySelector('script[src="' + src + '"]')) return res();
      var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = res; document.head.appendChild(s);
    });
  }
  function loadData() {
    var need = [];
    if (!window.FIRST_AID) need.push("assets/js/data-firstaid.js");
    if (!window.QUIZ) need.push("assets/js/data-quiz.js");
    if (!window.DAYS) need.push("assets/js/data-days.js");
    return Promise.all(need.map(loadScript));
  }

  /* ---------------- documents ---------------- */
  var TA = (window.I18N && window.I18N.ta) || {};
  function strip(h) { return String(h || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&"); }
  var docs = null;

  function buildDocs() {
    var SITE = window.SITE || {}, out = [];
    function add(d) { d.i = out.length; out.push(d); }

    (window.FIRST_AID || []).forEach(function (f) {
      add({ type: "firstaid", url: "first-aid.html#" + f.id, icon: f.icon, urgent: f.cat === "critical" || ["snakebite", "burns", "electric", "drowning", "poison", "heat", "bleeding"].indexOf(f.id) >= 0,
        title: f.title, steps: f.steps, call: f.call,
        body: { en: f.summary.en + " " + f.steps.map(function (s) { return s.en; }).join(" ") + " " + f.call.en,
                ta: f.summary.ta + " " + f.steps.map(function (s) { return s.ta; }).join(" ") + " " + f.call.ta } });
    });
    (window.QUIZ || []).forEach(function (q) {
      var a = q.o[q.a];
      add({ type: "quiz", url: "learn.html#quiz", icon: "help", title: q.q,
        answer: a, body: { en: a.en + ". " + q.e.en, ta: a.ta + ". " + q.e.ta } });
    });
    var U = window.DAYS_UTIL;
    (window.DAYS || []).forEach(function (d) {
      var dt = U ? U.next(d) : null;
      add({ type: "day", url: "calendar.html#" + d.id, icon: d.icon, title: d.name, date: dt,
        body: { en: (d.m ? "Every year on " + d.d + " " + J.MONTHS.en[d.m - 1] + ". " : "") + d.why.en + " Ideas: " + d.ideas.map(function (x) { return x.en; }).join(" "),
                ta: (d.m ? "ஒவ்வோர் ஆண்டும் " + J.MONTHS.ta[d.m - 1] + " " + d.d + ". " : "") + d.why.ta + " யோசனைகள்: " + d.ideas.map(function (x) { return x.ta; }).join(" ") } });
    });

    var FAQ_EN = [
      ["Who can join the Junior Red Cross?", "Students up to Class 12, or below 18 years of age, in a school that has a JRC unit. College students aged 18 to 30 can join the Youth Red Cross."],
      ["Is there a membership fee?", "Yes, a small annual fee for members and for the school. The amount is decided by the state branch and the education department. Most of the members' fee stays with the school unit for its own activities."],
      ["My school has no JRC unit. What can I do?", "Ask your headmaster to contact the JRC Convener, Salem or the IRCS Salem District Branch. The Schools tab on the Join page lists the steps."],
      ["Can JRC students donate blood?", "No — blood donors must be at least 18. Juniors help by spreading awareness, motivating adults and assisting at donation camps with their counsellor."],
      ["What is the difference between JRC and YRC?", "The Junior Red Cross (JRC) is for school students; the Youth Red Cross (YRC) is for college students aged 18 to 30. Both are wings of the Indian Red Cross Society."],
      ["Do members get certificates?", "Active members can receive participation certificates, awards for the best Juniors, and medals for health, disaster management and fire drill activities."],
      ["Can our unit use the red cross on banners and T-shirts?", "Only as the IRCS rules allow: a small, plain red cross on white with your unit's name — never altered, decorated or used on things for sale. Check with the district branch first."],
      ["Is this the official website of the Indian Red Cross Society?", "This website supports JRC units in Salem district. For official circulars and notices, contact the IRCS Salem District Branch or visit ircstnb.org."]
    ];
    FAQ_EN.forEach(function (f, k) {
      var n = k + 1;
      add({ type: "faq", url: "join.html#faq", icon: "help", title: { en: f[0], ta: TA["faq.q" + n] || f[0] }, body: { en: f[1], ta: TA["faq.a" + n] || f[1] } });
    });

    var c = SITE.convener || {}, d = SITE.districtBranch || {}, s = SITE.stateBranch || {};
    var phone = (c.phones || [])[0];
    add({ type: "info", url: "index.html#contact", icon: "user", tel: phone,
      title: { en: "Who is the JRC Convener of Salem? Contact JRC Salem", ta: "சேலம் JRC ஒருங்கிணைப்பாளர் யார்? JRC சேலம் தொடர்பு" },
      body: { en: (c.name ? c.name.en : "") + " — " + (c.role ? c.role.en : "") + ", " + (c.org ? c.org.en : "") + (phone ? ". Phone: " + J.fmtPhone(phone) : "") + ". Contact him for JRC units, camps, training and any JRC matter in Salem district.",
              ta: (c.name ? c.name.ta : "") + " — " + (c.role ? c.role.ta : "") + ", " + (c.org ? c.org.ta : "") + (phone ? ". தொலைபேசி: " + J.fmtPhone(phone) : "") + ". JRC அலகுகள், முகாம்கள், பயிற்சி, சேலம் மாவட்ட JRC தொடர்பான எதற்கும் தொடர்பு கொள்ளுங்கள்." } });
    add({ type: "info", url: "index.html#contact", icon: "home", tel: (d.phones || [])[0],
      title: { en: "Indian Red Cross Society, Salem District Branch — office address and phone", ta: "இந்திய செஞ்சிலுவைச் சங்கம், சேலம் மாவட்டக் கிளை — முகவரி, தொலைபேசி" },
      body: { en: (d.address ? d.address.en : "") + ". Phone: " + (d.phones || []).map(J.fmtPhone).join(", ") + ". E-mail: " + (d.emails || []).join(", ") + ". The District Collector is president of the district branch, which registers school JRC units.",
              ta: (d.address ? d.address.ta : "") + ". தொலைபேசி: " + (d.phones || []).map(J.fmtPhone).join(", ") + ". மின்னஞ்சல்: " + (d.emails || []).join(", ") + ". மாவட்ட ஆட்சியர் மாவட்டக் கிளையின் தலைவர்; பள்ளி JRC அலகுகளை இது பதிவு செய்கிறது." } });
    add({ type: "info", url: "index.html#contact", icon: "flag", tel: (s.phones || [])[0],
      title: { en: "Indian Red Cross Society, Tamil Nadu Branch (Chennai) — contact", ta: "இந்திய செஞ்சிலுவைச் சங்கம், தமிழ்நாடு கிளை (சென்னை) — தொடர்பு" },
      body: { en: (s.address ? s.address.en : "") + ". Phone: " + (s.phones || []).map(J.fmtPhone).join(", ") + ". " + (s.hours ? s.hours.en : ""), ta: (s.address ? s.address.ta : "") + ". தொலைபேசி: " + (s.phones || []).map(J.fmtPhone).join(", ") + ". " + (s.hours ? s.hours.ta : "") } });
    add({ type: "info", url: "first-aid.html", icon: "phone", tel: "108", urgent: true,
      title: { en: "Emergency phone numbers in Salem — ambulance, police, fire", ta: "சேலம் அவசர உதவி எண்கள் — ஆம்புலன்ஸ், காவல், தீயணைப்பு" },
      body: { en: (SITE.helplines || []).map(function (h) { return h.num + " " + h.label.en; }).join(". "), ta: (SITE.helplines || []).map(function (h) { return h.num + " " + h.label.ta; }).join(". ") } });
    add({ type: "info", url: "join.html#students", icon: "user",
      title: { en: "How can a student join JRC?", ta: "மாணவர் JRC-இல் சேருவது எப்படி?" },
      body: { en: "Meet your school's JRC counsellor, enrol as a member and pay the small annual fee, take the JRC pledge, then learn first aid and join activities, camps and competitions.",
              ta: "உங்கள் பள்ளியின் JRC ஆலோசகரைச் சந்தித்து, சிறிய ஆண்டுக் கட்டணத்துடன் உறுப்பினராகப் பதிவு செய்து, JRC உறுதிமொழி எடுத்து, முதலுதவி கற்று, செயல்பாடுகள், முகாம்கள், போட்டிகளில் பங்கேற்றுங்கள்." } });
    add({ type: "info", url: "join.html#schools", icon: "school",
      title: { en: "How can a school start a JRC unit?", ta: "பள்ளியில் JRC அலகைத் தொடங்குவது எப்படி?" },
      body: { en: "The head of school nominates a teacher as counsellor, gets the application form from the JRC Convener or the IRCS Salem District Branch, pays the institutional fee, and enrols groups of 20 to 50 students.",
              ta: "பள்ளித் தலைமை ஓர் ஆசிரியரை ஆலோசகராக நியமித்து, JRC ஒருங்கிணைப்பாளர் அல்லது இ.செ.ச. சேலம் மாவட்டக் கிளையிடம் விண்ணப்பப் படிவம் பெற்று, நிறுவனக் கட்டணம் செலுத்தி, 20–50 மாணவர்கள் கொண்ட குழுக்களைச் சேர்க்கலாம்." } });
    add({ type: "info", url: "about.html#pledge", icon: "award",
      title: { en: "What is the JRC pledge and motto?", ta: "JRC உறுதிமொழியும் குறிக்கோளும் என்ன?" },
      body: { en: "The motto is “I Serve”. " + (window.JRC_PLEDGE ? window.JRC_PLEDGE.en.replace("{name}", "[name]") : ""), ta: "குறிக்கோள் “I Serve” (நான் சேவை செய்கிறேன்). " + (window.JRC_PLEDGE ? window.JRC_PLEDGE.ta.replace("{name}", "…") : "") } });
    add({ type: "info", url: "about.html#principles", icon: "heart",
      title: { en: "The seven Fundamental Principles of the Red Cross", ta: "செஞ்சிலுவையின் ஏழு அடிப்படைக் கோட்பாடுகள்" },
      body: { en: "Humanity, Impartiality, Neutrality, Independence, Voluntary Service, Unity and Universality — proclaimed in Vienna in 1965.", ta: "மனிதநேயம், பாரபட்சமின்மை, நடுநிலைமை, தன்னாட்சி, தன்னார்வ சேவை, ஒற்றுமை, உலகளாவிய தன்மை — 1965-இல் வியன்னாவில் அறிவிக்கப்பட்டவை." } });
    add({ type: "info", url: "about.html#history", icon: "book",
      title: { en: "History of the Red Cross and the Junior Red Cross", ta: "செஞ்சிலுவை, இளம் செஞ்சிலுவைச் சங்க வரலாறு" },
      body: { en: "Henry Dunant saw the wounded at Solferino in 1859; the Red Cross began in Geneva in 1863. School children joined in Quebec, Canada in 1914. The Indian Red Cross Society was founded in 1920, India's first junior unit came in Punjab in 1926, and JRC started in Tamil Nadu in 1953.",
              ta: "1859-இல் சால்ஃபெரினோவில் காயமடைந்தோரை ஹென்றி டூனான்ட் கண்டார்; 1863-இல் ஜெனீவாவில் செஞ்சிலுவை தொடங்கியது. 1914-இல் கனடாவின் கியூபெக்கில் பள்ளிக் குழந்தைகள் இணைந்தனர். இந்திய செஞ்சிலுவைச் சங்கம் 1920-இல் நிறுவப்பட்டது; இந்தியாவின் முதல் இளையோர் அலகு 1926-இல் பஞ்சாபில்; தமிழ்நாட்டில் JRC 1953-இல் தொடங்கியது." } });
    add({ type: "info", url: "about.html#emblem", icon: "shield",
      title: { en: "Rules for using the red cross emblem", ta: "செஞ்சிலுவைச் சின்னத்தைப் பயன்படுத்தும் விதிகள்" },
      body: { en: "The red cross is a protective symbol, not a sign for hospitals, clinics or pharmacies. Always plain red on white, never changed, 3D or decorative. In India it is protected by the Geneva Conventions Act, 1960.",
              ta: "செஞ்சிலுவை பாதுகாப்புச் சின்னம்; மருத்துவமனை, கிளினிக், மருந்துக்கடைச் சின்னம் அல்ல. எப்போதும் வெள்ளையில் சாதாரணச் சிவப்பு; மாற்றமோ, 3D-யோ, அலங்காரமோ கூடாது. இந்தியாவில் ஜெனீவா உடன்படிக்கைகள் சட்டம், 1960 இதைப் பாதுகாக்கிறது." } });
    add({ type: "info", url: "learn.html#blood", icon: "droplet",
      title: { en: "Who can donate blood? Blood groups and donation rules", ta: "யார் இரத்த தானம் செய்யலாம்? இரத்த வகைகள், விதிகள்" },
      body: { en: "Healthy adults aged 18–65 weighing at least 45 kg can donate in India; men every 3 months, women every 4 months. O negative is the universal red cell donor, AB positive the universal recipient. Use the blood group explorer.",
              ta: "இந்தியாவில் 18–65 வயதுடைய, குறைந்தது 45 கிலோ எடையுள்ள ஆரோக்கியமான பெரியவர்கள் தானம் செய்யலாம்; ஆண்கள் 3 மாதத்துக்கு ஒருமுறை, பெண்கள் 4 மாதத்துக்கு ஒருமுறை. O நெகட்டிவ் அனைவருக்கும் கொடுக்கக்கூடியது, AB பாசிட்டிவ் அனைவரிடமும் பெறக்கூடியது." } });
    add({ type: "info", url: "learn.html#handwash", icon: "soap",
      title: { en: "How to wash hands properly — handwash steps and timer", ta: "சரியாகக் கை கழுவுவது எப்படி — படிகளும் டைமரும்" },
      body: { en: "Wet hands and apply soap, rub palms, backs of hands, between fingers, backs of fingers, thumbs, fingertips and nails, wrists, then rinse and dry — about 40 seconds.", ta: "கைகளை நனைத்து சோப்பு போட்டு, உள்ளங்கை, புறங்கை, விரல் இடுக்கு, விரல்களின் பின்புறம், கட்டைவிரல், நகம், மணிக்கட்டு தேய்த்து, கழுவி உலர்த்துங்கள் — சுமார் 40 விநாடிகள்." } });
    add({ type: "info", url: "learn.html#gobag", icon: "backpack",
      title: { en: "What to pack in an emergency bag for floods and disasters", ta: "வெள்ளம், பேரிடருக்கான அவசரப் பையில் என்ன வைக்க வேண்டும்" },
      body: { en: "Drinking water, dry food, first aid kit and medicines, torch and batteries, phone and power bank, documents in a waterproof bag, whistle, some cash, spare clothes, soap and masks, ORS and a battery radio.", ta: "குடிநீர், உலர் உணவு, முதலுதவிப் பெட்டி, மருந்துகள், டார்ச், பேட்டரிகள், கைபேசி, பவர் பேங்க், நீர்புகாப் பையில் ஆவணங்கள், விசில், பணம், மாற்று உடை, சோப்பு, முகக்கவசம், ORS, பேட்டரி ரேடியோ." } });
    add({ type: "info", url: "first-aid.html#cpr", icon: "heart-pulse", urgent: true,
      title: { en: "CPR rhythm trainer — how fast and deep to push", ta: "CPR தாளப் பயிற்சி — எவ்வளவு வேகம், ஆழம்" },
      body: { en: "Push hard and fast in the centre of the chest: 100 to 120 compressions a minute, about 5–6 cm deep. Practise with the trainer and tap test.", ta: "மார்பின் நடுவில் அழுத்தமாக, வேகமாக: நிமிடத்துக்கு 100–120 அழுத்தங்கள், சுமார் 5–6 செ.மீ. ஆழம். பயிற்சிக் கருவியிலும் தட்டுச் சோதனையிலும் பழகுங்கள்." } });
    return out;
  }

  /* ---------------- keyword search ---------------- */
  var STOP = { the: 1, a: 1, an: 1, is: 1, are: 1, to: 1, of: 1, for: 1, in: 1, on: 1, and: 1, or: 1, what: 1, how: 1, do: 1, does: 1, i: 1, my: 1, can: 1, who: 1, when: 1, with: 1, it: 1, be: 1, if: 1, someone: 1, should: 1, என்ன: 1, எப்படி: 1, எப்போது: 1, யார்: 1 };
  function tokens(q) {
    return q.toLowerCase().split(/[^a-z0-9஀-௿]+/).filter(function (w) { return w && !STOP[w] && (w.length > 1 || /\d/.test(w)); });
  }
  function keywordScores(q) {
    var toks = tokens(q);
    return docs.map(function (d) {
      if (!toks.length) return 0;
      var t = (d.title.en + " " + d.title.ta).toLowerCase(), b = (d.body.en + " " + d.body.ta).toLowerCase(), s = 0;
      toks.forEach(function (w) {
        var stem = w.length > 5 ? w.slice(0, Math.max(4, w.length - 3)) : w; // crude stemming for English & Tamil suffixes
        if (t.indexOf(w) >= 0) s += 3; else if (t.indexOf(stem) >= 0) s += 2;
        if (b.indexOf(w) >= 0) s += 1; else if (b.indexOf(stem) >= 0) s += 0.5;
      });
      return s / (toks.length * 4);
    });
  }

  /* ---------------- AI (Hugging Face Transformers.js) ---------------- */
  var ai = { state: "off", extractor: null, vecs: null, progress: 0 };
  function hashDocs() {
    var str = MODEL + "|" + docs.map(function (d) { return d.title.en + d.body.en + d.title.ta + d.body.ta; }).join("|"), h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function passages(d) {
    return ["passage: " + d.title.en + ". " + d.body.en.slice(0, 700), "passage: " + d.title.ta + ". " + d.body.ta.slice(0, 700)];
  }
  function toB64(f32) { var u8 = new Uint8Array(f32.buffer, f32.byteOffset, f32.byteLength), s = ""; for (var i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }
  function fromB64(b) { var s = atob(b), u8 = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); return new Float32Array(u8.buffer); }

  function startAI() {
    if (ai.state === "loading" || ai.state === "ready") return;
    ai.state = "loading"; ai.progress = 0; renderStatus();
    var files = {};
    import(LIB).then(function (T) {
      T.env.allowLocalModels = false;
      return T.pipeline("feature-extraction", MODEL, {
        dtype: "q8",
        progress_callback: function (p) {
          if (p.status === "progress" && p.total) {
            files[p.file] = [p.loaded, p.total];
            var l = 0, t = 0; Object.keys(files).forEach(function (k) { l += files[k][0]; t += files[k][1]; });
            ai.progress = Math.round(100 * l / t); renderStatus();
          }
        }
      });
    }).then(function (ex) {
      ai.extractor = ex;
      var hash = hashDocs(), cached = null;
      try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { cached = null; }
      if (cached && cached.h === hash) { ai.vecs = fromB64(cached.v); return; }
      return fetch("assets/data/ask-index.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (pre) {
        if (pre && pre.h === hash && pre.n === docs.length * 2) {
          ai.vecs = dequant(pre);
          try { localStorage.setItem(CACHE_KEY, JSON.stringify({ h: hash, v: toB64(ai.vecs) })); } catch (e) { /* storage full */ }
          return;
        }
        return buildIndex(ex, hash);
      });
    }).then(function () {
      ai.state = "ready"; J.store.set(PREF, "on"); renderStatus();
      var inp = document.getElementById("ask-input");
      if (inp && inp.value.trim()) search(inp.value);
    }).catch(function (err) {
      console.warn("Ask JRC: AI search unavailable", err);
      ai.state = "error"; renderStatus();
    });
  }

  /* Embeds every passage on this device (used when the shipped index is out of date). */
  function buildIndex(ex, hash) {
      ai.state = "indexing"; ai.progress = 0; renderStatus();
      var texts = []; docs.forEach(function (d) { texts = texts.concat(passages(d)); });
      var out = new Float32Array(texts.length * 384), i = 0, B = 8;
      function next() {
        if (i >= texts.length) {
          ai.vecs = out;
          try { localStorage.setItem(CACHE_KEY, JSON.stringify({ h: hash, v: toB64(out) })); } catch (e) { /* storage full */ }
          return Promise.resolve();
        }
        var batch = texts.slice(i, i + B);
        return ex(batch, { pooling: "mean", normalize: true }).then(function (t) {
          out.set(t.data, i * 384); i += batch.length;
          ai.progress = Math.round(100 * i / texts.length); renderStatus();
          return new Promise(function (r) { setTimeout(r, 0); }).then(next);
        });
      }
      return next();
  }

  /* Shipped index: int8 values with one scale per vector (keeps the file small). */
  function dequant(pre) {
    var q = new Int8Array(fromB64Bytes(pre.q).buffer), sc = new Float32Array(fromB64Bytes(pre.s).buffer), out = new Float32Array(q.length);
    for (var v = 0; v < pre.n; v++) for (var j = 0; j < 384; j++) out[v * 384 + j] = q[v * 384 + j] * sc[v];
    return out;
  }
  function fromB64Bytes(b) { var s = atob(b), u8 = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); return u8; }
  function exportIndex() {
    var n = ai.vecs.length / 384, q = new Int8Array(ai.vecs.length), sc = new Float32Array(n);
    for (var v = 0; v < n; v++) {
      var m = 0; for (var j = 0; j < 384; j++) m = Math.max(m, Math.abs(ai.vecs[v * 384 + j]));
      sc[v] = m / 127 || 1;
      for (var k = 0; k < 384; k++) q[v * 384 + k] = Math.round(ai.vecs[v * 384 + k] / sc[v]);
    }
    return JSON.stringify({ model: MODEL, h: hashDocs(), n: n, q: toB64(q), s: toB64(sc) });
  }

  function aiScores(q) {
    return ai.extractor(["query: " + q], { pooling: "mean", normalize: true }).then(function (t) {
      var qv = t.data, n = docs.length, scores = new Array(n);
      for (var d = 0; d < n; d++) {
        var best = -1;
        for (var k = 0; k < 2; k++) {
          var off = (d * 2 + k) * 384, s = 0;
          for (var j = 0; j < 384; j++) s += qv[j] * ai.vecs[off + j];
          if (s > best) best = s;
        }
        scores[d] = best;
      }
      return scores;
    });
  }

  /* ---------------- UI ---------------- */
  var dlg, seq = 0, lastResults = null;
  function build() {
    var fab = document.createElement("button");
    fab.type = "button"; fab.className = "ask-fab no-print"; fab.id = "ask-fab";
    fab.innerHTML = J.icon("sparkles") + '<span class="ask-fab-label"></span>';
    document.body.appendChild(fab);

    dlg = document.createElement("dialog");
    dlg.className = "modal ask-dialog"; dlg.id = "ask-dialog"; dlg.setAttribute("aria-labelledby", "ask-title");
    dlg.innerHTML =
      '<div class="modal-head"><h2 id="ask-title">' + J.icon("sparkles") + '<span data-ask="title"></span></h2><button class="icon-btn" type="button" data-close aria-label="Close">' + J.icon("x") + "</button></div>" +
      '<div class="modal-body">' +
      '<form class="ask-form" id="ask-form" autocomplete="off"><label class="search ask-search"><span class="visually-hidden" data-ask="title"></span>' + J.icon("search") +
      '<input id="ask-input" type="search" enterkeyhint="search"></label>' +
      '<button class="icon-btn ask-mic" type="button" id="ask-mic" hidden>' + J.icon("mic") + "</button></form>" +
      '<p class="muted small ask-lead" data-ask="lead"></p>' +
      '<div class="ask-status" id="ask-status" aria-live="polite"></div>' +
      '<div class="ask-examples" id="ask-examples"></div>' +
      '<div id="ask-results" aria-live="polite"></div>' +
      '<p class="tiny muted ask-credit">' + J.icon("cpu") + '<span data-ask="poweredBy"></span> · <a href="https://huggingface.co/' + MODEL + '" target="_blank" rel="noopener">' + MODEL + "</a></p>" +
      "</div>";
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });

    fab.addEventListener("click", function () { open(""); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="?ask="]');
      if (a) { e.preventDefault(); open(decodeURIComponent(a.getAttribute("href").slice(5).replace(/\+/g, " "))); return; }
      var t = e.target.closest("[data-ask-open]");
      if (t) { e.preventDefault(); var src = t.getAttribute("data-ask-open"); var inp = src ? document.getElementById(src) : null; open(inp ? inp.value : ""); }
    });
    document.addEventListener("submit", function (e) {
      if (e.target.matches("[data-ask-form]")) { e.preventDefault(); var inp = e.target.querySelector("input"); open(inp ? inp.value : ""); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !dlg.open) { e.preventDefault(); open(""); }
    });

    var input = dlg.querySelector("#ask-input"), timer;
    dlg.querySelector("#ask-form").addEventListener("submit", function (e) { e.preventDefault(); search(input.value); });
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { search(input.value); }, 250); });
    dlg.querySelector("#ask-examples").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-q]"); if (b) { input.value = b.getAttribute("data-q"); search(input.value); }
    });
    dlg.querySelector("#ask-status").addEventListener("click", function (e) { if (e.target.closest("[data-ai-on]")) startAI(); });
    dlg.querySelector("#ask-results").addEventListener("click", function (e) {
      var sp = e.target.closest("[data-speak]");
      if (sp && "speechSynthesis" in window) {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(sp.getAttribute("data-speak"));
        u.lang = ansLang === "ta" ? "ta-IN" : "en-IN"; speechSynthesis.speak(u);
      }
      if (e.target.closest("a[href]")) dlg.close();
    });
    dlg.addEventListener("close", function () { if ("speechSynthesis" in window) speechSynthesis.cancel(); });

    // voice input (browser speech recognition, where supported)
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = dlg.querySelector("#ask-mic");
    if (SR) {
      mic.hidden = false;
      mic.addEventListener("click", function () {
        var r = new SR(); r.lang = J.lang === "ta" ? "ta-IN" : "en-IN"; r.interimResults = false; r.maxAlternatives = 1;
        mic.classList.add("is-on"); input.placeholder = L().listening;
        r.onresult = function (ev) { input.value = ev.results[0][0].transcript; search(input.value); };
        r.onend = function () { mic.classList.remove("is-on"); input.placeholder = L().ph; };
        try { r.start(); } catch (err) { mic.classList.remove("is-on"); }
      });
    }
    renderText();
  }

  function renderText() {
    var t = L();
    document.querySelector(".ask-fab-label").textContent = t.btn;
    document.getElementById("ask-fab").setAttribute("aria-label", t.title);
    dlg.querySelectorAll("[data-ask]").forEach(function (el) { el.textContent = t[el.getAttribute("data-ask")]; });
    var inp = dlg.querySelector("#ask-input"); inp.placeholder = t.ph; inp.setAttribute("aria-label", t.title);
    var mic = dlg.querySelector("#ask-mic"); mic.setAttribute("aria-label", t.speak); mic.title = t.speak;
    dlg.querySelector("#ask-examples").innerHTML = '<span class="muted small">' + J.esc(t.tryThese) + "</span>" +
      t.examples.map(function (q) { return '<button type="button" class="chip" data-q="' + J.esc(q) + '">' + J.esc(q) + "</button>"; }).join("");
    renderStatus();
    if (lastResults) renderResults(lastResults.q, lastResults.list, lastResults.mode);
  }

  function renderStatus() {
    var el = dlg && dlg.querySelector("#ask-status");
    if (!el) return;
    var t = L(), html;
    if (ai.state === "ready") html = '<span class="ask-pill on">' + J.icon("check-circle") + J.esc(t.aiOn) + "</span>";
    else if (ai.state === "loading") html = '<div class="ask-progress"><span>' + J.esc(fmt(t.aiLoading, { p: ai.progress })) + '</span><div class="progress"><span style="width:' + ai.progress + '%"></span></div></div>';
    else if (ai.state === "indexing") html = '<div class="ask-progress"><span>' + J.esc(fmt(t.aiIndex, { p: ai.progress })) + '</span><div class="progress"><span style="width:' + ai.progress + '%"></span></div></div>';
    else html = (ai.state === "error" ? '<p class="small" style="color:var(--bad);margin:0 0 8px">' + J.esc(t.aiFail) + "</p>" : "") +
      '<span class="ask-pill">' + J.icon("search") + J.esc(t.aiOff) + "</span> " +
      '<button type="button" class="btn btn-sm btn-primary" data-ai-on>' + J.icon("sparkles") + "<span>" + J.esc(t.aiTurnOn) + '</span></button><span class="tiny muted ask-size">' + J.esc(fmt(t.aiSize, { model: "multilingual-e5-small" })) + "</span>";
    el.innerHTML = html;
  }

  function open(q) {
    if (!dlg) return;
    var ready = docs ? Promise.resolve() : loadData().then(function () { docs = buildDocs(); });
    if (!dlg.open) dlg.showModal();
    var input = dlg.querySelector("#ask-input");
    input.value = q || input.value || "";
    setTimeout(function () { input.focus(); }, 50);
    ready.then(function () {
      if (J.store.get(PREF) === "on" && ai.state === "off") startAI();
      if (input.value.trim()) search(input.value);
    });
  }

  function search(q) {
    q = (q || "").trim();
    var my = ++seq, res = dlg.querySelector("#ask-results");
    dlg.querySelector("#ask-examples").hidden = !!q;
    if (!q || !docs) { res.innerHTML = ""; lastResults = null; return; }
    var kw = keywordScores(q);
    if (ai.state === "ready") {
      aiScores(q).then(function (sem) {
        if (my !== seq) return;
        // meaning first, keywords as a tie-breaker
        var list = docs.map(function (d, i) { return { d: d, s: sem[i] + 0.06 * kw[i], sem: sem[i] }; }).sort(function (a, b) { return b.s - a.s; });
        renderResults(q, list, "ai");
      });
    } else {
      var list = docs.map(function (d, i) { return { d: d, s: kw[i] }; }).sort(function (a, b) { return b.s - a.s; });
      renderResults(q, list, "kw");
    }
  }

  function renderResults(q, list, mode) {
    lastResults = { q: q, list: list, mode: mode };
    ansLang = /[\u0B80-\u0BFF]/.test(q) ? "ta" : (/[a-z]{3}/i.test(q) && J.lang === "ta" ? "ta" : J.lang);
    var t = L(), res = dlg.querySelector("#ask-results");
    var top;
    if (mode === "ai") {
      // Calibrated on real and off-topic questions: relevant ones score >= 0.83, off-topic <= 0.82.
      top = list[0] && list[0].sem >= 0.825 ? list.filter(function (r) { return r.sem >= Math.max(0.80, list[0].sem - 0.05); }).slice(0, 5) : [];
    } else {
      top = list.filter(function (r) { return r.s >= 0.2; }).slice(0, 5);
    }
    if (!top.length) { res.innerHTML = '<div class="empty">' + J.esc(t.none) + "</div>"; return; }
    var urgentWords = /emergenc|bleed|burn|snake|bite|chok|breath|unconscious|faint|fit|seizure|drown|shock|poison|accident|அவசர|இரத்த|தீக்|பாம்பு|கடி|மூச்சு|மயக்க|வலிப்பு|மூழ்க|மின்சார|விஷ|விபத்து/i;
    var showUrgent = top[0].d.urgent || urgentWords.test(q);
    var html = showUrgent ? '<div class="callout red ask-urgent">' + J.icon("siren") + "<p><strong>" + J.esc(t.urgent) + '</strong></p><a class="btn btn-primary btn-sm" href="tel:108">' + J.icon("phone") + J.esc(t.call) + "</a></div>" : "";
    html += '<h3 class="ask-h">' + J.esc(t.best) + "</h3>" + card(top[0], true, mode);
    if (top.length > 1) html += '<h3 class="ask-h">' + J.esc(t.more) + '</h3><div class="ask-more">' + top.slice(1).map(function (r) { return card(r, false, mode); }).join("") + "</div>";
    res.innerHTML = html;
  }

  var ansLang = "en";
  function A(o) { return o == null ? "" : (typeof o === "string" ? o : (ansLang === "ta" && o.ta ? o.ta : o.en)); }
  function card(r, big, mode) {
    var d = r.d, t = L(), title = A(d.title), body;
    if (d.type === "firstaid") {
      var steps = d.steps.slice(0, big ? 7 : 2).map(function (s) { return "<li>" + J.esc(A(s)) + "</li>"; }).join("");
      body = '<ol class="ask-steps">' + steps + "</ol>" + (big ? '<p class="small"><strong>' + J.icon("phone") + "</strong> " + J.esc(A(d.call)) + "</p>" : "");
    } else if (d.type === "quiz") {
      body = "<p><strong>" + J.esc(A(d.answer)) + ".</strong> " + J.esc(A(d.body).split(". ").slice(1).join(". ")) + "</p>";
    } else if (d.type === "day" && d.date) {
      var dl = ansLang === "ta" ? d.date.getDate() + " " + J.MONTHS.ta[d.date.getMonth()] + " " + d.date.getFullYear() : d.date.getDate() + " " + J.MONTHS.en[d.date.getMonth()] + " " + d.date.getFullYear();
      body = '<p><strong>' + J.icon("calendar") + " " + J.esc(dl) + ".</strong> " + J.esc(A(d.body).replace(/^(Every year on|ஒவ்வோர் ஆண்டும்)[^.]*\. /, "")) + "</p>";
    } else {
      var txt = A(d.body);
      body = "<p>" + J.esc(big ? txt : txt.slice(0, 150) + (txt.length > 150 ? "…" : "")) + "</p>";
    }
    var speakText = title + ". " + (d.type === "firstaid" ? d.steps.map(function (s) { return A(s); }).join(". ") : strip(A(d.body)));
    var pct = mode === "ai" ? Math.round(Math.max(0, Math.min(1, (r.sem - 0.78) / 0.15)) * 100) : null;
    return '<article class="ask-card' + (big ? " big" : "") + '">' +
      '<div class="ask-card-top"><span class="badge ' + ({ firstaid: "badge-red", quiz: "badge-friend", day: "badge-gold", faq: "badge-health", info: "" })[d.type] + '">' + J.icon(d.icon || "info") + J.esc((S[ansLang] || t).types[d.type]) + "</span>" +
      (pct != null ? '<span class="tiny muted">' + pct + "% " + J.esc((S[ansLang] || t).match) + "</span>" : "") + "</div>" +
      "<h4>" + J.esc(title) + "</h4>" + body +
      '<div class="btn-row">' + '<a class="btn btn-sm" href="' + J.esc(d.url) + '">' + J.esc(t.open) + J.icon("arrow-right") + "</a>" +
      (d.tel ? '<a class="btn btn-sm btn-ghost" href="' + J.telHref(d.tel) + '">' + J.icon("phone") + J.esc(J.fmtPhone(d.tel)) + "</a>" : "") +
      (big && "speechSynthesis" in window ? '<button type="button" class="btn btn-sm btn-ghost" data-speak="' + J.esc(speakText) + '">' + J.icon("volume") + J.esc(t.listen) + "</button>" : "") +
      "</div></article>";
  }

  build();
  J.onLang(function () { renderText(); });
  if (/[?&]ask=/.test(location.search)) open(decodeURIComponent(location.search.split("ask=")[1].split("&")[0].replace(/\+/g, " ")));

  window.JRCAsk = { open: open, startAI: startAI, state: function () { return ai.state; }, exportIndex: exportIndex };
})();
