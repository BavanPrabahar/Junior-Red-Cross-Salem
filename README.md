# JRC Salem — Junior Red Cross, Salem District

A bilingual (English / தமிழ்) website for the **Junior Red Cross (இளம் செஞ்சிலுவைச் சங்கம்)** in Salem district, Tamil Nadu. It is the students' wing of the Indian Red Cross Society: health, service and friendship, under the motto **“I Serve”**.

**Live site:** https://bavanprabahar.github.io/Junior-Red-Cross-Salem/

![JRC Salem](assets/img/og-image.png)

## What is on the site

| Page | What it has |
| --- | --- |
| **Home** | What JRC is, the three ideals, Tamil Nadu figures, activities, real Salem news with source links, a countdown to the next important day, and contacts |
| **About JRC** | How JRC is organised (school → Salem → Tamil Nadu → India → world), a history timeline, the 7 Fundamental Principles as flip cards, the emblem rules with a quiz, and the official JRC pledge |
| **First Aid** | Salem emergency numbers, the D-R-S-A-B-C order, 19 step-by-step topics (searchable, printable, read aloud), a CPR rhythm trainer with a tap test, myths and facts, and a first aid box checklist |
| **Learn & Play** | 45 quiz questions on 4 topics, a handwashing timer, a blood group explorer and a "pack the emergency bag" game |
| **Important Days** | 33 health, safety and Red Cross days with activity ideas and a countdown. They can be downloaded as a calendar file (.ics) |
| **Join Us** | Steps for students, schools and counsellors, a pledge card maker (downloads a PNG), an enquiry form and FAQ |

Other features:
- **🤗 Ask JRC** (on every page): question search powered by a Hugging Face model. See below.
- Every page works in English and Tamil, in light and dark mode, and on phones.
- After the first visit, the site works offline.

## Ask JRC: AI search with Hugging Face

The purple **Ask JRC** button on every page, and the search bar on the home page, answer questions in English or Tamil. Questions can be typed, or spoken with the 🎤 button.

- **Answers come only from this website's checked content:** first aid guides, quiz facts, important days, FAQs, contacts and joining steps. Nothing is generated, so it cannot make up medical advice. Questions it cannot answer get a polite "not found".
- **Keyword search** works straight away.
- **AI search** (one tap) downloads the Hugging Face model [`Xenova/multilingual-e5-small`](https://huggingface.co/Xenova/multilingual-e5-small) once (about 118 MB) and runs it in the visitor's browser with [Transformers.js](https://huggingface.co/docs/transformers.js). It finds answers by meaning, not exact words, and works across English and Tamil (a Tamil question finds the right guide and shows the answer in Tamil). Questions are processed on the device and are not sent to any server. The 🎤 button uses the browser's own speech recognition.
- The answers are pre-indexed in `assets/data/ask-index.json` (123 KB), so after the model download, search is ready in about 2 seconds.

**After editing content** (config.js, data files or Tamil text), the shipped index is out of date. The site notices this and rebuilds the index on each visitor's device the first time (a minute or two). Then it is cached. To ship a fresh index instead:
1. Serve the site locally and open it in Chrome.
2. Click **Ask JRC → Turn on AI search** and wait until it says it is on.
3. Open the browser console (F12) and run `copy(JRCAsk.exportIndex())`.
4. Paste the result into `assets/data/ask-index.json`, then commit and push.

## Updating contacts, news and photos

Almost everything that changes lives in one file: **[`assets/js/config.js`](assets/js/config.js)**.

- **JRC Convener, district branch and state branch:** names, phone numbers, e-mail and address.
- **`helplines`:** the emergency numbers.
- **`social`:** social media links. Add JRC Salem's own pages under `salem`.
- **`moments`:** news items. Add new ones at the top and always include a source link.
- **`gallery`:** photos. Put them in `assets/img/gallery/` and list them here. The gallery section appears only when this list has photos.
- **`enquiryEmail` / `enquiryWhatsApp`:** where the enquiry form sends messages.

Each text is written as `{ en: "English", ta: "தமிழ்" }`.

Other files:

| To change | Edit |
| --- | --- |
| Tamil text of the pages | `assets/js/i18n-ta.js` (the English text is in the HTML files) |
| First aid topics | `assets/js/data-firstaid.js` |
| Quiz questions | `assets/js/data-quiz.js` |
| Important days | `assets/js/data-days.js` |
| Colours and layout | `assets/css/styles.css` |

The header and footer are repeated in every `.html` page. If you change the menu, change it in all seven pages.

## Run it on your computer

No build step is needed. Open `index.html`, or serve the folder so that offline mode also works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing

The site is plain HTML, CSS and JavaScript, hosted with **GitHub Pages** from the `main` branch. Pushing a change to `main` updates the live site within a minute or two.

## Sources

The facts on the site come from public sources, all listed on the [About page](about.html#sources):
- **IRCS Tamil Nadu Branch** (ircstnb.org): JRC page, district branches, newsletter.
- **Indian Red Cross Society:** *Guidelines for Junior and Youth Red Cross*, for the pledge, history, structure and emblem rules.
- **Salem district administration:** helpline numbers.
- **IFRC.**
- **News reports**, linked from each news item.

## Please note

- **The Red Cross emblem is protected by law** (Geneva Conventions and, in India, the Geneva Conventions Act, 1960). The site shows it only plain red on white, unaltered and never as decoration. Please get the approval of the IRCS Salem District Branch / JRC Convener for how the site presents JRC Salem.
- **First aid content is for learning.** It does not replace hands-on training.
- **Tamil text** should be proofread by a Tamil teacher before it is used in print.
- **The pledge card** is a personal keepsake, not an official certificate.

## Credits

Icons follow the shapes of [Feather](https://feathericons.com) and [Lucide](https://lucide.dev) (MIT / ISC). Fonts: Baloo Thambi 2, Inter and Noto Sans Tamil (SIL Open Font License), loaded from Google Fonts.
