/* First aid content — for learning; it does not replace hands-on training.
   Based on standard first aid practice (IFRC International First Aid guidelines,
   Indian First Aid Manual, WHO advice on bites, India's snakebite protocol).
   cat: critical | injury | bites | environment | everyday */
window.FIRST_AID = [
  { id: "check-call", cat: "critical", icon: "list",
    title: { en: "Check & call (DRSABC)", ta: "சரிபார்த்து அழைக்கவும் (DRSABC)" },
    summary: { en: "The first thing to do in any emergency.", ta: "எந்த அவசரத்திலும் முதலில் செய்ய வேண்டியது." },
    steps: [
      { en: "Danger — make sure the place is safe for you, the person and others. Don't become a second casualty.", ta: "ஆபத்து — உங்களுக்கும், பாதிக்கப்பட்டவருக்கும், மற்றவர்களுக்கும் அந்த இடம் பாதுகாப்பானதா எனப் பாருங்கள். நீங்களும் பாதிக்கப்படக் கூடாது." },
      { en: "Response — tap their shoulders and ask loudly, “Are you okay?”", ta: "பதில் — தோள்களைத் தட்டி, சத்தமாக “நலமாக இருக்கிறீர்களா?” என்று கேளுங்கள்." },
      { en: "Send for help — call 108 (or 112). Ask someone to bring the first aid kit.", ta: "உதவிக்கு அழையுங்கள் — 108 (அல்லது 112) அழையுங்கள். முதலுதவிப் பெட்டியைக் கொண்டு வரச் சொல்லுங்கள்." },
      { en: "Airway — gently tilt the head back and lift the chin.", ta: "சுவாசப்பாதை — தலையை மெதுவாகப் பின்னால் சாய்த்து, தாடையை உயர்த்துங்கள்." },
      { en: "Breathing — look, listen and feel for normal breathing for up to 10 seconds.", ta: "சுவாசம் — 10 விநாடிகள் வரை இயல்பான சுவாசம் உள்ளதா எனப் பாருங்கள், கேளுங்கள், உணருங்கள்." },
      { en: "CPR — if they are not breathing normally, start chest compressions straight away.", ta: "CPR — இயல்பாகச் சுவாசிக்கவில்லை என்றால், உடனே மார்பு அழுத்தங்களைத் தொடங்குங்கள்." }
    ],
    donts: [
      { en: "Don't move an injured person unless there is danger such as fire, traffic or water.", ta: "தீ, போக்குவரத்து, நீர் போன்ற ஆபத்து இல்லாவிட்டால் காயமடைந்தவரை நகர்த்தாதீர்கள்." },
      { en: "Don't give food or water to someone who is not fully awake.", ta: "முழு நினைவில் இல்லாதவருக்கு உணவோ தண்ணீரோ கொடுக்காதீர்கள்." }
    ],
    call: { en: "Always call 108 if the person does not respond.", ta: "பதில் இல்லையென்றால் எப்போதும் 108 அழையுங்கள்." } },

  { id: "cpr-steps", cat: "critical", icon: "heart-pulse",
    title: { en: "CPR — not breathing", ta: "CPR — சுவாசம் இல்லை" },
    summary: { en: "Push hard and fast in the centre of the chest.", ta: "மார்பின் நடுவில் வேகமாகவும் அழுத்தமாகவும் அழுத்துங்கள்." },
    steps: [
      { en: "Call 108 or 112 (or ask someone to) and put the phone on speaker.", ta: "108 அல்லது 112 அழையுங்கள் (அல்லது ஒருவரை அழைக்கச் சொல்லுங்கள்); ஸ்பீக்கரில் வையுங்கள்." },
      { en: "Lay the person on their back on a firm, flat surface.", ta: "அவரைக் கடினமான, சமமான தரையில் மல்லாந்து படுக்க வையுங்கள்." },
      { en: "Put the heel of one hand on the centre of the chest, the other hand on top, fingers locked.", ta: "ஒரு கையின் உள்ளங்கை அடிப்பகுதியை மார்பின் நடுவில் வைத்து, மற்றொரு கையை அதன் மேல் வைத்து விரல்களைக் கோர்த்துக் கொள்ளுங்கள்." },
      { en: "Keep your arms straight and push down hard, about 5–6 cm, then let the chest rise fully.", ta: "கைகளை நேராக வைத்து, சுமார் 5–6 செ.மீ. அழுத்தி, பிறகு மார்பு முழுமையாக மேலே வர விடுங்கள்." },
      { en: "Push fast: 100 to 120 times a minute. Practise the rhythm with the trainer on this page.", ta: "வேகமாக: நிமிடத்துக்கு 100 முதல் 120 முறை. இந்தப் பக்கத்தின் பயிற்சிக் கருவியில் தாளத்தைப் பழகுங்கள்." },
      { en: "If you are trained, give 2 rescue breaths after every 30 compressions. If not, keep doing hands-only CPR.", ta: "பயிற்சி பெற்றவர் என்றால் ஒவ்வொரு 30 அழுத்தத்துக்கும் பின் 2 மூச்சுகள் கொடுங்கள். இல்லையெனில் கைகளால் மட்டும் CPR தொடருங்கள்." },
      { en: "Don't stop until help arrives or the person starts breathing normally. If an AED arrives, switch it on and follow its voice.", ta: "உதவி வரும் வரை அல்லது இயல்பாகச் சுவாசிக்கத் தொடங்கும் வரை நிறுத்தாதீர்கள். AED கருவி வந்தால், இயக்கி அதன் குரல் வழிகாட்டலைப் பின்பற்றுங்கள்." }
    ],
    donts: [
      { en: "Don't pause compressions for more than 10 seconds.", ta: "அழுத்தங்களை 10 விநாடிகளுக்கு மேல் நிறுத்தாதீர்கள்." },
      { en: "Don't be afraid of hurting them — doing CPR is far better than doing nothing.", ta: "காயப்படுத்திவிடுவோமோ என்று பயப்படாதீர்கள் — எதுவும் செய்யாமல் இருப்பதைவிட CPR செய்வது மிகச் சிறந்தது." },
      { en: "For children use one or two hands; for babies use two fingers. Learn this in a hands-on class.", ta: "குழந்தைகளுக்கு ஒன்று அல்லது இரண்டு கைகள்; கைக்குழந்தைகளுக்கு இரண்டு விரல்கள். இதை நேரடிப் பயிற்சியில் கற்றுக்கொள்ளுங்கள்." }
    ],
    call: { en: "Call 108 before you start — or have someone call while you push.", ta: "தொடங்கும் முன் 108 அழையுங்கள் — அல்லது நீங்கள் அழுத்தும்போது மற்றொருவர் அழைக்கட்டும்." } },

  { id: "choking", cat: "critical", icon: "wind",
    title: { en: "Choking", ta: "தொண்டையில் அடைப்பு" },
    summary: { en: "Back blows and abdominal thrusts.", ta: "முதுகில் தட்டுதல், வயிற்றில் அழுத்துதல்." },
    steps: [
      { en: "Ask, “Are you choking?” If they can cough, encourage them to keep coughing.", ta: "“தொண்டையில் சிக்கியதா?” என்று கேளுங்கள். இருமல் வந்தால், தொடர்ந்து இரும ஊக்குவியுங்கள்." },
      { en: "If they cannot cough, speak or breathe: stand behind them and lean them forward.", ta: "இரும, பேச, சுவாசிக்க முடியவில்லை என்றால்: பின்னால் நின்று அவரை முன்னால் குனிய வையுங்கள்." },
      { en: "Give up to 5 firm back blows between the shoulder blades with the heel of your hand.", ta: "உள்ளங்கை அடிப்பகுதியால் தோள்பட்டைகளுக்கு இடையில் 5 முறை வரை உறுதியாகத் தட்டுங்கள்." },
      { en: "If still choking, give up to 5 abdominal thrusts: fist just above the belly button, pull sharply in and up.", ta: "இன்னும் அடைப்பு இருந்தால், 5 முறை வரை வயிற்று அழுத்தம்: தொப்புளுக்குச் சற்று மேலே முஷ்டியை வைத்து, உள்ளேயும் மேலேயும் வேகமாக இழுங்கள்." },
      { en: "Keep repeating 5 back blows and 5 abdominal thrusts.", ta: "5 முதுகுத் தட்டுகளும் 5 வயிற்று அழுத்தங்களும் மாறி மாறிச் செய்யுங்கள்." },
      { en: "If they become unresponsive, call 108 and start CPR.", ta: "நினைவிழந்தால், 108 அழைத்து CPR தொடங்குங்கள்." }
    ],
    donts: [
      { en: "Don't put your fingers blindly into their mouth.", ta: "பார்க்காமல் வாய்க்குள் விரலை விடாதீர்கள்." },
      { en: "Don't give water — it can make things worse.", ta: "தண்ணீர் கொடுக்காதீர்கள் — நிலைமை மோசமாகலாம்." },
      { en: "Never give abdominal thrusts to a baby under 1 year — use back blows and chest thrusts.", ta: "1 வயதுக்குட்பட்ட குழந்தைக்கு வயிற்று அழுத்தம் கூடாது — முதுகுத் தட்டும் மார்பு அழுத்தமும் மட்டும்." }
    ],
    call: { en: "Call 108 if the blockage does not clear. Anyone given abdominal thrusts should see a doctor.", ta: "அடைப்பு நீங்கவில்லை என்றால் 108 அழையுங்கள். வயிற்று அழுத்தம் கொடுக்கப்பட்ட அனைவரும் மருத்துவரைப் பார்க்க வேண்டும்." } },

  { id: "bleeding", cat: "critical", icon: "droplet",
    title: { en: "Severe bleeding", ta: "அதிக இரத்தப்போக்கு" },
    summary: { en: "Press hard on the wound and keep pressing.", ta: "காயத்தின் மீது அழுத்தமாக அழுத்திக்கொண்டே இருங்கள்." },
    steps: [
      { en: "Protect yourself — wear gloves or use a plastic bag if you have one.", ta: "உங்களைப் பாதுகாத்துக் கொள்ளுங்கள் — கையுறை அல்லது நெகிழிப் பை பயன்படுத்துங்கள்." },
      { en: "Press firmly and directly on the wound with a clean cloth or pad.", ta: "சுத்தமான துணி அல்லது பஞ்சுத் திண்டால் காயத்தின் மீது நேரடியாக அழுத்துங்கள்." },
      { en: "Keep pressing without letting go for at least 10 minutes.", ta: "குறைந்தது 10 நிமிடங்கள் விடாமல் அழுத்திக்கொண்டே இருங்கள்." },
      { en: "If blood soaks through, don't remove the pad — put another one on top and keep pressing.", ta: "இரத்தம் ஊறி வந்தால் திண்டை எடுக்காதீர்கள் — அதன் மேல் இன்னொன்றை வைத்து அழுத்துங்கள்." },
      { en: "Help them lie down and keep them warm and calm.", ta: "அவரைப் படுக்க வைத்து, கதகதப்பாகவும் அமைதியாகவும் வையுங்கள்." },
      { en: "When bleeding is controlled, tie a firm (not tight) bandage over the pad.", ta: "இரத்தம் கட்டுப்பட்டதும், திண்டின் மேல் உறுதியாக (இறுக்கமாக அல்ல) கட்டுப் போடுங்கள்." }
    ],
    donts: [
      { en: "Don't pull out an object stuck in the wound — press around it.", ta: "காயத்தில் குத்தியுள்ள பொருளை வெளியே எடுக்காதீர்கள் — அதைச் சுற்றி அழுத்துங்கள்." },
      { en: "Don't put turmeric, coffee powder, ash or mud on a wound.", ta: "காயத்தில் மஞ்சள், காபித் தூள், சாம்பல், மண் போடாதீர்கள்." },
      { en: "Don't keep lifting the pad to check.", ta: "சோதிப்பதற்காகத் திண்டை அடிக்கடி தூக்காதீர்கள்." }
    ],
    call: { en: "Call 108 straight away for heavy bleeding that does not stop.", ta: "நிற்காத அதிக இரத்தப்போக்குக்கு உடனே 108 அழையுங்கள்." } },

  { id: "cuts", cat: "injury", icon: "bandage",
    title: { en: "Cuts & grazes", ta: "சிறு வெட்டுகள், சிராய்ப்புகள்" },
    summary: { en: "Clean, cover and watch for infection.", ta: "சுத்தம் செய்து, மூடி, தொற்றைக் கவனியுங்கள்." },
    steps: [
      { en: "Wash your hands first.", ta: "முதலில் உங்கள் கைகளைக் கழுவுங்கள்." },
      { en: "Rinse the wound under clean running water.", ta: "காயத்தைச் சுத்தமான ஓடும் நீரில் கழுவுங்கள்." },
      { en: "Gently clean around it with soap and water and pat dry.", ta: "சுற்றிலும் சோப்பு நீரால் மெதுவாகச் சுத்தம் செய்து, ஒற்றி உலர்த்துங்கள்." },
      { en: "Press with a clean cloth to stop minor bleeding.", ta: "சிறு இரத்தப்போக்கை நிறுத்தச் சுத்தமான துணியால் அழுத்துங்கள்." },
      { en: "Cover with a clean dressing or plaster.", ta: "சுத்தமான கட்டு அல்லது பிளாஸ்டரால் மூடுங்கள்." }
    ],
    donts: [
      { en: "Don't put cotton wool directly on a wound — the fibres stick.", ta: "பஞ்சை நேரடியாகக் காயத்தில் வைக்காதீர்கள் — இழைகள் ஒட்டிக்கொள்ளும்." },
      { en: "Don't apply turmeric, ash, mud or coffee powder.", ta: "மஞ்சள், சாம்பல், மண், காபித் தூள் போடாதீர்கள்." }
    ],
    call: { en: "See a doctor if the cut is deep or gaping, dirty, from rusty metal or an animal, or gets red, swollen and painful. Ask about a tetanus injection.", ta: "வெட்டு ஆழமாக அல்லது பிளந்து இருந்தால், அழுக்காக இருந்தால், துருப்பிடித்த உலோகம் அல்லது விலங்கால் ஏற்பட்டிருந்தால், சிவந்து வீங்கி வலித்தால் மருத்துவரைப் பாருங்கள். இரணஜன்னி (டெட்டனஸ்) ஊசி பற்றிக் கேளுங்கள்." } },

  { id: "burns", cat: "injury", icon: "flame",
    title: { en: "Burns & scalds", ta: "தீக்காயம், சுடுநீர்க் காயம்" },
    summary: { en: "Cool with running water for 20 minutes.", ta: "ஓடும் நீரில் 20 நிமிடம் குளிர்விக்கவும்." },
    steps: [
      { en: "Stop the burning — move away from the heat. If clothes catch fire: Stop, Drop and Roll.", ta: "எரிவதை நிறுத்துங்கள் — வெப்பத்திலிருந்து விலகுங்கள். உடையில் தீப்பிடித்தால்: நில், விழு, உருள்." },
      { en: "Cool the burn under cool running water for 20 minutes.", ta: "தீக்காயத்தைக் குளிர்ந்த ஓடும் நீரில் 20 நிமிடம் குளிர்வியுங்கள்." },
      { en: "Remove rings, watches and tight clothing near the burn, unless stuck to the skin.", ta: "தோலில் ஒட்டாமல் இருந்தால், காயத்தின் அருகிலுள்ள மோதிரம், கடிகாரம், இறுக்கமான உடைகளை அகற்றுங்கள்." },
      { en: "Cover loosely with cling film or a clean, non-fluffy cloth.", ta: "கிளிங் ஃபிலிம் அல்லது பஞ்சு உதிராத சுத்தமான துணியால் தளர்வாக மூடுங்கள்." },
      { en: "Keep the person warm — cool the burn, not the whole body.", ta: "அவரைக் கதகதப்பாக வையுங்கள் — காயத்தை மட்டுமே குளிர்விக்க வேண்டும், உடல் முழுவதையும் அல்ல." },
      { en: "For chemical burns, rinse with plenty of running water for at least 20 minutes.", ta: "இரசாயனக் காயத்துக்கு, குறைந்தது 20 நிமிடம் நிறைய ஓடும் நீரில் கழுவுங்கள்." }
    ],
    donts: [
      { en: "Don't use ice, toothpaste, butter, oil, ink or eggs.", ta: "ஐஸ், பற்பசை, வெண்ணெய், எண்ணெய், மை, முட்டை போடாதீர்கள்." },
      { en: "Don't burst blisters.", ta: "கொப்புளங்களை உடைக்காதீர்கள்." },
      { en: "Don't pull off clothing stuck to the burn.", ta: "காயத்தில் ஒட்டியுள்ள உடையை இழுக்காதீர்கள்." }
    ],
    call: { en: "Get medical help for burns bigger than the person's palm, burns on the face, hands, feet or private parts, electrical or chemical burns, and any burn on a young child.", ta: "உள்ளங்கையைவிடப் பெரிய காயம், முகம், கை, கால், அந்தரங்க உறுப்புகளில் காயம், மின்சார/இரசாயனக் காயம், சிறு குழந்தைகளின் எந்தக் காயத்துக்கும் மருத்துவ உதவி பெறுங்கள்." } },

  { id: "nosebleed", cat: "everyday", icon: "droplet",
    title: { en: "Nosebleed", ta: "மூக்கில் இரத்தம் வடிதல்" },
    summary: { en: "Lean forward and pinch the soft part.", ta: "முன்னால் குனிந்து, மூக்கின் மென்பகுதியைப் பிடியுங்கள்." },
    steps: [
      { en: "Sit down and lean forward.", ta: "உட்கார்ந்து முன்னால் குனியுங்கள்." },
      { en: "Pinch the soft part of the nose, just below the bony bridge.", ta: "மூக்கு எலும்புக்குச் சற்றுக் கீழே உள்ள மென்மையான பகுதியை அழுத்திப் பிடியுங்கள்." },
      { en: "Breathe through the mouth and keep pinching for 10–15 minutes without letting go.", ta: "வாயால் சுவாசித்து, 10–15 நிமிடம் விடாமல் பிடித்துக்கொள்ளுங்கள்." },
      { en: "Spit out any blood instead of swallowing it.", ta: "இரத்தத்தை விழுங்காமல் துப்புங்கள்." },
      { en: "Afterwards, avoid blowing the nose or heavy exercise for a few hours.", ta: "பிறகு சில மணி நேரம் மூக்கைச் சிந்துவதையும் கடின உடற்பயிற்சியையும் தவிருங்கள்." }
    ],
    donts: [
      { en: "Don't tilt the head back — blood runs down the throat.", ta: "தலையைப் பின்னால் சாய்க்காதீர்கள் — இரத்தம் தொண்டைக்குள் செல்லும்." },
      { en: "Don't lie flat or stuff paper deep into the nose.", ta: "மல்லாந்து படுக்காதீர்கள்; மூக்குக்குள் காகிதத்தை ஆழமாகத் திணிக்காதீர்கள்." }
    ],
    call: { en: "Get medical help if it lasts more than 20 minutes, is very heavy, follows a head injury, or they feel faint.", ta: "20 நிமிடத்துக்கு மேல் நீடித்தால், மிக அதிகமாக இருந்தால், தலையில் அடிபட்ட பிறகு வந்தால், மயக்கம் வருவதுபோல் இருந்தால் மருத்துவ உதவி பெறுங்கள்." } },

  { id: "fracture", cat: "injury", icon: "bone",
    title: { en: "Fractures & sprains", ta: "எலும்பு முறிவு, சுளுக்கு" },
    summary: { en: "Support it, keep it still, get help.", ta: "தாங்கிப் பிடித்து, அசையாமல் வைத்து, உதவி பெறுங்கள்." },
    steps: [
      { en: "Keep the person still and calm.", ta: "அவரை அசையாமலும் அமைதியாகவும் வையுங்கள்." },
      { en: "Support the injured part in the position you found it, using hands, cushions or rolled clothes.", ta: "காயமடைந்த பகுதியைக் கண்ட நிலையிலேயே கைகள், தலையணை, சுருட்டிய துணிகளால் தாங்குங்கள்." },
      { en: "Support an injured arm with a sling. Pad around an injured leg to keep it still.", ta: "காயமடைந்த கையைத் தொட்டில் கட்டால் தாங்குங்கள். காலைச் சுற்றித் துணிகளை வைத்து அசையாமல் வையுங்கள்." },
      { en: "For a sprain, put an ice pack wrapped in cloth on it for up to 20 minutes and raise it.", ta: "சுளுக்குக்குத் துணியில் சுற்றிய ஐஸ் பையை 20 நிமிடம் வரை வைத்து, அந்தப் பகுதியை உயர்த்தி வையுங்கள்." },
      { en: "Take them to hospital for an X-ray.", ta: "எக்ஸ்-ரேக்காக மருத்துவமனைக்கு அழைத்துச் செல்லுங்கள்." }
    ],
    donts: [
      { en: "Don't try to straighten a bone or push it back in.", ta: "எலும்பை நேராக்கவோ உள்ளே தள்ளவோ முயலாதீர்கள்." },
      { en: "Don't massage it or rub hot oil on it.", ta: "தேய்க்கவோ சூடான எண்ணெய் தடவவோ கூடாது." },
      { en: "Don't move someone with a suspected neck or back injury unless they are in danger.", ta: "கழுத்து அல்லது முதுகில் காயம் இருக்கலாம் என்றால், ஆபத்து இல்லாவிட்டால் நகர்த்தாதீர்கள்." }
    ],
    call: { en: "Call 108 for head, neck, back or thigh injuries, a bone through the skin, or a limb that is pale and cold.", ta: "தலை, கழுத்து, முதுகு, தொடைக் காயம், தோலைக் கிழித்து வெளிவந்த எலும்பு, வெளிறிக் குளிர்ந்த கை/கால் — இவற்றுக்கு 108 அழையுங்கள்." } },

  { id: "fainting", cat: "everyday", icon: "user",
    title: { en: "Fainting", ta: "மயக்கம்" },
    summary: { en: "Lay them down and raise their legs.", ta: "படுக்க வைத்து, கால்களை உயர்த்துங்கள்." },
    steps: [
      { en: "Help them lie down on their back.", ta: "அவரை மல்லாந்து படுக்க உதவுங்கள்." },
      { en: "Raise their legs on a bag or chair.", ta: "கால்களை ஒரு பை அல்லது நாற்காலியின் மீது உயர்த்தி வையுங்கள்." },
      { en: "Loosen tight clothing and keep the crowd away for fresh air.", ta: "இறுக்கமான உடைகளைத் தளர்த்தி, காற்றோட்டத்துக்காகக் கூட்டத்தை விலக்குங்கள்." },
      { en: "When they recover, help them sit up slowly. Give water only when fully awake.", ta: "நினைவு திரும்பியதும் மெதுவாக உட்கார உதவுங்கள். முழு நினைவு வந்த பிறகே தண்ணீர் கொடுங்கள்." }
    ],
    donts: [
      { en: "Don't make them stand up quickly.", ta: "உடனே எழுந்து நிற்கச் சொல்லாதீர்கள்." },
      { en: "Don't pour water into their mouth or splash it forcefully on the face.", ta: "வாயில் தண்ணீர் ஊற்றவோ முகத்தில் வேகமாகத் தெளிக்கவோ வேண்டாம்." }
    ],
    call: { en: "If they don't wake within a minute or two, call 108, check breathing, and use the recovery position or CPR.", ta: "ஓரிரு நிமிடத்தில் நினைவு திரும்பவில்லை என்றால் 108 அழைத்து, சுவாசத்தைச் சரிபார்த்து, மீட்பு நிலை அல்லது CPR செய்யுங்கள்." } },

  { id: "heat", cat: "environment", icon: "thermometer",
    title: { en: "Heat stroke & heat exhaustion", ta: "வெப்பத் தாக்கு, வெப்பச் சோர்வு" },
    summary: { en: "Move to shade and cool down fast.", ta: "நிழலுக்கு நகர்த்தி, வேகமாகக் குளிர்வியுங்கள்." },
    steps: [
      { en: "Move the person to a cool, shady place.", ta: "அவரைக் குளிர்ந்த, நிழலான இடத்துக்கு நகர்த்துங்கள்." },
      { en: "Loosen or remove extra clothing.", ta: "கூடுதல் உடைகளைத் தளர்த்துங்கள் அல்லது அகற்றுங்கள்." },
      { en: "Cool them quickly: wet the skin with cool water and fan them; put wet cloths on the neck, armpits and groin.", ta: "வேகமாகக் குளிர்வியுங்கள்: தோலைக் குளிர்ந்த நீரால் நனைத்து விசிறுங்கள்; கழுத்து, அக்குள், தொடையிடுக்கில் ஈரத் துணி வையுங்கள்." },
      { en: "If fully awake, give sips of water or ORS.", ta: "முழு நினைவில் இருந்தால், தண்ணீர் அல்லது ORS சிறிது சிறிதாகக் கொடுங்கள்." }
    ],
    donts: [
      { en: "Don't give drinks to someone who is confused or drowsy.", ta: "குழப்பமாக அல்லது மயக்கமாக உள்ளவருக்குக் குடிக்கக் கொடுக்காதீர்கள்." },
      { en: "Don't leave them alone.", ta: "அவரைத் தனியாக விடாதீர்கள்." }
    ],
    call: { en: "Call 108 at once if they are confused, have very hot skin, a fit, or become unconscious — heat stroke can kill. Prevent it: drink water often and avoid the sun from 12 noon to 3 pm.", ta: "குழப்பம், மிகச் சூடான தோல், வலிப்பு, நினைவிழப்பு இருந்தால் உடனே 108 அழையுங்கள் — வெப்பத் தாக்கு உயிரைப் பறிக்கும். தடுக்க: அடிக்கடி தண்ணீர் குடியுங்கள்; நண்பகல் 12 முதல் 3 மணி வரை வெயிலைத் தவிருங்கள்." } },

  { id: "snakebite", cat: "bites", icon: "snake",
    title: { en: "Snake bite", ta: "பாம்புக்கடி" },
    summary: { en: "Keep still and get to hospital — Do it R.I.G.H.T.", ta: "அசையாமல் வைத்து மருத்துவமனைக்கு விரையுங்கள் — R.I.G.H.T." },
    steps: [
      { en: "Move away from the snake.", ta: "பாம்பிடமிருந்து விலகுங்கள்." },
      { en: "Reassure — keep the person calm and lying still. Panic and movement spread venom faster.", ta: "தைரியம் கொடுங்கள் — அமைதியாக, அசையாமல் படுக்க வையுங்கள். பதற்றமும் அசைவும் விஷத்தை வேகமாகப் பரப்பும்." },
      { en: "Remove rings, bangles, anklets, watches and tight clothes from the bitten limb.", ta: "கடிபட்ட கை/காலில் உள்ள மோதிரம், வளையல், கொலுசு, கடிகாரம், இறுக்கமான உடைகளை அகற்றுங்கள்." },
      { en: "Immobilise — keep the bitten arm or leg still, like a broken bone (splint or sling).", ta: "அசையாமல் வையுங்கள் — எலும்பு முறிவு போல் கடிபட்ட கை/காலைப் பலகை அல்லது தொட்டில் கட்டால் அசையாமல் வையுங்கள்." },
      { en: "Go to Hospital fast — call 108. Government hospitals give anti-snake venom (ASV).", ta: "மருத்துவமனைக்கு விரையுங்கள் — 108 அழையுங்கள். அரசு மருத்துவமனைகளில் பாம்பு விஷ முறிவு மருந்து (ASV) கிடைக்கும்." },
      { en: "Tell the doctor the time of the bite and any symptoms (drowsy eyelids, bleeding, vomiting).", ta: "கடித்த நேரத்தையும் அறிகுறிகளையும் (இமை தொங்குதல், இரத்தக் கசிவு, வாந்தி) மருத்துவரிடம் சொல்லுங்கள்." }
    ],
    donts: [
      { en: "Don't cut, suck or burn the bite.", ta: "கடிவாயை வெட்டவோ, உறிஞ்சவோ, சுடவோ கூடாது." },
      { en: "Don't tie a tight rope or tourniquet.", ta: "கயிறு அல்லது இறுக்கமான கட்டுப் போடாதீர்கள்." },
      { en: "Don't apply ice, herbs or chemicals, and don't waste time on traditional healers.", ta: "ஐஸ், மூலிகை, இரசாயனம் போடாதீர்கள்; நாட்டு வைத்தியத்தில் நேரத்தை வீணாக்காதீர்கள்." },
      { en: "Don't try to catch or kill the snake.", ta: "பாம்பைப் பிடிக்கவோ கொல்லவோ முயலாதீர்கள்." }
    ],
    call: { en: "Every snake bite needs a hospital — go immediately, even if there is no pain.", ta: "ஒவ்வொரு பாம்புக்கடிக்கும் மருத்துவமனை அவசியம் — வலி இல்லாவிட்டாலும் உடனே செல்லுங்கள்." } },

  { id: "dogbite", cat: "bites", icon: "paw",
    title: { en: "Dog & animal bites", ta: "நாய், விலங்குக் கடி" },
    summary: { en: "Wash for 15 minutes, then vaccinate.", ta: "15 நிமிடம் கழுவி, தடுப்பூசி போடுங்கள்." },
    steps: [
      { en: "Wash the wound at once with soap and running water for 15 minutes.", ta: "உடனே சோப்பு, ஓடும் நீரால் 15 நிமிடம் காயத்தைக் கழுவுங்கள்." },
      { en: "Apply an antiseptic such as povidone-iodine, if available.", ta: "இருந்தால் போவிடோன்-அயோடின் போன்ற கிருமிநாசினி தடவுங்கள்." },
      { en: "Cover loosely with a clean cloth.", ta: "சுத்தமான துணியால் தளர்வாக மூடுங்கள்." },
      { en: "Go to a government hospital or PHC the same day for the anti-rabies vaccine.", ta: "அதே நாளில் அரசு மருத்துவமனை அல்லது ஆரம்ப சுகாதார நிலையத்தில் வெறிநோய்த் தடுப்பூசி போடுங்கள்." },
      { en: "Complete every dose of the vaccine on the dates given.", ta: "கொடுக்கப்பட்ட தேதிகளில் தடுப்பூசியின் எல்லாத் தவணைகளையும் முடியுங்கள்." }
    ],
    donts: [
      { en: "Don't apply chilli, turmeric, oil, lime or herbs.", ta: "மிளகாய், மஞ்சள், எண்ணெய், சுண்ணாம்பு, மூலிகை போடாதீர்கள்." },
      { en: "Don't bandage tightly or get it stitched straight away.", ta: "இறுக்கமாகக் கட்டவோ உடனே தையல் போடவோ வேண்டாம்." },
      { en: "Don't wait to 'watch the dog' before starting the vaccine.", ta: "'நாயைக் கவனித்துவிட்டு' என்று தடுப்பூசியைத் தள்ளிப் போடாதீர்கள்." }
    ],
    call: { en: "Rabies is almost always fatal once symptoms start — but completely preventable with timely vaccination. Scratches and bites from cats and monkeys count too.", ta: "அறிகுறிகள் தொடங்கிவிட்டால் வெறிநோய் பெரும்பாலும் உயிரைப் பறிக்கும் — ஆனால் உரிய நேரத் தடுப்பூசியால் முழுமையாகத் தடுக்கலாம். பூனை, குரங்குக் கடி, கீறலும் இதில் அடங்கும்." } },

  { id: "electric", cat: "environment", icon: "zap",
    title: { en: "Electric shock", ta: "மின்சாரம் தாக்குதல்" },
    summary: { en: "Switch off the power before you touch.", ta: "தொடும் முன் மின்சாரத்தை அணையுங்கள்." },
    steps: [
      { en: "Don't touch the person while they are still in contact with electricity.", ta: "மின்சாரத் தொடர்பில் இருக்கும்போது அவரைத் தொடாதீர்கள்." },
      { en: "Switch off the power at the main switch or unplug it.", ta: "மெயின் சுவிட்சில் மின்சாரத்தை அணையுங்கள் அல்லது பிளக்கை எடுங்கள்." },
      { en: "If you can't, stand on something dry (wood, rubber mat) and push the source away with a dry wooden stick.", ta: "முடியவில்லை என்றால், உலர்ந்த பொருளின் (மரம், ரப்பர் பாய்) மேல் நின்று, உலர்ந்த மரக் குச்சியால் மின் மூலத்தைத் தள்ளுங்கள்." },
      { en: "Call 108. Check breathing and start CPR if they are not breathing normally.", ta: "108 அழையுங்கள். சுவாசத்தைச் சரிபார்த்து, இயல்பாக இல்லையென்றால் CPR தொடங்குங்கள்." },
      { en: "Cool any burns with running water once the power is off.", ta: "மின்சாரம் அணைந்த பின் தீக்காயங்களை ஓடும் நீரில் குளிர்வியுங்கள்." }
    ],
    donts: [
      { en: "Don't use anything wet or metal to separate them.", ta: "பிரிக்க ஈரமான அல்லது உலோகப் பொருளைப் பயன்படுத்தாதீர்கள்." },
      { en: "Stay far away from fallen high-voltage lines and call the electricity board.", ta: "அறுந்து விழுந்த உயர் மின்னழுத்தக் கம்பிகளிலிருந்து தூர விலகி, மின்வாரியத்தை அழையுங்கள்." }
    ],
    call: { en: "Everyone who has had an electric shock should see a doctor, even if they seem fine.", ta: "மின்சாரம் தாக்கிய அனைவரும் — நலமாகத் தோன்றினாலும் — மருத்துவரைப் பார்க்க வேண்டும்." } },

  { id: "drowning", cat: "environment", icon: "waves",
    title: { en: "Drowning", ta: "நீரில் மூழ்குதல்" },
    summary: { en: "Reach or throw — don't go in.", ta: "நீட்டுங்கள் அல்லது வீசுங்கள் — குதிக்காதீர்கள்." },
    steps: [
      { en: "Shout for help and call 108.", ta: "உதவிக்குக் கத்தி, 108 அழையுங்கள்." },
      { en: "Reach with a stick, rope or cloth, or throw something that floats (empty can, tube). Don't jump in unless you are trained.", ta: "குச்சி, கயிறு, துணியை நீட்டுங்கள் அல்லது மிதக்கும் பொருளை (காலி கேன், டியூப்) வீசுங்கள். பயிற்சி இல்லாமல் குதிக்காதீர்கள்." },
      { en: "Once out of the water, check breathing.", ta: "நீரிலிருந்து வெளியே வந்ததும் சுவாசத்தைச் சரிபார்க்கவும்." },
      { en: "If not breathing normally, start CPR (trained rescuers give 5 rescue breaths first).", ta: "இயல்பாகச் சுவாசிக்கவில்லை என்றால் CPR தொடங்குங்கள் (பயிற்சி பெற்றவர்கள் முதலில் 5 மூச்சுகள் கொடுப்பார்கள்)." },
      { en: "Keep them warm; turn them on their side if they vomit.", ta: "கதகதப்பாக வையுங்கள்; வாந்தி எடுத்தால் பக்கவாட்டில் திருப்புங்கள்." }
    ],
    donts: [
      { en: "Don't press the stomach or hang them upside down to 'remove water'.", ta: "'தண்ணீரை வெளியேற்ற' வயிற்றை அழுத்தவோ தலைகீழாகத் தொங்கவிடவோ கூடாது." },
      { en: "Never swim in wells, rivers, dams or quarry pits without an adult.", ta: "பெரியவர் இல்லாமல் கிணறு, ஆறு, அணை, கல்குவாரிக் குழிகளில் நீந்தாதீர்கள்." }
    ],
    call: { en: "Everyone rescued from drowning must be checked at a hospital, even if they seem well.", ta: "நீரிலிருந்து மீட்கப்பட்ட அனைவரும் — நலமாகத் தோன்றினாலும் — மருத்துவமனையில் பரிசோதிக்கப்பட வேண்டும்." } },

  { id: "seizure", cat: "critical", icon: "activity",
    title: { en: "Seizures (fits)", ta: "வலிப்பு" },
    summary: { en: "Protect the head, time it, then turn them on their side.", ta: "தலையைக் காத்து, நேரத்தைக் கவனித்து, பிறகு பக்கவாட்டில் திருப்புங்கள்." },
    steps: [
      { en: "Stay calm and note the time the seizure started.", ta: "அமைதியாக இருந்து, வலிப்பு தொடங்கிய நேரத்தைக் குறித்துக் கொள்ளுங்கள்." },
      { en: "Move hard or sharp objects away.", ta: "கடினமான, கூர்மையான பொருட்களை அகற்றுங்கள்." },
      { en: "Cushion the head with something soft and loosen tight clothing around the neck.", ta: "மென்மையான பொருளைத் தலைக்கு அடியில் வைத்து, கழுத்தைச் சுற்றியுள்ள இறுக்கமான உடையைத் தளர்த்துங்கள்." },
      { en: "When the jerking stops, turn them onto their side (recovery position).", ta: "வலிப்பு நின்றதும் பக்கவாட்டில் திருப்புங்கள் (மீட்பு நிலை)." },
      { en: "Stay with them and speak gently until they are fully awake.", ta: "முழு நினைவு திரும்பும் வரை அருகில் இருந்து மென்மையாகப் பேசுங்கள்." }
    ],
    donts: [
      { en: "Don't hold them down or try to stop the movements.", ta: "அவரை அழுத்திப் பிடிக்கவோ அசைவுகளை நிறுத்தவோ முயலாதீர்கள்." },
      { en: "Don't put anything in their mouth — no spoon, fingers or water.", ta: "வாயில் எதையும் வைக்காதீர்கள் — கரண்டி, விரல், தண்ணீர் கூடாது." },
      { en: "Giving keys or iron to hold, or making them smell a shoe or onion, does not help.", ta: "சாவி அல்லது இரும்பைக் கையில் கொடுப்பதும், செருப்பு அல்லது வெங்காயத்தை முகர வைப்பதும் உதவாது." }
    ],
    call: { en: "Call 108 if it lasts more than 5 minutes, another fit follows, they are injured or in water, it is their first seizure, or breathing doesn't return to normal.", ta: "5 நிமிடத்துக்கு மேல் நீடித்தால், மீண்டும் வலிப்பு வந்தால், காயமடைந்தால் அல்லது நீரில் இருந்தால், முதல் வலிப்பு என்றால், சுவாசம் இயல்பு நிலைக்கு வரவில்லை என்றால் 108 அழையுங்கள்." } },

  { id: "sting", cat: "bites", icon: "bug",
    title: { en: "Bee & insect stings", ta: "தேனீ, பூச்சிக் கொட்டு" },
    summary: { en: "Scrape out the sting, cool, and watch breathing.", ta: "கொடுக்கை வழித்தெடுத்து, குளிர்வித்து, சுவாசத்தைக் கவனியுங்கள்." },
    steps: [
      { en: "Move away from the bees or insects.", ta: "தேனீக்கள், பூச்சிகளிடமிருந்து விலகுங்கள்." },
      { en: "Scrape the sting out sideways with a fingernail or a card.", ta: "நகம் அல்லது அட்டையால் கொடுக்கைப் பக்கவாட்டில் வழித்தெடுங்கள்." },
      { en: "Wash with soap and water.", ta: "சோப்பு நீரால் கழுவுங்கள்." },
      { en: "Hold a cold pack on it for 10 minutes to ease pain and swelling.", ta: "வலி, வீக்கம் குறைய 10 நிமிடம் குளிர்ந்த ஒத்தடம் கொடுங்கள்." }
    ],
    donts: [
      { en: "Don't squeeze the sting with your fingers — it pushes in more venom.", ta: "விரல்களால் கொடுக்கை அழுத்தாதீர்கள் — மேலும் விஷம் உள்ளே செல்லும்." },
      { en: "Don't scratch the area.", ta: "அந்த இடத்தைச் சொறியாதீர்கள்." }
    ],
    call: { en: "Call 108 at once if there is difficulty breathing, swelling of the face, lips or throat, dizziness, or many stings — this can be a severe allergic reaction.", ta: "சுவாசிக்கச் சிரமம், முகம்/உதடு/தொண்டை வீக்கம், தலைச்சுற்றல், பல கொட்டுகள் இருந்தால் உடனே 108 அழையுங்கள் — இது தீவிர ஒவ்வாமையாக இருக்கலாம்." } },

  { id: "poison", cat: "environment", icon: "flask",
    title: { en: "Poisoning", ta: "விஷம் உட்கொள்ளுதல்" },
    summary: { en: "Don't make them vomit — get to hospital.", ta: "வாந்தி எடுக்க வைக்காதீர்கள் — மருத்துவமனைக்குச் செல்லுங்கள்." },
    steps: [
      { en: "Find out what was taken, how much and when.", ta: "என்ன, எவ்வளவு, எப்போது உட்கொண்டார் என்று கண்டறியுங்கள்." },
      { en: "Keep the bottle, packet or plant to show the doctor.", ta: "பாட்டில், பாக்கெட் அல்லது செடியை மருத்துவரிடம் காட்ட எடுத்துச் செல்லுங்கள்." },
      { en: "Call 108 and get them to hospital.", ta: "108 அழைத்து மருத்துவமனைக்குக் கொண்டு செல்லுங்கள்." },
      { en: "If unconscious but breathing, use the recovery position.", ta: "நினைவில்லை ஆனால் சுவாசிக்கிறார் என்றால், மீட்பு நிலையில் வையுங்கள்." },
      { en: "For chemicals on the skin or in the eyes, rinse with plenty of running water for 20 minutes.", ta: "தோலில் அல்லது கண்ணில் இரசாயனம் பட்டால், 20 நிமிடம் நிறைய ஓடும் நீரால் கழுவுங்கள்." }
    ],
    donts: [
      { en: "Don't make them vomit.", ta: "வாந்தி எடுக்க வைக்காதீர்கள்." },
      { en: "Don't give salt water, milk or anything by mouth unless a doctor says so.", ta: "மருத்துவர் சொல்லாமல் உப்பு நீர், பால் என எதையும் வாய் வழியாகக் கொடுக்காதீர்கள்." }
    ],
    call: { en: "Call 108 immediately. Pesticide poisoning is a medical emergency.", ta: "உடனே 108 அழையுங்கள். பூச்சிக்கொல்லி விஷம் அவசர மருத்துவ நிலை." } },

  { id: "road", cat: "critical", icon: "car",
    title: { en: "Road accident", ta: "சாலை விபத்து" },
    summary: { en: "Make it safe, call 108, help — the law protects you.", ta: "பாதுகாப்பாக்கி, 108 அழைத்து, உதவுங்கள் — சட்டம் உங்களைக் காக்கும்." },
    steps: [
      { en: "Make the scene safe: warn traffic, switch off engines, stay off the road yourself.", ta: "இடத்தைப் பாதுகாப்பாக்குங்கள்: போக்குவரத்தை எச்சரியுங்கள், என்ஜின்களை அணையுங்கள், நீங்கள் சாலையில் நிற்காதீர்கள்." },
      { en: "Call 108 or 112 and give the exact location with a landmark.", ta: "108 அல்லது 112 அழைத்து, அடையாளத்துடன் சரியான இடத்தைச் சொல்லுங்கள்." },
      { en: "Check the injured using DRSABC and stop bleeding with firm pressure.", ta: "DRSABC முறையில் காயமடைந்தோரைச் சரிபார்த்து, அழுத்தம் கொடுத்து இரத்தப்போக்கை நிறுத்துங்கள்." },
      { en: "Don't move them unless there is danger; support the head and neck.", ta: "ஆபத்து இல்லாவிட்டால் நகர்த்தாதீர்கள்; தலையையும் கழுத்தையும் தாங்கிப் பிடியுங்கள்." },
      { en: "Keep them warm and talk to them until help arrives.", ta: "உதவி வரும் வரை கதகதப்பாக வைத்து அவரிடம் பேசிக்கொண்டிருங்கள்." }
    ],
    donts: [
      { en: "Don't remove a rider's helmet unless they are not breathing.", ta: "சுவாசம் நின்றால் தவிர, ஓட்டுநரின் தலைக்கவசத்தை அகற்றாதீர்கள்." },
      { en: "Don't give the injured water or food.", ta: "காயமடைந்தவருக்குத் தண்ணீர், உணவு கொடுக்காதீர்கள்." },
      { en: "Don't crowd around or take photos — give space and help.", ta: "கூட்டமாக நிற்கவோ புகைப்படம் எடுக்கவோ வேண்டாம் — இடம் கொடுத்து உதவுங்கள்." }
    ],
    call: { en: "Good Samaritans are protected by law in India (Section 134A, Motor Vehicles Act): you can't be forced to give your name or pay hospital costs.", ta: "இந்தியாவில் நல்ல சமாரியர்கள் சட்டத்தால் பாதுகாக்கப்படுகிறார்கள் (மோட்டார் வாகனச் சட்டம், பிரிவு 134A): உங்கள் பெயரைச் சொல்லவோ மருத்துவச் செலவைக் கட்டவோ கட்டாயப்படுத்த முடியாது." } },

  { id: "recovery", cat: "critical", icon: "bed",
    title: { en: "Recovery position", ta: "மீட்பு நிலை" },
    summary: { en: "For someone unconscious but breathing.", ta: "நினைவில்லாமல் ஆனால் சுவாசிப்பவருக்கு." },
    steps: [
      { en: "Kneel beside them. Place the arm nearest you at a right angle, palm up.", ta: "அருகில் மண்டியிடுங்கள். உங்கள் பக்கக் கையைச் செங்கோணத்தில், உள்ளங்கை மேலே இருக்கும்படி வையுங்கள்." },
      { en: "Bring the far arm across the chest and hold the back of their hand against their cheek.", ta: "தொலைவிலுள்ள கையை மார்பின் குறுக்கே கொண்டு வந்து, புறங்கையை அவர் கன்னத்தோடு வைத்துப் பிடியுங்கள்." },
      { en: "Bend the far knee up, keeping the foot flat on the ground.", ta: "தொலைவிலுள்ள முழங்காலை மடக்கி, பாதத்தைத் தரையில் வையுங்கள்." },
      { en: "Pull the far knee towards you to roll them onto their side.", ta: "அந்த முழங்காலை உங்கள் பக்கம் இழுத்து, அவரைப் பக்கவாட்டில் உருட்டுங்கள்." },
      { en: "Tilt the head back slightly to keep the airway open and keep checking breathing.", ta: "சுவாசப்பாதை திறந்திருக்கத் தலையைச் சற்றுப் பின்னால் சாய்த்து, சுவாசத்தைத் தொடர்ந்து கவனியுங்கள்." }
    ],
    donts: [
      { en: "If you suspect a neck or back injury, avoid moving them unless the airway is at risk.", ta: "கழுத்து/முதுகுக் காயம் இருக்கலாம் என்றால், சுவாசப்பாதைக்கு ஆபத்து இல்லாவிட்டால் நகர்த்தாதீர்கள்." },
      { en: "Don't leave them alone.", ta: "அவரைத் தனியாக விடாதீர்கள்." }
    ],
    call: { en: "Call 108. If breathing stops, roll them onto their back and start CPR.", ta: "108 அழையுங்கள். சுவாசம் நின்றால், மல்லாந்து படுக்க வைத்து CPR தொடங்குங்கள்." } }
];

