/* Important days for JRC units.
   Fixed dates use m (month 1-12) and d (day). Days that move every year use
   rule: { m, nth, wd } = the nth weekday (0 = Sunday … 6 = Saturday) of month m.
   cat: redcross | health | safety | environment | community
   Based on the "Dates of note" in the IRCS Guidelines for Junior & Youth Red Cross,
   with dates checked against the UN / WHO / IFRC observance calendars. */
window.DAYS = [
  { id: "youth", m: 1, d: 12, cat: "community", icon: "users",
    name: { en: "National Youth Day", ta: "தேசிய இளைஞர் தினம்" },
    why: { en: "Swami Vivekananda's birthday — a day to celebrate what young people can do.", ta: "சுவாமி விவேகானந்தரின் பிறந்த நாள் — இளைஞர்களின் ஆற்றலைக் கொண்டாடும் நாள்." },
    ideas: [{ en: "Enrol new Juniors and take the JRC pledge together.", ta: "புதிய உறுப்பினர்களைச் சேர்த்து, அனைவரும் இணைந்து JRC உறுதிமொழி எடுங்கள்." },
            { en: "Hold a 'young leaders' talk where students share one service idea each.", ta: "ஒவ்வொரு மாணவரும் ஒரு சேவை யோசனையைப் பகிரும் 'இளம் தலைவர்கள்' நிகழ்ச்சி நடத்துங்கள்." }] },
  { id: "cancer", m: 2, d: 4, cat: "health", icon: "heart",
    name: { en: "World Cancer Day", ta: "உலக புற்றுநோய் தினம்" },
    why: { en: "Many cancers can be prevented — tobacco is the biggest avoidable cause.", ta: "பல புற்றுநோய்களைத் தடுக்க முடியும் — புகையிலையே தவிர்க்கக்கூடிய முதன்மைக் காரணம்." },
    ideas: [{ en: "Poster contest: 'Say no to tobacco'.", ta: "'புகையிலைக்கு நோ' சுவரொட்டிப் போட்டி." },
            { en: "Invite a doctor to talk about healthy habits.", ta: "நல்ல பழக்கங்கள் பற்றிப் பேச ஒரு மருத்துவரை அழையுங்கள்." }] },
  { id: "vaccination", m: 3, d: 16, cat: "health", icon: "shield",
    name: { en: "National Vaccination Day", ta: "தேசிய தடுப்பூசி தினம்" },
    why: { en: "Vaccines protect children from polio, measles, tetanus and more.", ta: "போலியோ, தட்டம்மை, இரணஜன்னி போன்ற நோய்களிலிருந்து தடுப்பூசிகள் குழந்தைகளைக் காக்கின்றன." },
    ideas: [{ en: "Ask families to check that younger siblings' vaccinations are up to date.", ta: "இளைய உடன்பிறப்புகளின் தடுப்பூசி அட்டையைச் சரிபார்க்கக் குடும்பங்களிடம் சொல்லுங்கள்." },
            { en: "Make a classroom chart of the national immunisation schedule.", ta: "தேசிய தடுப்பூசி அட்டவணையை வகுப்பறை விளக்கப்படமாக உருவாக்குங்கள்." }] },
  { id: "water", m: 3, d: 22, cat: "environment", icon: "droplet",
    name: { en: "World Water Day", ta: "உலக தண்ணீர் தினம்" },
    why: { en: "Safe water prevents diarrhoea, typhoid and jaundice. Every drop saved counts.", ta: "பாதுகாப்பான குடிநீர் வயிற்றுப்போக்கு, டைபாய்டு, மஞ்சள் காமாலையைத் தடுக்கிறது. ஒவ்வொரு துளியும் முக்கியம்." },
    ideas: [{ en: "Check the school for leaking taps and report them.", ta: "பள்ளியில் ஒழுகும் குழாய்களைக் கண்டறிந்து தெரிவியுங்கள்." },
            { en: "Teach 'boil, cool, cover' for safe drinking water.", ta: "'காய்ச்சி, ஆற வைத்து, மூடி வை' — குடிநீர் பாதுகாப்பைக் கற்றுக் கொடுங்கள்." }] },
  { id: "tb", m: 3, d: 24, cat: "health", icon: "wind",
    name: { en: "World TB Day", ta: "உலக காசநோய் தினம்" },
    why: { en: "TB is curable. A cough lasting more than two weeks should be tested — free at government hospitals.", ta: "காசநோயைக் குணப்படுத்த முடியும். இரண்டு வாரங்களுக்கு மேல் இருமல் இருந்தால் பரிசோதிக்க வேண்டும் — அரசு மருத்துவமனைகளில் இலவசம்." },
    ideas: [{ en: "Teach cough etiquette: cover your cough with your elbow.", ta: "இருமும்போது முழங்கையால் மூடுவது போன்ற பழக்கங்களைக் கற்றுக் கொடுங்கள்." },
            { en: "Rally message: 'TB is curable — get tested, finish the treatment'.", ta: "பேரணி வாசகம்: 'காசநோய் குணமாகும் — பரிசோதியுங்கள், சிகிச்சையை முடியுங்கள்'." }] },
  { id: "health", m: 4, d: 7, cat: "health", icon: "heart-pulse", star: true,
    name: { en: "World Health Day", ta: "உலக சுகாதார தினம்" },
    why: { en: "WHO's founding day — each year has a theme for better health for all.", ta: "உலக சுகாதார நிறுவனம் தொடங்கிய நாள் — ஒவ்வொரு ஆண்டும் அனைவரின் நலனுக்காக ஒரு கருப்பொருள்." },
    ideas: [{ en: "Run a health check camp with a local PHC (height, weight, eyes).", ta: "அருகிலுள்ள ஆரம்ப சுகாதார நிலையத்துடன் உடல் பரிசோதனை முகாம் (உயரம், எடை, கண்)." },
            { en: "Quiz on this year's World Health Day theme.", ta: "இந்த ஆண்டின் கருப்பொருளில் வினாடி வினா நடத்துங்கள்." }] },
  { id: "earth", m: 4, d: 22, cat: "environment", icon: "globe",
    name: { en: "Earth Day", ta: "புவி தினம்" },
    why: { en: "A day to act for a cleaner, greener planet.", ta: "சுத்தமான, பசுமையான பூமிக்காகச் செயல்படும் நாள்." },
    ideas: [{ en: "Plant and adopt saplings in the school campus.", ta: "பள்ளி வளாகத்தில் மரக்கன்றுகளை நட்டு, பராமரிக்கப் பொறுப்பேற்றுக் கொள்ளுங்கள்." },
            { en: "Start a plastic-free lunch week.", ta: "நெகிழி இல்லாத மதிய உணவு வாரத்தைத் தொடங்குங்கள்." }] },
  { id: "malaria", m: 4, d: 25, cat: "health", icon: "bug",
    name: { en: "World Malaria Day", ta: "உலக மலேரியா தினம்" },
    why: { en: "Mosquitoes spread malaria and dengue. Removing stagnant water stops them breeding.", ta: "கொசுக்கள் மலேரியா, டெங்குவைப் பரப்புகின்றன. தேங்கிய நீரை அகற்றினால் அவை பெருகாது." },
    ideas: [{ en: "'Dry day' drive: empty pots, tyres, coconut shells around the school.", ta: "'உலர் நாள்': பள்ளியைச் சுற்றியுள்ள பானைகள், டயர்கள், தேங்காய் ஓடுகளில் உள்ள நீரை அகற்றுங்கள்." },
            { en: "Door-to-door leaflets on mosquito nets and repellents.", ta: "கொசுவலை, கொசு விரட்டி பற்றிய துண்டுப் பிரசுரங்களை வீடு வீடாகக் கொடுங்கள்." }] },
  { id: "hands", m: 5, d: 5, cat: "health", icon: "soap",
    name: { en: "World Hand Hygiene Day", ta: "உலக கை சுகாதார தினம்" },
    why: { en: "Clean hands stop germs that cause diarrhoea and infections.", ta: "சுத்தமான கைகள் வயிற்றுப்போக்கு, தொற்றுகளை உண்டாக்கும் கிருமிகளைத் தடுக்கின்றன." },
    ideas: [{ en: "Demonstrate the 7 steps of handwashing with the timer on this website.", ta: "இந்த இணையதளத்தின் டைமருடன் கை கழுவும் 7 படிகளைச் செய்து காட்டுங்கள்." },
            { en: "Put handwashing posters near every tap.", ta: "ஒவ்வொரு குழாய் அருகிலும் கை கழுவும் சுவரொட்டிகளை ஒட்டுங்கள்." }] },
  { id: "redcross", m: 5, d: 8, cat: "redcross", icon: "heart", star: true,
    name: { en: "World Red Cross & Red Crescent Day", ta: "உலக செஞ்சிலுவை & செம்பிறை தினம்" },
    why: { en: "Henry Dunant, founder of the Red Cross, was born on 8 May 1828. It is the most important day for every JRC unit.", ta: "செஞ்சிலுவை நிறுவனர் ஹென்றி டூனான்ட் 1828 மே 8 அன்று பிறந்தார். ஒவ்வொரு JRC அலகுக்கும் மிக முக்கியமான நாள்." },
    ideas: [{ en: "Hoist the Red Cross flag and retake the JRC pledge.", ta: "செஞ்சிலுவைக் கொடியேற்றி, JRC உறுதிமொழியை மீண்டும் எடுங்கள்." },
            { en: "Tell the story of Solferino and run the Red Cross quiz.", ta: "சால்ஃபெரினோ கதையைச் சொல்லி, செஞ்சிலுவை வினாடி வினா நடத்துங்கள்." }] },
  { id: "tobacco", m: 5, d: 31, cat: "health", icon: "x-circle",
    name: { en: "World No Tobacco Day", ta: "உலக புகையிலை எதிர்ப்பு தினம்" },
    why: { en: "Tobacco in any form — cigarettes, beedi, gutka — harms health and causes cancer.", ta: "சிகரெட், பீடி, குட்கா — எந்த வடிவிலும் புகையிலை உடல்நலத்தைக் கெடுத்து புற்றுநோயை உண்டாக்கும்." },
    ideas: [{ en: "Signature campaign: 'Our school is tobacco-free'.", ta: "கையெழுத்து இயக்கம்: 'எங்கள் பள்ளி புகையிலை இல்லாத பள்ளி'." },
            { en: "Skit on how to say no to peer pressure.", ta: "நண்பர்களின் அழுத்தத்துக்கு 'நோ' சொல்வது பற்றிய நாடகம்." }] },
  { id: "environment", m: 6, d: 5, cat: "environment", icon: "leaf", star: true,
    name: { en: "World Environment Day", ta: "உலக சுற்றுச்சூழல் தினம்" },
    why: { en: "Protecting nature protects our health — clean air, water and soil.", ta: "இயற்கையைக் காப்பது நம் நலத்தைக் காப்பதே — தூய காற்று, நீர், மண்." },
    ideas: [{ en: "Tree planting with the National Green Corps.", ta: "தேசிய பசுமைப் படையுடன் இணைந்து மரம் நடுதல்." },
            { en: "Collect and sort plastic waste for recycling.", ta: "நெகிழிக் கழிவுகளைச் சேகரித்து மறுசுழற்சிக்காகப் பிரியுங்கள்." }] },
  { id: "blood", m: 6, d: 14, cat: "redcross", icon: "droplet", star: true,
    name: { en: "World Blood Donor Day", ta: "உலக இரத்த தான தினம்" },
    why: { en: "A day to thank blood donors. One donation can help save several lives.", ta: "இரத்தக் கொடையாளர்களுக்கு நன்றி சொல்லும் நாள். ஒரு முறை கொடுக்கும் இரத்தம் பல உயிர்களைக் காக்கும்." },
    ideas: [{ en: "Help the district branch with a blood donation camp for parents and staff.", ta: "பெற்றோர், ஆசிரியர்களுக்கான இரத்த தான முகாமில் மாவட்டக் கிளைக்கு உதவுங்கள்." },
            { en: "Make 'thank you' cards for donors.", ta: "கொடையாளர்களுக்கு நன்றி அட்டைகள் செய்யுங்கள்." }] },
  { id: "drugs", m: 6, d: 26, cat: "community", icon: "shield",
    name: { en: "International Day against Drug Abuse", ta: "சர்வதேச போதைப்பொருள் எதிர்ப்பு தினம்" },
    why: { en: "Drugs and alcohol damage the brain and body, especially in young people.", ta: "போதைப்பொருள்களும் மதுவும் — குறிப்பாக இளம் வயதில் — மூளையையும் உடலையும் பாதிக்கின்றன." },
    ideas: [{ en: "Awareness rally with placards in the neighbourhood.", ta: "பதாகைகளுடன் விழிப்புணர்வுப் பேரணி." },
            { en: "Share the Tele-MANAS helpline 14416 for anyone who needs support.", ta: "உதவி தேவைப்படுவோருக்கு டெலி-மனஸ் உதவி எண் 14416-ஐப் பகிருங்கள்." }] },
  { id: "drowning", m: 7, d: 25, cat: "safety", icon: "waves",
    name: { en: "World Drowning Prevention Day", ta: "உலக நீரில் மூழ்குதல் தடுப்பு தினம்" },
    why: { en: "Rivers, dams, wells and quarry pits are risky — every year children drown while swimming alone.", ta: "ஆறுகள், அணைகள், கிணறுகள், கல்குவாரிக் குழிகள் ஆபத்தானவை — தனியாக நீந்தும் குழந்தைகள் ஆண்டுதோறும் மூழ்குகிறார்கள்." },
    ideas: [{ en: "Teach 'Reach, throw, don't go': rescue with a stick, rope or floating can — never jump in.", ta: "'நீட்டு, வீசு, குதிக்காதே': குச்சி, கயிறு, மிதக்கும் கேன் மூலம் மீட்குங்கள் — நீங்களே குதிக்காதீர்கள்." },
            { en: "Map unsafe water spots near the school and warn others.", ta: "பள்ளி அருகிலுள்ள ஆபத்தான நீர்நிலைகளைக் குறித்து மற்றவர்களை எச்சரியுங்கள்." }] },
  { id: "geneva", m: 8, d: 12, cat: "redcross", icon: "book", star: true,
    name: { en: "Geneva Conventions Day · International Youth Day", ta: "ஜெனீவா உடன்படிக்கை தினம் · சர்வதேச இளைஞர் தினம்" },
    why: { en: "The four Geneva Conventions, signed on 12 August 1949, protect the wounded, prisoners and civilians in war.", ta: "1949 ஆகஸ்ட் 12 அன்று கையெழுத்தான நான்கு ஜெனீவா உடன்படிக்கைகள் போரில் காயமடைந்தோர், கைதிகள், பொதுமக்களைப் பாதுகாக்கின்றன." },
    ideas: [{ en: "Speech, essay and drawing competitions (the IRCS TN Branch holds district and state rounds).", ta: "பேச்சு, கட்டுரை, ஓவியப் போட்டிகள் (இந்திய செஞ்சிலுவைச் சங்கத் தமிழ்நாடு கிளை மாவட்ட, மாநில அளவில் நடத்துகிறது)." },
            { en: "Explain why the red cross emblem must be respected.", ta: "செஞ்சிலுவைச் சின்னத்தை ஏன் மதிக்க வேண்டும் என விளக்குங்கள்." }] },
  { id: "humanitarian", m: 8, d: 19, cat: "redcross", icon: "hand-heart",
    name: { en: "World Humanitarian Day", ta: "உலக மனிதாபிமான தினம்" },
    why: { en: "Honours aid workers who help people in disasters and conflicts.", ta: "பேரிடர்களிலும் மோதல்களிலும் உதவும் தொண்டர்களைப் போற்றும் நாள்." },
    ideas: [{ en: "Invite a Red Cross volunteer to share their experience.", ta: "ஒரு செஞ்சிலுவைத் தன்னார்வலரை அழைத்து அனுபவங்களைக் கேளுங்கள்." },
            { en: "Collect clothes or school supplies for a relief drive.", ta: "நிவாரணத்துக்காக உடைகள் அல்லது பள்ளிப் பொருட்களைச் சேகரியுங்கள்." }] },
  { id: "teachers", m: 9, d: 5, cat: "community", icon: "school",
    name: { en: "Teachers' Day", ta: "ஆசிரியர் தினம்" },
    why: { en: "Dr. S. Radhakrishnan's birthday — thank your JRC counsellor!", ta: "டாக்டர் எஸ். ராதாகிருஷ்ணனின் பிறந்த நாள் — உங்கள் JRC ஆலோசக ஆசிரியருக்கு நன்றி சொல்லுங்கள்!" },
    ideas: [{ en: "Juniors write thank-you notes to counsellors.", ta: "மாணவர்கள் ஆலோசக ஆசிரியர்களுக்கு நன்றிக் கடிதம் எழுதலாம்." },
            { en: "Share a photo story of the unit's year.", ta: "அலகின் ஓராண்டுச் செயல்பாடுகளைப் புகைப்படக் கதையாகப் பகிருங்கள்." }] },
  { id: "firstaid", rule: { m: 9, nth: 2, wd: 6 }, cat: "redcross", icon: "kit", star: true,
    name: { en: "World First Aid Day", ta: "உலக முதலுதவி தினம்" },
    why: { en: "Marked by the IFRC on the second Saturday of September — first aid saves lives.", ta: "செப்டம்பர் இரண்டாம் சனிக்கிழமை IFRC கொண்டாடுகிறது — முதலுதவி உயிர்களைக் காக்கிறது." },
    ideas: [{ en: "First aid demonstration: bandaging, CPR rhythm, recovery position.", ta: "முதலுதவி செய்முறை: கட்டுப்போடுதல், CPR தாளம், மீட்பு நிலை." },
            { en: "Check and refill the school first aid box.", ta: "பள்ளி முதலுதவிப் பெட்டியைச் சரிபார்த்து நிரப்புங்கள்." }] },
  { id: "snakebite", m: 9, d: 19, cat: "safety", icon: "snake",
    name: { en: "International Snakebite Awareness Day", ta: "சர்வதேச பாம்புக்கடி விழிப்புணர்வு தினம்" },
    why: { en: "Snake bites are common in farm areas. Quick hospital treatment with anti-snake venom saves lives.", ta: "விவசாயப் பகுதிகளில் பாம்புக்கடி அதிகம். பாம்பு விஷ முறிவு மருந்துடன் உடனடி மருத்துவமனைச் சிகிச்சை உயிரைக் காக்கும்." },
    ideas: [{ en: "Teach 'Do it R.I.G.H.T.' — Reassure, Immobilise, Get to Hospital, Tell the doctor.", ta: "'R.I.G.H.T.' — தைரியம் கொடு, அசையாமல் வை, மருத்துவமனைக்கு விரை, மருத்துவரிடம் சொல் — கற்றுக் கொடுங்கள்." },
            { en: "Bust myths: no cutting, sucking or tight bands.", ta: "தவறான நம்பிக்கைகளை உடையுங்கள்: வெட்டுவது, உறிஞ்சுவது, இறுக்கிக் கட்டுவது கூடாது." }] },
  { id: "rabies", m: 9, d: 28, cat: "health", icon: "paw",
    name: { en: "World Rabies Day", ta: "உலக வெறிநாய்க்கடி தடுப்பு தினம்" },
    why: { en: "Rabies can be prevented completely: wash the bite for 15 minutes and take all vaccine doses.", ta: "வெறிநோயை முழுமையாகத் தடுக்கலாம்: கடியை 15 நிமிடம் கழுவி, தடுப்பூசியின் அனைத்துத் தவணைகளையும் போடுங்கள்." },
    ideas: [{ en: "Demonstrate washing a bite wound with soap and running water.", ta: "சோப்பு, ஓடும் நீரால் கடிக்காயத்தைக் கழுவுவதைச் செய்து காட்டுங்கள்." },
            { en: "Remind pet owners to vaccinate their dogs every year.", ta: "செல்லப்பிராணி வளர்ப்போர் ஆண்டுதோறும் நாய்க்குத் தடுப்பூசி போட நினைவூட்டுங்கள்." }] },
  { id: "heart", m: 9, d: 29, cat: "health", icon: "heart-pulse",
    name: { en: "World Heart Day", ta: "உலக இதய தினம்" },
    why: { en: "Exercise, less salt and oil, and no tobacco keep the heart healthy. CPR can restart a stopped heart.", ta: "உடற்பயிற்சி, குறைந்த உப்பு–எண்ணெய், புகையிலை தவிர்ப்பு இதயத்தைக் காக்கும். நின்ற இதயத்தை CPR மீண்டும் இயக்க உதவும்." },
    ideas: [{ en: "Hands-only CPR practice session for students and parents.", ta: "மாணவர்களுக்கும் பெற்றோருக்கும் 'கைகளால் மட்டும் CPR' பயிற்சி." },
            { en: "A morning walk or yoga event.", ta: "காலை நடைப்பயணம் அல்லது யோகா நிகழ்ச்சி." }] },
  { id: "nvbdd", m: 10, d: 1, cat: "redcross", icon: "droplet",
    name: { en: "National Voluntary Blood Donation Day", ta: "தேசிய தன்னார்வ இரத்த தான தினம்" },
    why: { en: "Healthy adults aged 18–65 can donate blood; every donation should be voluntary and unpaid.", ta: "18–65 வயதுடைய ஆரோக்கியமான பெரியவர்கள் இரத்த தானம் செய்யலாம்; தானம் தன்னார்வமாகவும் கட்டணமின்றியும் இருக்க வேண்டும்." },
    ideas: [{ en: "Build a list of willing donors among parents and teachers.", ta: "பெற்றோர், ஆசிரியர்களில் விருப்பமுள்ள கொடையாளர் பட்டியலைத் தயாரியுங்கள்." },
            { en: "Teach blood groups with the explorer on this website.", ta: "இந்த இணையதளத்தில் உள்ள கருவியுடன் இரத்த வகைகளைக் கற்றுக் கொடுங்கள்." }] },
  { id: "swachh", m: 10, d: 2, cat: "environment", icon: "sparkles",
    name: { en: "Gandhi Jayanti · Swachh Bharat Diwas", ta: "காந்தி ஜெயந்தி · தூய்மை பாரத தினம்" },
    why: { en: "Gandhiji's birthday is observed with cleanliness and service.", ta: "காந்தியடிகளின் பிறந்த நாள் தூய்மையுடனும் சேவையுடனும் அனுசரிக்கப்படுகிறது." },
    ideas: [{ en: "Clean-up of the school, a temple or a public place nearby.", ta: "பள்ளி, அருகிலுள்ள கோயில் அல்லது பொது இடத்தைச் சுத்தம் செய்யுங்கள்." },
            { en: "Talk on toilets, hygiene and waste segregation.", ta: "கழிப்பறைச் சுகாதாரம், குப்பை பிரித்தல் பற்றிய உரை." }] },
  { id: "mental", m: 10, d: 10, cat: "health", icon: "smile",
    name: { en: "World Mental Health Day", ta: "உலக மனநல தினம்" },
    why: { en: "Feelings matter. Talking to someone you trust helps — and help is always available.", ta: "உணர்வுகள் முக்கியம். நம்பிக்கையானவரிடம் பேசுவது உதவும் — உதவி எப்போதும் கிடைக்கும்." },
    ideas: [{ en: "A 'kindness wall' where students write positive notes.", ta: "மாணவர்கள் நல்ல வார்த்தைகளை எழுதும் 'அன்புச் சுவர்'." },
            { en: "Share Tele-MANAS (14416), a free 24×7 helpline.", ta: "இலவச 24×7 உதவி எண் டெலி-மனஸ் (14416)-ஐப் பகிருங்கள்." }] },
  { id: "drr", m: 10, d: 13, cat: "safety", icon: "lifebuoy", star: true,
    name: { en: "International Day for Disaster Risk Reduction", ta: "சர்வதேச பேரிடர் அபாயக் குறைப்பு தினம்" },
    why: { en: "Being prepared reduces harm from floods, fires, heatwaves and storms.", ta: "முன்னேற்பாடு வெள்ளம், தீ, வெப்ப அலை, புயல் பாதிப்புகளைக் குறைக்கும்." },
    ideas: [{ en: "School evacuation mock drill with the fire service.", ta: "தீயணைப்புத் துறையுடன் பள்ளி வெளியேற்ற ஒத்திகை." },
            { en: "Play the 'pack the emergency bag' game on this website.", ta: "இந்த இணையதளத்தின் 'அவசரப் பை' விளையாட்டை விளையாடுங்கள்." }] },
  { id: "handwashing", m: 10, d: 15, cat: "health", icon: "soap",
    name: { en: "Global Handwashing Day", ta: "உலக கை கழுவும் தினம்" },
    why: { en: "Washing hands with soap is one of the cheapest ways to prevent disease.", ta: "சோப்பால் கை கழுவுவது நோய்களைத் தடுக்கும் மிக எளிய வழிகளில் ஒன்று." },
    ideas: [{ en: "Handwashing relay: every class practises the 7 steps.", ta: "ஒவ்வொரு வகுப்பும் 7 படிகளைப் பயிற்சி செய்யும் கை கழுவும் தொடர் நிகழ்வு." },
            { en: "Make simple soap-on-a-rope stations at taps.", ta: "குழாய்களில் கயிற்றில் கட்டிய சோப்பு வைக்கும் ஏற்பாடு செய்யுங்கள்." }] },
  { id: "food", m: 10, d: 16, cat: "health", icon: "leaf",
    name: { en: "World Food Day", ta: "உலக உணவு தினம்" },
    why: { en: "A balanced diet — cereals, pulses, vegetables, fruits and milk — helps children grow strong.", ta: "தானியம், பருப்பு, காய்கறி, பழம், பால் கொண்ட சமச்சீர் உணவு குழந்தைகள் வலிமையாக வளர உதவும்." },
    ideas: [{ en: "'Healthy tiffin' day with local millets and fruits.", ta: "உள்ளூர் சிறுதானியங்கள், பழங்களுடன் 'ஆரோக்கிய டிபன்' நாள்." },
            { en: "Talk on not wasting food.", ta: "உணவை வீணாக்காமை பற்றிய உரை." }] },
  { id: "children", m: 11, d: 14, cat: "community", icon: "smile",
    name: { en: "Children's Day · World Diabetes Day", ta: "குழந்தைகள் தினம் · உலக நீரிழிவு தினம்" },
    why: { en: "Pandit Nehru's birthday, and a reminder that active play and less sugar prevent diabetes.", ta: "பண்டித நேருவின் பிறந்த நாள்; சுறுசுறுப்பான விளையாட்டும் குறைந்த சர்க்கரையும் நீரிழிவைத் தடுக்கும் என்ற நினைவூட்டல்." },
    ideas: [{ en: "Games and sports hour for all classes.", ta: "எல்லா வகுப்புகளுக்கும் விளையாட்டு நேரம்." },
            { en: "Visit a children's home with books and games.", ta: "புத்தகங்கள், விளையாட்டுப் பொருட்களுடன் ஒரு குழந்தைகள் இல்லத்துக்குச் செல்லுங்கள்." }] },
  { id: "road", rule: { m: 11, nth: 3, wd: 0 }, cat: "safety", icon: "car",
    name: { en: "World Day of Remembrance for Road Traffic Victims", ta: "சாலை விபத்தில் உயிரிழந்தோர் நினைவு தினம்" },
    why: { en: "Observed on the third Sunday of November. Helmets, seat belts and safe speeds save lives.", ta: "நவம்பர் மூன்றாம் ஞாயிறு அனுசரிக்கப்படுகிறது. தலைக்கவசம், சீட் பெல்ட், பாதுகாப்பான வேகம் உயிர்களைக் காக்கும்." },
    ideas: [{ en: "Road safety rally: 'Helmet on, life on'.", ta: "சாலைப் பாதுகாப்புப் பேரணி: 'தலைக்கவசம் உயிர்க்கவசம்'." },
            { en: "Teach the Good Samaritan law — helpers are protected.", ta: "நல்ல சமாரியன் சட்டத்தைக் கற்றுக் கொடுங்கள் — உதவுபவர்கள் பாதுகாக்கப்படுகிறார்கள்." }] },
  { id: "aids", m: 12, d: 1, cat: "health", icon: "heart", star: true,
    name: { en: "World AIDS Day", ta: "உலக எய்ட்ஸ் தினம்" },
    why: { en: "HIV can be prevented and treated. Stigma and discrimination hurt — kindness helps.", ta: "எச்.ஐ.வி-யைத் தடுக்கவும் சிகிச்சை அளிக்கவும் முடியும். களங்கமும் பாகுபாடும் காயப்படுத்தும் — அன்பே உதவும்." },
    ideas: [{ en: "Red ribbon awareness rally.", ta: "சிவப்பு ரிப்பன் விழிப்புணர்வுப் பேரணி." },
            { en: "Myth-busting talk with a counsellor from the ICTC centre.", ta: "ICTC மைய ஆலோசகருடன் தவறான நம்பிக்கைகளை உடைக்கும் உரை." }] },
  { id: "disability", m: 12, d: 3, cat: "community", icon: "users",
    name: { en: "International Day of Persons with Disabilities", ta: "சர்வதேச மாற்றுத்திறனாளிகள் தினம்" },
    why: { en: "Inclusion means everyone can take part — at school, in sport and in service.", ta: "அனைவரும் பள்ளியிலும் விளையாட்டிலும் சேவையிலும் பங்கேற்பதே உள்ளடக்கம்." },
    ideas: [{ en: "Visit a special school and play together.", ta: "சிறப்புப் பள்ளிக்குச் சென்று இணைந்து விளையாடுங்கள்." },
            { en: "Check your school for ramps and accessible toilets.", ta: "பள்ளியில் சாய்வுதளம், அணுகக்கூடிய கழிப்பறை உள்ளதா எனப் பாருங்கள்." }] },
  { id: "volunteer", m: 12, d: 5, cat: "redcross", icon: "hand-heart", star: true,
    name: { en: "International Volunteer Day", ta: "சர்வதேச தன்னார்வலர் தினம்" },
    why: { en: "Voluntary service is a Red Cross principle — thank every Junior who gave their time.", ta: "தன்னார்வ சேவை ஒரு செஞ்சிலுவைக் கோட்பாடு — நேரம் ஒதுக்கிய ஒவ்வொரு உறுப்பினருக்கும் நன்றி சொல்லுங்கள்." },
    ideas: [{ en: "Award certificates to the year's most active Juniors.", ta: "ஆண்டின் சிறந்த உறுப்பினர்களுக்குச் சான்றிதழ் வழங்குங்கள்." },
            { en: "One-hour service for the school community.", ta: "பள்ளிச் சமூகத்துக்காக ஒரு மணி நேர சேவை." }] }
];

