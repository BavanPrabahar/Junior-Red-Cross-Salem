/* About page: organisation ladder, history timeline, principles, emblem game, pledge */
(function () {
  "use strict";
  var J = window.JRC;

  var LADDER = [
    { icon: "globe", cls: "ic-friend",
      name: { en: "International Red Cross & Red Crescent Movement", ta: "சர்வதேச செஞ்சிலுவை & செம்பிறை இயக்கம்" },
      sub: { en: "ICRC + IFRC + 191 National Societies", ta: "ICRC + IFRC + 191 தேசியச் சங்கங்கள்" },
      body: { en: "The ICRC (Geneva) protects people in war; the IFRC links the 191 National Societies for disasters and health work.", ta: "ICRC (ஜெனீவா) போரில் மக்களைக் காக்கிறது; IFRC 191 தேசியச் சங்கங்களைப் பேரிடர், சுகாதாரப் பணிகளுக்காக இணைக்கிறது." } },
    { icon: "flag", cls: "ic-service",
      name: { en: "Indian Red Cross Society", ta: "இந்திய செஞ்சிலுவைச் சங்கம்" },
      sub: { en: "National Headquarters, New Delhi · est. 1920", ta: "தேசியத் தலைமையகம், புது தில்லி · 1920" },
      body: { en: "Set up by Act XV of 1920. The President of India is its President. It runs disaster relief, blood banks, health and youth programmes.", ta: "1920-ஆம் ஆண்டின் XV சட்டத்தால் நிறுவப்பட்டது. இந்தியக் குடியரசுத் தலைவரே இதன் தலைவர். பேரிடர் நிவாரணம், இரத்த வங்கிகள், சுகாதாரம், இளைஞர் திட்டங்களை நடத்துகிறது." } },
    { icon: "home", cls: "ic-health",
      name: { en: "IRCS Tamil Nadu Branch", ta: "இ.செ.ச. தமிழ்நாடு கிளை" },
      sub: { en: "Egmore, Chennai · JRC in TN since 1953", ta: "எழும்பூர், சென்னை · 1953 முதல் JRC" },
      body: { en: "Headed by the Governor of Tamil Nadu as President. Coordinates JRC across the state — conveners' meetings, counsellor training and state-level competitions.", ta: "தமிழ்நாடு ஆளுநர் தலைவராக உள்ளார். மாநிலம் முழுவதும் JRC-ஐ ஒருங்கிணைக்கிறது — ஒருங்கிணைப்பாளர் கூட்டங்கள், ஆலோசகர் பயிற்சி, மாநிலப் போட்டிகள்." } },
    { icon: "pin", cls: "ic-gold",
      name: { en: "IRCS Salem District Branch", ta: "இ.செ.ச. சேலம் மாவட்டக் கிளை" },
      sub: { en: "Rajaji Road, Salem", ta: "ராஜாஜி சாலை, சேலம்" },
      body: { en: "The District Collector is President of the district branch. It registers school JRC units, issues membership certificates, and organises camps and training.", ta: "மாவட்ட ஆட்சியர் மாவட்டக் கிளையின் தலைவர். பள்ளி JRC அலகுகளைப் பதிவு செய்து உறுப்பினர் சான்றிதழ் வழங்குகிறது; முகாம்கள், பயிற்சிகளை ஏற்பாடு செய்கிறது." } },
    { icon: "users", cls: "ic-friend",
      name: { en: "JRC Convener, Salem", ta: "JRC ஒருங்கிணைப்பாளர், சேலம்" },
      sub: { en: "Links the schools with the Red Cross", ta: "பள்ளிகளையும் செஞ்சிலுவையையும் இணைப்பவர்" },
      body: { en: "A senior teacher who coordinates JRC units, counsellors, camps and competitions in the district.", ta: "மாவட்டத்தில் JRC அலகுகள், ஆலோசகர்கள், முகாம்கள், போட்டிகளை ஒருங்கிணைக்கும் மூத்த ஆசிரியர்." } },
    { icon: "school", cls: "ic-service", you: true,
      name: { en: "Your school's JRC unit", ta: "உங்கள் பள்ளியின் JRC அலகு" },
      sub: { en: "Principal (president) · Counsellor · 20–50 Juniors", ta: "தலைமையாசிரியர் (தலைவர்) · ஆலோசகர் · 20–50 உறுப்பினர்கள்" },
      body: { en: "The counsellor guides the group, but the Juniors run their own affairs, choose peer educators and plan activities that suit their school and neighbourhood.", ta: "ஆலோசகர் வழிகாட்டுகிறார்; ஆனால் உறுப்பினர்களே குழுவை நடத்தி, சக கல்வியாளர்களைத் தேர்ந்தெடுத்து, பள்ளிக்கும் ஊருக்கும் ஏற்ற செயல்பாடுகளைத் திட்டமிடுகிறார்கள்." } }
  ];

  var TIMELINE = [
    { y: "1859", s: "world", t: { en: "The Battle of Solferino", ta: "சால்ஃபெரினோ போர்" },
      d: { en: "Swiss businessman Henry Dunant sees thousands of wounded soldiers left without care in Italy, and organises local people to help them — whichever side they fought on.", ta: "சுவிஸ் வணிகர் ஹென்றி டூனான்ட் இத்தாலியில் கவனிப்பின்றிக் கிடந்த ஆயிரக்கணக்கான காயமடைந்த வீரர்களைக் கண்டு, எந்தப் பக்கத்தவர் என்று பாராமல் உதவ உள்ளூர் மக்களைத் திரட்டினார்." } },
    { y: "1863", s: "world", t: { en: "The Red Cross is born in Geneva", ta: "ஜெனீவாவில் செஞ்சிலுவை பிறந்தது" },
      d: { en: "Dunant's book 'A Memory of Solferino' (1862) leads to the committee that becomes the International Committee of the Red Cross (ICRC).", ta: "டூனான்டின் 'சால்ஃபெரினோ நினைவுகள்' (1862) நூல், பின்னாளில் செஞ்சிலுவைச் சர்வதேசக் குழுவாக (ICRC) மாறிய குழுவை உருவாக்கியது." } },
    { y: "1864", s: "world", t: { en: "The first Geneva Convention", ta: "முதல் ஜெனீவா உடன்படிக்கை" },
      d: { en: "Countries agree to protect wounded soldiers and the people who care for them — under the sign of the red cross.", ta: "காயமடைந்த வீரர்களையும் அவர்களைக் கவனிப்பவர்களையும் செஞ்சிலுவைச் சின்னத்தின் கீழ் பாதுகாக்க நாடுகள் ஒப்புக்கொண்டன." } },
    { y: "1901", s: "world", t: { en: "The first Nobel Peace Prize", ta: "முதல் அமைதிக்கான நோபல் பரிசு" },
      d: { en: "Henry Dunant is awarded the first ever Nobel Peace Prize.", ta: "ஹென்றி டூனான்டுக்கு முதல் அமைதிக்கான நோபல் பரிசு வழங்கப்பட்டது." } },
    { y: "1914", s: "world", t: { en: "Children join the Red Cross", ta: "குழந்தைகள் செஞ்சிலுவையில் இணைந்தனர்" },
      d: { en: "School children in Quebec, Canada, make bandages and dressings for the Red Cross. By 1918, Australia, Canada, Italy and the USA have formal youth sections.", ta: "கனடாவின் கியூபெக்கில் பள்ளிக் குழந்தைகள் செஞ்சிலுவைக்காகக் கட்டுத் துணிகள் தயாரித்தனர். 1918-க்குள் ஆஸ்திரேலியா, கனடா, இத்தாலி, அமெரிக்காவில் இளைஞர் பிரிவுகள் உருவாயின." } },
    { y: "1919", s: "world", t: { en: "League of Red Cross Societies", ta: "செஞ்சிலுவைச் சங்கங்களின் கூட்டமைப்பு" },
      d: { en: "National Societies form a federation — today's IFRC — to work together in peacetime too.", ta: "அமைதிக் காலத்திலும் இணைந்து பணியாற்ற தேசியச் சங்கங்கள் ஒரு கூட்டமைப்பை (இன்றைய IFRC) உருவாக்கின." } },
    { y: "1920", s: "india", t: { en: "Indian Red Cross Society founded", ta: "இந்திய செஞ்சிலுவைச் சங்கம் நிறுவப்பட்டது" },
      d: { en: "Established under the Indian Red Cross Society Act (Act XV of 1920).", ta: "இந்திய செஞ்சிலுவைச் சங்கச் சட்டத்தின் (1920-ஆம் ஆண்டு XV சட்டம்) கீழ் நிறுவப்பட்டது." } },
    { y: "1922", s: "world", t: { en: "Youth work officially recognised", ta: "இளைஞர் பணி அதிகாரப்பூர்வ அங்கீகாரம்" },
      d: { en: "The League's General Council adopts Resolution XVIII supporting Red Cross youth programmes worldwide.", ta: "கூட்டமைப்பின் பொதுக் குழு, உலகெங்கும் இளைஞர் திட்டங்களை ஆதரிக்கும் XVIII தீர்மானத்தை நிறைவேற்றியது." } },
    { y: "1926", s: "india", t: { en: "India's first junior unit", ta: "இந்தியாவின் முதல் இளையோர் அலகு" },
      d: { en: "After IRCS began engaging young people in 1925, the first unit is set up in Punjab, followed by Delhi, Madhya Pradesh, Mumbai and Uttar Pradesh.", ta: "1925-இல் இந்திய செஞ்சிலுவைச் சங்கம் இளைஞர்களை ஈடுபடுத்தத் தொடங்கிய பின், முதல் அலகு பஞ்சாபில் அமைந்தது; தொடர்ந்து தில்லி, மத்தியப் பிரதேசம், மும்பை, உத்தரப் பிரதேசத்திலும் அமைந்தன." } },
    { y: "1935", s: "world", t: { en: "15 million young members — “I Serve”", ta: "1.5 கோடி இளம் உறுப்பினர்கள் — “I Serve”" },
      d: { en: "51 countries have Red Cross youth sections, following a three-point programme under the motto “I serve”.", ta: "51 நாடுகளில் இளைஞர் பிரிவுகள், “I serve” (நான் சேவை செய்கிறேன்) என்ற குறிக்கோளுடன் மூன்று அம்சத் திட்டத்தைப் பின்பற்றின." } },
    { y: "1949", s: "world", t: { en: "The four Geneva Conventions", ta: "நான்கு ஜெனீவா உடன்படிக்கைகள்" },
      d: { en: "Signed on 12 August 1949 — now marked as Geneva Conventions Day, with JRC competitions in Tamil Nadu.", ta: "1949 ஆகஸ்ட் 12 அன்று கையெழுத்தானது — இன்று ஜெனீவா உடன்படிக்கை தினமாக, தமிழ்நாட்டில் JRC போட்டிகளுடன் கொண்டாடப்படுகிறது." } },
    { y: "1953", s: "tn", t: { en: "JRC starts in Tamil Nadu", ta: "தமிழ்நாட்டில் JRC தொடக்கம்" },
      d: { en: "The IRCS Tamil Nadu Branch begins the Junior Red Cross in schools.", ta: "இ.செ.ச. தமிழ்நாடு கிளை பள்ளிகளில் இளம் செஞ்சிலுவைச் சங்கத்தைத் தொடங்கியது." } },
    { y: "1965", s: "world", t: { en: "The Fundamental Principles", ta: "அடிப்படைக் கோட்பாடுகள்" },
      d: { en: "The seven principles — Humanity to Universality — are proclaimed in Vienna.", ta: "மனிதநேயம் முதல் உலகளாவிய தன்மை வரை ஏழு கோட்பாடுகள் வியன்னாவில் அறிவிக்கப்பட்டன." } },
    { y: "2009", s: "tn", t: { en: "Salem juniors win national awards", ta: "சேலம் மாணவிகளுக்குத் தேசிய விருதுகள்" },
      d: { en: "Juniors from Cluny Matric. Hr. Sec. School, Salem, represent Tamil Nadu at the national camp in Bangalore and win Best Team and Best Junior.", ta: "சேலம் க்ளூனி மெட்ரிக் மேல்நிலைப் பள்ளி மாணவிகள் பெங்களூரு தேசிய முகாமில் தமிழ்நாட்டின் சார்பில் 'சிறந்த அணி', 'சிறந்த ஜூனியர்' விருதுகளை வென்றனர்." } },
    { y: "2020", s: "tn", t: { en: "District camp and COVID-19 service", ta: "மாவட்ட முகாமும் கொரோனா சேவையும்" },
      d: { en: "About 212 juniors attend the district camp at Udayapatti (January); Salem JRC teachers run a COVID-safety service at an exam evaluation centre (October).", ta: "உடையாப்பட்டி மாவட்ட முகாமில் சுமார் 212 மாணவர்கள் (ஜனவரி); சேலம் JRC ஆசிரியர்கள் விடைத்தாள் மதிப்பீட்டு மையத்தில் கொரோனா பாதுகாப்புச் சேவை (அக்டோபர்)." } },
    { y: "Today", ta_y: "இன்று", s: "tn", t: { en: "3,88,000+ Juniors in Tamil Nadu", ta: "தமிழ்நாட்டில் 3,88,000+ உறுப்பினர்கள்" },
      d: { en: "More than 5,100 schools are registered with JRC across the state — and Salem's units keep growing.", ta: "மாநிலம் முழுவதும் 5,100-க்கும் மேற்பட்ட பள்ளிகள் JRC-இல் பதிவு செய்துள்ளன — சேலத்தின் அலகுகளும் வளர்ந்து வருகின்றன." } }
  ];

  var PRINCIPLES = [
    { n: { en: "Humanity", ta: "மனிதநேயம்" }, icon: "heart",
      simple: { en: "Help anyone who is suffering, protect life and health, and respect every human being.", ta: "துன்பப்படும் எவருக்கும் உதவு; உயிரையும் உடல்நலத்தையும் காத்து, ஒவ்வொரு மனிதரையும் மதி." },
      official: "The International Red Cross and Red Crescent Movement, born of a desire to bring assistance without discrimination to the wounded on the battlefield, endeavours, in its international and national capacity, to prevent and alleviate human suffering wherever it may be found. Its purpose is to protect life and health and to ensure respect for the human being. It promotes mutual understanding, friendship, cooperation and lasting peace amongst all peoples." },
    { n: { en: "Impartiality", ta: "பாரபட்சமின்மை" }, icon: "target",
      simple: { en: "Help people only according to their need — not their religion, caste, nationality or politics. The most urgent first.", ta: "தேவையின் அடிப்படையில் மட்டுமே உதவு — மதம், சாதி, நாடு, அரசியல் பார்க்காதே. மிக அவசரமானவருக்கு முதலில்." },
      official: "It makes no discrimination as to nationality, race, religious beliefs, class or political opinions. It endeavours to relieve the suffering of individuals, being guided solely by their needs, and to give priority to the most urgent cases of distress." },
    { n: { en: "Neutrality", ta: "நடுநிலைமை" }, icon: "shield",
      simple: { en: "Don't take sides in fights or arguments, so that everyone can trust the Red Cross.", ta: "சண்டைகளிலும் வாக்குவாதங்களிலும் எந்தப் பக்கமும் சாராதே — அப்போதுதான் அனைவரும் செஞ்சிலுவையை நம்புவர்." },
      official: "In order to continue to enjoy the confidence of all, the Movement may not take sides in hostilities or engage at any time in controversies of a political, racial, religious or ideological nature." },
    { n: { en: "Independence", ta: "தன்னாட்சி" }, icon: "flag",
      simple: { en: "The Red Cross helps the government, but always decides by its own principles.", ta: "செஞ்சிலுவை அரசுக்கு உதவுகிறது; ஆனால் எப்போதும் தன் கோட்பாடுகளின்படியே முடிவெடுக்கிறது." },
      official: "The Movement is independent. The National Societies, while auxiliaries in the humanitarian services of their governments and subject to the laws of their respective countries, must always maintain their autonomy so that they may be able at all times to act in accordance with the principles of the Movement." },
    { n: { en: "Voluntary Service", ta: "தன்னார்வ சேவை" }, icon: "hand-heart",
      simple: { en: "We help because we care — not for money, gifts or praise.", ta: "பணம், பரிசு, புகழுக்காக அல்ல — அக்கறையால் உதவுகிறோம்." },
      official: "It is a voluntary relief movement not prompted in any manner by desire for gain." },
    { n: { en: "Unity", ta: "ஒற்றுமை" }, icon: "users",
      simple: { en: "There is only one Red Cross society in each country, open to everyone, working everywhere in it.", ta: "ஒவ்வொரு நாட்டிலும் ஒரே ஒரு செஞ்சிலுவைச் சங்கம் — அனைவருக்கும் திறந்தது, நாடு முழுவதும் பணியாற்றுவது." },
      official: "There can be only one Red Cross or one Red Crescent Society in any one country. It must be open to all. It must carry on its humanitarian work throughout its territory." },
    { n: { en: "Universality", ta: "உலகளாவிய தன்மை" }, icon: "globe",
      simple: { en: "The Red Cross is worldwide. All societies are equal and help each other.", ta: "செஞ்சிலுவை உலகம் முழுவதும் உள்ளது. எல்லாச் சங்கங்களும் சமம்; ஒன்றுக்கொன்று உதவுகின்றன." },
      official: "The International Red Cross and Red Crescent Movement, in which all Societies have equal status and share equal responsibilities and duties in helping each other, is worldwide." }
  ];

  var SCENARIOS = [
    { q: { en: "A private clinic paints a big red cross on its signboard.", ta: "ஒரு தனியார் மருத்துவமனை தன் பெயர்ப்பலகையில் பெரிய செஞ்சிலுவையை வரைகிறது." }, ok: false,
      why: { en: "Misuse. Hospitals, clinics and doctors may not use the red cross — use a different medical symbol instead.", ta: "தவறான பயன்பாடு. மருத்துவமனைகள், கிளினிக்குகள், மருத்துவர்கள் செஞ்சிலுவையைப் பயன்படுத்தக் கூடாது — வேறு மருத்துவச் சின்னம் பயன்படுத்தலாம்." } },
    { q: { en: "An Indian Red Cross Society ambulance carries the red cross and the society's name.", ta: "இந்திய செஞ்சிலுவைச் சங்க ஆம்புலன்ஸில் செஞ்சிலுவையும் சங்கத்தின் பெயரும் உள்ளன." }, ok: true,
      why: { en: "Allowed. The Indian Red Cross Society is authorised to use the emblem for its own work.", ta: "அனுமதிக்கப்பட்டது. இந்திய செஞ்சிலுவைச் சங்கம் தன் பணிகளுக்குச் சின்னத்தைப் பயன்படுத்த அனுமதி பெற்றது." } },
    { q: { en: "A medical shop uses a red cross on its bags and bills.", ta: "ஒரு மருந்துக்கடை தன் பைகளிலும் பில்களிலும் செஞ்சிலுவையைப் பயன்படுத்துகிறது." }, ok: false,
      why: { en: "Misuse. Using the emblem for trade or business is prohibited.", ta: "தவறான பயன்பாடு. வணிகத்துக்காகச் சின்னத்தைப் பயன்படுத்துவது தடை செய்யப்பட்டுள்ளது." } },
    { q: { en: "Army medical staff wear the red cross while caring for the wounded in a conflict.", ta: "போர்ப் பகுதியில் காயமடைந்தோரைக் கவனிக்கும் இராணுவ மருத்துவப் பணியாளர்கள் செஞ்சிலுவை அணிகின்றனர்." }, ok: true,
      why: { en: "Allowed. This is the emblem's main purpose: protecting medical services of the armed forces.", ta: "அனுமதிக்கப்பட்டது. ஆயுதப்படை மருத்துவச் சேவைகளைப் பாதுகாப்பதே சின்னத்தின் முதன்மை நோக்கம்." } },
    { q: { en: "A T-shirt shop prints shiny 3D red crosses as a fashion design.", ta: "ஒரு டி-ஷர்ட் கடை பளபளப்பான 3D செஞ்சிலுவைகளை வடிவமைப்பாக அச்சிடுகிறது." }, ok: false,
      why: { en: "Misuse. The emblem must never be used as decoration, changed, or made 3D.", ta: "தவறான பயன்பாடு. சின்னத்தை அலங்காரமாகவோ, மாற்றியோ, 3D-யாகவோ பயன்படுத்தக் கூடாது." } },
    { q: { en: "Your JRC unit's banner, approved by the district branch, shows a small plain red cross with the unit's name.", ta: "மாவட்டக் கிளை அனுமதித்த உங்கள் JRC அலகின் பதாகையில், அலகின் பெயருடன் சிறிய சாதாரணச் செஞ்சிலுவை உள்ளது." }, ok: true,
      why: { en: "Allowed. Red Cross units may show the emblem small, plain and with their name. Check with the district branch first.", ta: "அனுமதிக்கப்பட்டது. செஞ்சிலுவை அலகுகள் தங்கள் பெயருடன் சிறிய, சாதாரணச் சின்னத்தைக் காட்டலாம். முதலில் மாவட்டக் கிளையிடம் உறுதி செய்யுங்கள்." } }
  ];

  var answers = {};

  function renderLadder() {
    var el = document.getElementById("ladder");
    if (!el) return;
    var open = {};
    el.querySelectorAll("details").forEach(function (d, i) { if (d.open) open[i] = true; });
    el.innerHTML = LADDER.map(function (l, i) {
      return '<details class="' + (l.you ? "you" : "") + '"' + (open[i] || (l.you && !Object.keys(open).length && !el.dataset.init) ? " open" : "") + ">" +
        '<summary><span class="lvl ' + l.cls + '">' + J.icon(l.icon) + "</span><span><b>" + J.esc(J.tx(l.name)) + "</b><small>" + J.esc(J.tx(l.sub)) + "</small></span>" + J.icon("chevron-down", "chev") + "</summary>" +
        '<div class="body">' + J.esc(J.tx(l.body)) + "</div></details>";
    }).join("");
    el.dataset.init = "1";
  }

  var filter = "all";
  function renderTimeline() {
    var el = document.getElementById("timeline");
    if (!el) return;
    el.innerHTML = TIMELINE.filter(function (x) { return filter === "all" || x.s === filter; }).map(function (x) {
      var year = J.lang === "ta" && x.ta_y ? x.ta_y : x.y;
      return '<div class="tl-item" data-scope="' + x.s + '"><div class="card"><h3><span class="tl-year">' + J.esc(year) + "</span>" + J.esc(J.tx(x.t)) + "</h3><p>" + J.esc(J.tx(x.d)) + "</p></div></div>";
    }).join("");
  }

  function renderPrinciples() {
    var el = document.getElementById("principles-grid");
    if (!el) return;
    el.innerHTML = PRINCIPLES.map(function (p, i) {
      var alt = J.lang === "ta" ? p.n.en : p.n.ta;
      return '<button class="flip" type="button" aria-pressed="false" aria-label="' + J.esc(J.tx(p.n)) + '"><span class="flip-inner">' +
        '<span class="flip-face flip-front"><span class="num">0' + (i + 1) + '</span><span class="card-icon ic-service" style="margin:10px 0 0">' + J.icon(p.icon) + "</span>" +
        "<h3>" + J.esc(J.tx(p.n)) + '</h3><span class="alt">' + J.esc(alt) + '</span><span class="hint">' + J.icon("refresh") + J.esc(J.t("common.flip")) + "</span></span>" +
        '<span class="flip-face flip-back"><h3 style="color:inherit;margin-top:0">' + J.esc(J.tx(p.n)) + "</h3><p>" + J.esc(J.tx(p.simple)) + '</p><p class="official">“' + J.esc(p.official) + "”</p></span>" +
        "</span></button>";
    }).join("");
  }

  function renderScenarios() {
    var el = document.getElementById("scenarios");
    if (!el) return;
    el.innerHTML = SCENARIOS.map(function (s, i) {
      var a = answers[i];
      var answered = a !== undefined;
      var right = answered && a === s.ok;
      return '<div class="card scenario' + (answered ? " answered" : "") + '" data-i="' + i + '">' +
        "<p>" + J.esc(J.tx(s.q)) + "</p>" +
        '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm' + (answered && a === true ? (right ? " picked-right" : " picked-wrong") : "") + '" data-v="1"' + (answered ? " disabled" : "") + ">" + J.icon("check") + J.esc(J.t("emblem.allowed")) + "</button>" +
        '<button type="button" class="btn btn-sm' + (answered && a === false ? (right ? " picked-right" : " picked-wrong") : "") + '" data-v="0"' + (answered ? " disabled" : "") + ">" + J.icon("x") + J.esc(J.t("emblem.misuse")) + "</button></div>" +
        '<div class="verdict ' + (right ? "good" : "badv") + '"><strong>' + J.esc(right ? J.t("quiz.correct") : J.t("quiz.notQuite")) + "</strong> " + J.esc(J.tx(s.why)) + "</div></div>";
    }).join("");
  }

  function renderPledge() {
    var p = window.JRC_PLEDGE;
    var el = document.getElementById("pledge-text"), src = document.getElementById("pledge-src");
    if (!el || !p) return;
    el.textContent = J.lang === "ta" ? p.ta.replace("{name}", "…………") : p.en.replace("{name}", "[name]");
    src.textContent = J.lang === "ta" ? p.noteTa : p.source;
  }

  function renderAll() { renderLadder(); renderTimeline(); renderPrinciples(); renderScenarios(); renderPledge(); }
  renderAll();

  document.addEventListener("click", function (e) {
    var f = e.target.closest("#tl-filters [data-f]");
    if (f) {
      filter = f.getAttribute("data-f");
      document.querySelectorAll("#tl-filters [data-f]").forEach(function (b) { b.setAttribute("aria-pressed", b === f ? "true" : "false"); });
      renderTimeline();
      return;
    }
    var flip = e.target.closest(".flip");
    if (flip) { flip.setAttribute("aria-pressed", flip.getAttribute("aria-pressed") === "true" ? "false" : "true"); return; }
    var v = e.target.closest(".scenario [data-v]");
    if (v) {
      var i = +v.closest(".scenario").getAttribute("data-i");
      answers[i] = v.getAttribute("data-v") === "1";
      renderScenarios();
      var score = Object.keys(answers).filter(function (k) { return answers[k] === SCENARIOS[k].ok; }).length;
      if (Object.keys(answers).length === SCENARIOS.length) J.toast(J.t("emblem.score", { n: score, total: SCENARIOS.length }), "award");
    }
  });

  J.onLang(renderAll);
})();