window.FIRST_AID_CATS = {
  all: { en: "All", ta: "அனைத்தும்" },
  critical: { en: "Life-saving", ta: "உயிர் காக்கும்" },
  injury: { en: "Injuries", ta: "காயங்கள்" },
  bites: { en: "Bites & stings", ta: "கடி, கொட்டு" },
  environment: { en: "Heat, water & hazards", ta: "வெப்பம், நீர், அபாயங்கள்" },
  everyday: { en: "Everyday", ta: "அன்றாடம்" }
};

window.FIRST_AID_MYTHS = [
  { myth: { en: "Toothpaste, butter or ink soothes a burn.", ta: "தீக்காயத்துக்குப் பற்பசை, வெண்ணெய், மை நல்லது." },
    fact: { en: "They trap heat and cause infection. Cool the burn under running water for 20 minutes.", ta: "அவை வெப்பத்தை அடைத்து, தொற்றை உண்டாக்கும். 20 நிமிடம் ஓடும் நீரில் குளிர்விப்பதே சரி." } },
  { myth: { en: "Give keys or an iron rod to someone having a fit.", ta: "வலிப்பு வந்தவர் கையில் சாவி அல்லது இரும்பு கொடுக்க வேண்டும்." },
    fact: { en: "It does nothing. Protect the head, time the seizure and turn them on their side afterwards.", ta: "அது எதையும் செய்யாது. தலையைக் காத்து, நேரத்தைக் கவனித்து, பிறகு பக்கவாட்டில் திருப்புங்கள்." } },
  { myth: { en: "Tilt your head back for a nosebleed.", ta: "மூக்கில் இரத்தம் வந்தால் தலையைப் பின்னால் சாய்க்க வேண்டும்." },
    fact: { en: "Lean forward and pinch the soft part of the nose for 10–15 minutes.", ta: "முன்னால் குனிந்து, மூக்கின் மென்பகுதியை 10–15 நிமிடம் அழுத்திப் பிடியுங்கள்." } },
  { myth: { en: "Cut the snake bite and suck out the venom, or tie it tightly.", ta: "பாம்புக்கடியை வெட்டி விஷத்தை உறிஞ்ச வேண்டும் அல்லது இறுக்கிக் கட்ட வேண்டும்." },
    fact: { en: "This causes more harm. Keep the person still and rush to hospital for anti-snake venom.", ta: "இது மேலும் தீங்கு. அசையாமல் வைத்து, விஷ முறிவு மருந்துக்காக மருத்துவமனைக்கு விரையுங்கள்." } },
  { myth: { en: "Turmeric, coffee powder or mud stops bleeding.", ta: "மஞ்சள், காபித் தூள், மண் இரத்தத்தை நிறுத்தும்." },
    fact: { en: "They can cause infection. Press firmly with a clean cloth.", ta: "அவை தொற்றை உண்டாக்கலாம். சுத்தமான துணியால் அழுத்தமாக அழுத்துங்கள்." } },
  { myth: { en: "Chilli powder or oil on a dog bite prevents rabies.", ta: "நாய்க்கடியில் மிளகாய்த் தூள் அல்லது எண்ணெய் போட்டால் வெறிநோய் வராது." },
    fact: { en: "Only washing for 15 minutes and the anti-rabies vaccine protect you.", ta: "15 நிமிடம் கழுவுவதும் வெறிநோய்த் தடுப்பூசியும் மட்டுமே பாதுகாக்கும்." } },
  { myth: { en: "Make someone who swallowed poison vomit.", ta: "விஷம் குடித்தவரை வாந்தி எடுக்க வைக்க வேண்டும்." },
    fact: { en: "Vomiting can cause more damage. Keep the container and go to hospital.", ta: "வாந்தி மேலும் சேதம் உண்டாக்கலாம். பாட்டிலை எடுத்துக்கொண்டு மருத்துவமனைக்குச் செல்லுங்கள்." } },
  { myth: { en: "Helping an accident victim will get you into police trouble.", ta: "விபத்தில் சிக்கியவருக்கு உதவினால் போலீஸ் பிரச்சினை வரும்." },
    fact: { en: "Good Samaritans are protected by law in India. Call 108 and help.", ta: "இந்தியாவில் நல்ல சமாரியர்கள் சட்டத்தால் பாதுகாக்கப்படுகிறார்கள். 108 அழைத்து உதவுங்கள்." } }
];