window.DAYS_CAT = {
  redcross: { en: "Red Cross", ta: "செஞ்சிலுவை", cls: "badge-red" },
  health: { en: "Health", ta: "உடல்நலம்", cls: "badge-health" },
  safety: { en: "Safety", ta: "பாதுகாப்பு", cls: "badge-gold" },
  environment: { en: "Environment", ta: "சுற்றுச்சூழல்", cls: "badge-health" },
  community: { en: "Youth & community", ta: "இளைஞர் & சமூகம்", cls: "badge-friend" }
};

/* Date helpers */
window.DAYS_UTIL = (function () {
  function dateIn(day, year) {
    if (day.rule) {
      var r = day.rule, first = new Date(year, r.m - 1, 1);
      var offset = (r.wd - first.getDay() + 7) % 7;
      return new Date(year, r.m - 1, 1 + offset + (r.nth - 1) * 7);
    }
    return new Date(year, day.m - 1, day.d);
  }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  /** Next occurrence (today counts). */
  function next(day, from) {
    var t = from || today(), d = dateIn(day, t.getFullYear());
    if (d < t) d = dateIn(day, t.getFullYear() + 1);
    return d;
  }
  function daysUntil(d, from) { return Math.round((d - (from || today())) / 86400000); }
  function upcoming(n, from) {
    return window.DAYS.map(function (day) { return { day: day, date: next(day, from) }; })
      .sort(function (a, b) { return a.date - b.date; }).slice(0, n || 3);
  }
  function ics(day) {
    var d = next(day), pad = function (x) { return String(x).padStart(2, "0"); };
    var ymd = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    var end = new Date(d.getTime() + 86400000);
    var ymd2 = end.getFullYear() + pad(end.getMonth() + 1) + pad(end.getDate());
    var rrule = day.rule
      ? "RRULE:FREQ=YEARLY;BYMONTH=" + day.rule.m + ";BYDAY=" + day.rule.nth + ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][day.rule.wd]
      : "RRULE:FREQ=YEARLY";
    return ["BEGIN:VEVENT", "UID:" + day.id + "@jrc-salem", "DTSTAMP:" + ymd + "T000000Z",
      "DTSTART;VALUE=DATE:" + ymd, "DTEND;VALUE=DATE:" + ymd2, rrule,
      "SUMMARY:" + day.name.en, "DESCRIPTION:" + day.why.en.replace(/,/g, "\\,"), "END:VEVENT"].join("\r\n");
  }
  function icsFile(days) {
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//JRC Salem//Important Days//EN", "CALSCALE:GREGORIAN"]
      .concat(days.map(ics), ["END:VCALENDAR"]).join("\r\n");
  }
  function download(name, text) {
    var blob = new Blob([text], { type: "text/calendar" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  return { dateIn: dateIn, next: next, daysUntil: daysUntil, upcoming: upcoming, icsFile: icsFile, download: download, today: today };
})();
