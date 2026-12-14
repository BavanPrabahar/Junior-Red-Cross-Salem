/* ==========================================================================
   JRC SALEM — SITE SETTINGS
   --------------------------------------------------------------------------
   This is the one file to edit when contacts, phone numbers, social links,
   news ("moments") or photos change. Every page reads from it.

   Text that appears in both languages is written as { en: "...", ta: "..." }.
   Phone numbers: digits only (spaces are added automatically when shown).
   ========================================================================== */

window.SITE = {
  /* Public address of the website (used for sharing links). */
  url: "https://bavanprabahar.github.io/Junior-Red-Cross-Salem/",

  /* Where the "Send enquiry" form sends its e-mail (opens the visitor's mail app). */
  enquiryEmail: "sec.slm@ircstnb.org",

  /* Optional: WhatsApp number that should receive enquiries, with country code and
     no "+" or spaces, e.g. "919876543210". Leave empty ("") to hide the WhatsApp button. */
  enquiryWhatsApp: "",

  /* ---------------------------------------------------------------------- */
  /* JRC Convener — shown first on the contact sections                     */
  /* ---------------------------------------------------------------------- */
  convener: {
    name: { en: "Thiru. P. Prabahar", ta: "திரு. பிரபாகர்" },
    role: { en: "JRC Convener, Salem", ta: "இளம் செஞ்சிலுவைச் சங்க ஒருங்கிணைப்பாளர், சேலம்" },
    org: {
      en: "MPL Boys Hr. Sec. School, Ammapet, Salem – 636 003",
      ta: "நகராட்சி ஆண்கள் மேல்நிலைப் பள்ளி, அம்மாபேட்டை, சேலம் – 636 003"
    },
    phones: ["7373766686"],
    emails: []
  },

  /* ---------------------------------------------------------------------- */
  /* Indian Red Cross Society — Salem District Branch                        */
  /* ---------------------------------------------------------------------- */
  districtBranch: {
    name: {
      en: "Indian Red Cross Society, Salem District Branch",
      ta: "இந்திய செஞ்சிலுவைச் சங்கம், சேலம் மாவட்டக் கிளை"
    },
    address: {
      en: "Sree Rangapalayam, 121, Rajaji Road (Opp. National Insurance), Salem – 636 007",
      ta: "ஸ்ரீ ரங்கபாளையம், 121, ராஜாஜி சாலை (நேஷனல் இன்சூரன்ஸ் எதிரில்), சேலம் – 636 007"
    },
    people: [
      { role: { en: "Chairman", ta: "தலைவர்" }, name: { en: "Mr. L. Raja Sunder Singh", ta: "திரு. எல். ராஜா சுந்தர் சிங்" } },
      { role: { en: "Secretary", ta: "செயலாளர்" }, name: { en: "Mrs. T. Latha", ta: "திருமதி. டி. லதா" } }
    ],
    phones: ["8939845674", "8344833661"],
    emails: ["sec.slm@ircstnb.org", "chm.slm@ircstnb.org"],
    map: "https://www.google.com/maps/search/?api=1&query=Indian+Red+Cross+Society+Rajaji+Road+Salem+636007"
  },

  /* ---------------------------------------------------------------------- */
  /* Indian Red Cross Society — Tamil Nadu State Branch                      */
  /* ---------------------------------------------------------------------- */
  stateBranch: {
    name: {
      en: "Indian Red Cross Society, Tamil Nadu Branch",
      ta: "இந்திய செஞ்சிலுவைச் சங்கம், தமிழ்நாடு கிளை"
    },
    address: {
      en: "No. 32/50, Red Cross Building, Red Cross Road, Egmore, Chennai – 600 008",
      ta: "எண் 32/50, செஞ்சிலுவைக் கட்டடம், ரெட் கிராஸ் சாலை, எழும்பூர், சென்னை – 600 008"
    },
    hours: { en: "Mon – Fri, 9.30 am – 5.30 pm", ta: "திங்கள் – வெள்ளி, காலை 9.30 – மாலை 5.30" },
    phones: ["8072291191", "04428554548"],
    emails: ["info@ircstnb.org"],
    web: "https://ircstnb.org/"
  },

  /* ---------------------------------------------------------------------- */
  /* Emergency & helpline numbers (Salem district list + national numbers)  */
  /* ---------------------------------------------------------------------- */
  helplines: [
    { num: "108", icon: "ambulance", main: true, label: { en: "Ambulance & accidents", ta: "ஆம்புலன்ஸ் & விபத்து" } },
    { num: "112", icon: "siren", main: true, label: { en: "All-in-one emergency", ta: "அனைத்து அவசர உதவி" } },
    { num: "101", icon: "flame", main: true, label: { en: "Fire & rescue", ta: "தீயணைப்பு & மீட்பு" } },
    { num: "100", icon: "shield", main: true, label: { en: "Police", ta: "காவல் துறை" } },
    { num: "1098", icon: "smile", label: { en: "Child helpline", ta: "குழந்தைகள் உதவி எண்" } },
    { num: "1091", icon: "user", label: { en: "Women in distress", ta: "பெண்களுக்கான உதவி எண்" } },
    { num: "1077", icon: "alert", label: { en: "Salem Collectorate disaster control room", ta: "சேலம் ஆட்சியர் அலுவலக பேரிடர் கட்டுப்பாட்டு அறை" } },
    { num: "1070", icon: "alert", label: { en: "State emergency control room", ta: "மாநில அவசரக் கட்டுப்பாட்டு அறை" } },
    { num: "14416", icon: "heart", label: { en: "Tele-MANAS mental health support", ta: "டெலி-மனஸ் மனநல உதவி" } }
  ],

  /* ---------------------------------------------------------------------- */
  /* Social media                                                            */
  /* ---------------------------------------------------------------------- */
  social: {
    /* Add JRC Salem's own pages here when they are created, e.g.
       { type: "instagram", url: "https://www.instagram.com/your_page/" } */
    salem: [],
    /* Official accounts of the IRCS Tamil Nadu Branch (from ircstnb.org) */
    tamilnadu: [
      { type: "facebook", url: "https://www.facebook.com/IRCSocietyTamilnadu/" },
      { type: "instagram", url: "https://www.instagram.com/indian_red_cross_society_tnb/" },
      { type: "x", url: "https://x.com/ircstnbranch" },
      { type: "youtube", url: "https://www.youtube.com/@IRCSTNB" },
      { type: "linkedin", url: "https://www.linkedin.com/company/ircstnb/" },
      { type: "web", url: "https://ircstnb.org/" }
    ],
    national: [
      { type: "web", url: "https://www.indianredcross.org/" },
      { type: "facebook", url: "https://www.facebook.com/ircsofficial/" }
    ]
  },

  /* ---------------------------------------------------------------------- */
  /* "Moments" — real JRC / Red Cross news from Salem and Tamil Nadu.       */
  /* Newest first. Always add a source link so readers can check it.        */
  /* tag: "salem" or "tn"                                                    */
  /* ---------------------------------------------------------------------- */
  moments: [
    {
      when: { en: "July 2026", ta: "ஜூலை 2026" }, tag: "salem", icon: "megaphone",
      title: { en: "Census awareness rally in Mallur", ta: "மல்லூரில் மக்கள்தொகை கணக்கெடுப்பு விழிப்புணர்வுப் பேரணி" },
      text: {
        en: "Junior Red Cross and National Green Corps students of Panamarathupatti Government Model School marched along the Salem–Namakkal highway with placards explaining why the census matters.",
        ta: "பனமரத்துப்பட்டி அரசு மாதிரிப் பள்ளியின் இளம் செஞ்சிலுவைச் சங்க மற்றும் தேசிய பசுமைப் படை மாணவர்கள், கணக்கெடுப்பின் முக்கியத்துவத்தை விளக்கும் பதாகைகளுடன் சேலம்–நாமக்கல் நெடுஞ்சாலையில் பேரணி சென்றனர்."
      },
      source: { label: "Dinamalar · 28 Jul 2026", url: "https://www.dinamalar.com/news/tamil-nadu-district-news-salem/census-school-students-rally/4280696" }
    },
    {
      when: { en: "August 2026", ta: "ஆகஸ்ட் 2026" }, tag: "tn", icon: "award",
      title: { en: "State-level contests for Geneva Conventions Day", ta: "ஜெனீவா உடன்படிக்கை தினத்துக்கான மாநில அளவிலான போட்டிகள்" },
      text: {
        en: "The IRCS Tamil Nadu Branch held state-level speech, essay and drawing competitions for JRC and YRC students. First-prize winners of the district-level contests competed in Chennai.",
        ta: "இந்திய செஞ்சிலுவைச் சங்கத் தமிழ்நாடு கிளை, JRC மற்றும் YRC மாணவர்களுக்கு மாநில அளவிலான பேச்சு, கட்டுரை, ஓவியப் போட்டிகளை நடத்தியது. மாவட்டப் போட்டிகளில் முதல் பரிசு பெற்றவர்கள் சென்னையில் பங்கேற்றனர்."
      },
      source: { label: "Deccan Chronicle · 20 Aug 2026", url: "https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/red-cross-holds-state-level-competitions-for-students-1980658" }
    },
    {
      when: { en: "September 2024", ta: "செப்டம்பர் 2024" }, tag: "salem", icon: "book",
      title: { en: "Geneva Conventions at 75 — Salem district competitions", ta: "ஜெனீவா உடன்படிக்கைகள் 75 — சேலம் மாவட்டப் போட்டிகள்" },
      text: {
        en: "Salem district's Youth Red Cross and Salem Sowdeswari College hosted essay, oratory (Tamil & English), quiz and painting competitions on 12 Sep 2024, with 13 colleges taking part.",
        ta: "சேலம் மாவட்ட இளைஞர் செஞ்சிலுவைச் சங்கமும் சேலம் சௌடேஸ்வரி கல்லூரியும் 12.09.2024 அன்று கட்டுரை, பேச்சு (தமிழ் & ஆங்கிலம்), வினாடி வினா, ஓவியப் போட்டிகளை நடத்தின; 13 கல்லூரிகள் பங்கேற்றன."
      },
      source: { label: "IRCS Tamil Nadu newsletter · Jul–Sep 2024", url: "https://ircstnb.org/wp-content/uploads/2024/11/Newsletter-July-August-September-2024.pdf" }
    },
    {
      when: { en: "October 2020", ta: "அக்டோபர் 2020" }, tag: "salem", icon: "shield",
      title: { en: "COVID-19 safety service at an exam evaluation centre", ta: "விடைத்தாள் திருத்தும் மையத்தில் கொரோனா தடுப்புச் சேவை" },
      text: {
        en: "Led by the Salem JRC convener, Red Cross teachers ran a 15-day safety desk — sanitiser, masks, distancing and kabasura kudineer — at the +2 evaluation centre in Suramangalam, and were honoured with certificates.",
        ta: "சேலம் JRC ஒருங்கிணைப்பாளர் தலைமையில், சூரமங்கலம் +2 மதிப்பீட்டு மையத்தில் செஞ்சிலுவை ஆசிரியர்கள் 15 நாட்கள் கிருமிநாசினி, முகக்கவசம், இடைவெளி, கபசுரக் குடிநீர் என பாதுகாப்புச் சேவை செய்து சான்றிதழ் பெற்றனர்."
      },
      source: { label: "Kalvi Tips · Oct 2020", url: "https://www.kalvitips.com/2020/10/blog-post_537.html" }
    },
    {
      when: { en: "January 2020", ta: "ஜனவரி 2020" }, tag: "salem", icon: "users",
      title: { en: "District-level JRC camp at Udayapatti", ta: "உடையாப்பட்டியில் மாவட்ட அளவிலான JRC முகாம்" },
      text: {
        en: "About 212 juniors from across Salem district attended a two-day camp (10–11 Jan 2020) at the JRC camp site, Govt. High School, Udayapatti — with sessions on child protection, Red Cross history and psychology, plus competitions.",
        ta: "சேலம் மாவட்டம் முழுவதிலிருந்து சுமார் 212 மாணவர்கள், உடையாப்பட்டி அரசு உயர்நிலைப் பள்ளி JRC முகாம் வளாகத்தில் (10–11 ஜனவரி 2020) நடந்த இரண்டு நாள் முகாமில் பங்கேற்றனர் — குழந்தைப் பாதுகாப்பு, செஞ்சிலுவை வரலாறு, உளவியல் அமர்வுகளும் போட்டிகளும் நடந்தன."
      },
      source: { label: "Cluny Matric. Hr. Sec. School, Salem", url: "https://www.salemcluny.org/jrc-district-level-camp/" }
    },
    {
      when: { en: "2009", ta: "2009" }, tag: "salem", icon: "trophy",
      title: { en: "Salem juniors win at the national camp", ta: "தேசிய முகாமில் சேலம் மாணவிகள் வெற்றி" },
      text: {
        en: "Four juniors from Cluny Matriculation Hr. Sec. School, Salem, represented Tamil Nadu at the National Level Training Camp 2009 in Bangalore and won the Best Team and Best Junior awards.",
        ta: "சேலம் க்ளூனி மெட்ரிகுலேஷன் மேல்நிலைப் பள்ளியின் நான்கு மாணவிகள், 2009 பெங்களூரு தேசியப் பயிற்சி முகாமில் தமிழ்நாட்டின் சார்பில் பங்கேற்று 'சிறந்த அணி', 'சிறந்த ஜூனியர்' விருதுகளை வென்றனர்."
      },
      source: { label: "Cluny Matric. Hr. Sec. School, Salem", url: "https://www.salemcluny.org/clubs/" }
    }
  ],

  /* ---------------------------------------------------------------------- */
  /* Photo gallery (home page). Put images in assets/img/gallery/ and list  */
  /* them here. The section stays hidden while this list is empty.          */
  /* Example:                                                               */
  /* { src: "assets/img/gallery/camp-2025.jpg",                              */
  /*   caption: { en: "District camp 2025", ta: "மாவட்ட முகாம் 2025" } }     */
  /* ---------------------------------------------------------------------- */
  gallery: []
};