window.FIRST_AID_KIT = [
  { en: "Sterile gauze pads", ta: "கிருமி நீக்கிய காஸ் திண்டுகள்" },
  { en: "Roller bandages", ta: "சுருள் கட்டுத் துணிகள்" },
  { en: "Adhesive plasters (assorted)", ta: "ஒட்டும் பிளாஸ்டர்கள் (பல அளவுகள்)" },
  { en: "Triangular bandage (for a sling)", ta: "முக்கோணக் கட்டுத் துணி (தொட்டில் கட்டுக்கு)" },
  { en: "Adhesive tape", ta: "ஒட்டும் டேப்" },
  { en: "Antiseptic solution (povidone-iodine)", ta: "கிருமிநாசினி திரவம் (போவிடோன்-அயோடின்)" },
  { en: "Disposable gloves", ta: "ஒருமுறை பயன்படுத்தும் கையுறைகள்" },
  { en: "Scissors and tweezers", ta: "கத்தரிக்கோல், சிறு இடுக்கி" },
  { en: "Instant cold pack", ta: "உடனடிக் குளிர் பை" },
  { en: "ORS packets", ta: "ORS பாக்கெட்டுகள்" },
  { en: "Thermometer", ta: "வெப்பமானி" },
  { en: "Safety pins", ta: "சேஃப்டி பின்கள்" },
  { en: "Clean cloth or towel", ta: "சுத்தமான துணி அல்லது துண்டு" },
  { en: "Soap and hand sanitiser", ta: "சோப்பு, கை சுத்திகரிப்பான்" },
  { en: "Torch", ta: "டார்ச் விளக்கு" },
  { en: "List of emergency numbers", ta: "அவசர உதவி எண்களின் பட்டியல்" }
];
