"use strict";

const T = {
  en: {
    langCode: "en-IN", languageName: "English", appTitle: "Form Didi", languageIntro: "Speak your form. No account needed.", welcome: "Hello! I am Form Didi. I will help you fill a form. Choose a form to begin.",
    chooseLanguage: "Choose your language", chooseLanguagePrompt: "Tap the language you want to use.",
    chooseForm: "Which form do you need?", chooseFormPrompt: "Choose a form, or say its name.",
    confirmForm: "You chose {form}. Is that correct?", confirmYes: "Yes, use this form", confirmNo: "No, choose again",
    progress: "Question {current} of {total}", hearAgain: "Hear again", back: "Back", startOver: "Start over",
    typeAnswer: "Type your answer", typePlaceholder: "Type here…", continue: "Continue", listen: "🎙 Speak",
    listening: "Listening...", listenUnavailable: "Voice input is not available in this browser. You can type instead.",
    denied: "Microphone permission was denied. You can continue by typing.", noSpeech: "I did not hear an answer. Please try again or type it.",
    listenError: "Voice input stopped. Please try again or type your answer.", typedHint: "You can type your answer here at any time.",
    demoMode: "Demo mode", demoHint: "Demo mode is on: a sample answer is ready. Press Continue to use it.",
    yes: "Yes", no: "No", confirmAnswer: "I heard: {answer}. Is that correct?",
    unclear: "I could not tell. Please choose Yes or No.", invalidDigits: "I heard {count} digits. Please enter {expected} digits and try again.",
    invalidRange: "Please enter a number from {min} to {max}.", invalidNumber: "Please enter a valid number.",
    invalidMobile: "A mobile number must have 10 digits and start with 6, 7, 8, or 9.",
    matchForm: "I could not identify one form. Please tap the form you need.",
    chooseSpelling: "The sample record says Rukmani. Which spelling is correct?",
    useSpokenSpelling: "Use {name}", useSampleSpelling: "Use Rukmani",
    summary: "Review your answers", summaryPrompt: "Check each answer. Your private numbers are partly hidden.",
    submit: "Submit", change: "Change something", chooseChange: "Tap an answer to change it.",
    submitted: "Your application is submitted.", demoOnly: "Demo only. Nothing was sent.",
    greeting: "Hello!", languageTyped: "Type English, Hindi, or Tamil to choose a language.",
    formName_widow: "Widow Pension", formName_ration: "Ration Card", formName_scholarship: "Scholarship",
    field_fullName: "Full name", field_husbandName: "Husband's name", field_age: "Age", field_village: "Village",
    field_mobile: "Mobile number", field_aadhaar: "Aadhaar number", field_bank: "Bank account number",
    field_headName: "Head of family name", field_members: "Number of family members",
    field_studentName: "Student name", field_class: "Class", field_school: "School", field_parentMobile: "Parent's mobile number",
    answerQuestion: "Please tell me your {field}.", confirmAction: "Say yes or no, or tap a button.",
    summaryRead: "Here is your application summary.", listeningHint: "Speak now. Listening stops after a short pause.",
    formWords_widow: "widow pension pension", formWords_ration: "ration card ration", formWords_scholarship: "scholarship student",
    affirmative: "yes, yeah, yup, haan, हाँ, हां, ஆம், ஆமாம், சரி, ok, okay",
    negative: "no, nope, nahi, नहीं, இல்லை, இல்ல, illai"
  },
  hi: {
    langCode: "hi-IN", languageName: "हिन्दी", appTitle: "फॉर्म दीदी", languageIntro: "बोलकर फॉर्म भरें। खाता बनाने की ज़रूरत नहीं।", welcome: "नमस्ते! मैं फॉर्म दीदी हूँ। मैं फॉर्म भरने में आपकी मदद करूँगी। शुरू करने के लिए फॉर्म चुनें।",
    chooseLanguage: "अपनी भाषा चुनें", chooseLanguagePrompt: "अपनी भाषा का बटन दबाएँ।",
    chooseForm: "आपको कौन-सा फॉर्म चाहिए?", chooseFormPrompt: "फॉर्म चुनें या उसका नाम बोलें।",
    confirmForm: "आपने {form} चुना है। क्या यह सही है?", confirmYes: "हाँ, यही फॉर्म", confirmNo: "नहीं, फिर चुनें",
    progress: "सवाल {current}, कुल {total}", hearAgain: "फिर से सुनें", back: "पीछे", startOver: "फिर से शुरू करें",
    typeAnswer: "अपना जवाब लिखें", typePlaceholder: "यहाँ लिखें…", continue: "आगे बढ़ें", listen: "🎙 बोलें",
    listening: "सुन रही हूँ...", listenUnavailable: "इस ब्राउज़र में आवाज़ से जवाब नहीं लिया जा सकता। आप लिख सकते हैं।",
    denied: "माइक्रोफ़ोन की अनुमति नहीं मिली। आप लिखकर जारी रख सकते हैं।", noSpeech: "जवाब सुनाई नहीं दिया। फिर बोलें या लिखें।",
    listenError: "आवाज़ सुनना रुक गया। फिर कोशिश करें या जवाब लिखें।", typedHint: "आप कभी भी यहाँ जवाब लिख सकते हैं।",
    demoMode: "डेमो मोड", demoHint: "डेमो चालू है: नमूना जवाब तैयार है। इसे लेने के लिए आगे बढ़ें दबाएँ।",
    yes: "हाँ", no: "नहीं", confirmAnswer: "मैंने सुना: {answer}। क्या यह सही है?",
    unclear: "समझ नहीं आया। कृपया हाँ या नहीं चुनें।", invalidDigits: "{count} अंक सुनाई दिए। कृपया {expected} अंक लिखें और फिर कोशिश करें।",
    invalidRange: "{min} से {max} के बीच की संख्या लिखें।", invalidNumber: "कृपया सही संख्या लिखें।",
    invalidMobile: "मोबाइल नंबर 10 अंकों का होना चाहिए और 6, 7, 8 या 9 से शुरू होना चाहिए।",
    matchForm: "एक फॉर्म पहचान नहीं पाई। कृपया अपना फॉर्म दबाकर चुनें।",
    chooseSpelling: "नमूना रिकॉर्ड में नाम Rukmani है। सही नाम कौन-सा है?",
    useSpokenSpelling: "{name} नाम रखें", useSampleSpelling: "Rukmani नाम रखें",
    summary: "अपने जवाब जाँचें", summaryPrompt: "हर जवाब जाँचें। निजी नंबर छिपाए गए हैं।",
    submit: "जमा करें", change: "कुछ बदलें", chooseChange: "बदलने के लिए जवाब चुनें।",
    submitted: "आपका आवेदन जमा हो गया है।", demoOnly: "सिर्फ डेमो। कुछ भी भेजा नहीं गया।",
    greeting: "नमस्ते!", languageTyped: "भाषा चुनने के लिए English, Hindi या Tamil लिखें।",
    formName_widow: "विधवा पेंशन", formName_ration: "राशन कार्ड", formName_scholarship: "छात्रवृत्ति",
    field_fullName: "पूरा नाम", field_husbandName: "पति का नाम", field_age: "उम्र", field_village: "गाँव",
    field_mobile: "मोबाइल नंबर", field_aadhaar: "आधार नंबर", field_bank: "बैंक खाता नंबर",
    field_headName: "परिवार के मुखिया का नाम", field_members: "परिवार के सदस्यों की संख्या",
    field_studentName: "विद्यार्थी का नाम", field_class: "कक्षा", field_school: "स्कूल", field_parentMobile: "माता-पिता का मोबाइल नंबर",
    answerQuestion: "कृपया अपना {field} बताएँ।", confirmAction: "हाँ या नहीं बोलें, या बटन दबाएँ।",
    summaryRead: "आपके आवेदन का सारांश।", listeningHint: "अब बोलें। थोड़ी देर रुकने पर सुनना बंद हो जाएगा।",
    formWords_widow: "विधवा पेंशन पेंशन", formWords_ration: "राशन कार्ड राशन", formWords_scholarship: "छात्रवृत्ति स्कॉलरशिप",
    affirmative: "हाँ, हां, haan, yes, ஆம், ஆமாம், சரி, ok, okay",
    negative: "नहीं, नही, nahi, no, இல்லை, இல்ல, illai"
  },
  ta: {
    langCode: "ta-IN", languageName: "தமிழ்", appTitle: "Form Didi", languageIntro: "பேசி படிவத்தை நிரப்புங்கள். கணக்கு தேவையில்லை.", welcome: "வணக்கம்! நான் படிவங்களை நிரப்ப உதவும் Form Didi. தொடங்க ஒரு படிவத்தைத் தேர்ந்தெடுக்கவும்.",
    chooseLanguage: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்", chooseLanguagePrompt: "நீங்கள் பயன்படுத்த விரும்பும் மொழியைத் தொடவும்.",
    chooseForm: "உங்களுக்கு எந்தப் படிவம் வேண்டும்?", chooseFormPrompt: "ஒரு படிவத்தைத் தேர்ந்தெடுக்கவும் அல்லது அதன் பெயரைச் சொல்லவும்.",
    confirmForm: "நீங்கள் {form} தேர்ந்தெடுத்தீர்கள். சரியா?", confirmYes: "ஆம், இந்தப் படிவம்", confirmNo: "இல்லை, மீண்டும் தேர்வு",
    progress: "கேள்வி {current} / {total}", hearAgain: "மீண்டும் கேளுங்கள்", back: "பின்னால்", startOver: "மீண்டும் தொடங்கு",
    typeAnswer: "உங்கள் பதிலைத் தட்டச்சு செய்யவும்", typePlaceholder: "இங்கே தட்டச்சு செய்யவும்…", continue: "தொடரவும்", listen: "🎙 பேசுங்கள்",
    listening: "கேட்கிறது...", listenUnavailable: "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. நீங்கள் தட்டச்சு செய்யலாம்.",
    denied: "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. தட்டச்சு செய்து தொடரலாம்.", noSpeech: "பதில் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது தட்டச்சு செய்யவும்.",
    listenError: "குரல் உள்ளீடு நின்றது. மீண்டும் முயற்சி செய்யவும் அல்லது தட்டச்சு செய்யவும்.", typedHint: "எப்போது வேண்டுமானாலும் இங்கே பதிலைத் தட்டச்சு செய்யலாம்.",
    demoMode: "டெமோ முறை", demoHint: "டெமோ இயக்கத்தில் உள்ளது: மாதிரி பதில் தயார். பயன்படுத்த தொடரவும் என்பதை அழுத்தவும்.",
    yes: "ஆம்", no: "இல்லை", confirmAnswer: "நான் கேட்டது: {answer}. சரியா?",
    unclear: "புரியவில்லை. ஆம் அல்லது இல்லை என்பதைத் தேர்ந்தெடுக்கவும்.", invalidDigits: "{count} இலக்கங்கள் கேட்டன. {expected} இலக்கங்களை உள்ளிட்டு மீண்டும் முயற்சிக்கவும்.",
    invalidRange: "{min} முதல் {max} வரையிலான எண்ணை உள்ளிடவும்.", invalidNumber: "சரியான எண்ணை உள்ளிடவும்.",
    invalidMobile: "கைபேசி எண் 10 இலக்கங்களுடன் 6, 7, 8 அல்லது 9 இல் தொடங்க வேண்டும்.",
    matchForm: "ஒரு படிவத்தை அடையாளம் காண முடியவில்லை. உங்களுக்குத் தேவையான படிவத்தைத் தொடவும்.",
    chooseSpelling: "மாதிரி பதிவில் Rukmani என்று உள்ளது. சரியான எழுத்து எது?",
    useSpokenSpelling: "{name} என்பதைப் பயன்படுத்து", useSampleSpelling: "Rukmani என்பதைப் பயன்படுத்து",
    summary: "உங்கள் பதில்களைச் சரிபார்க்கவும்", summaryPrompt: "ஒவ்வொரு பதிலையும் சரிபார்க்கவும். தனிப்பட்ட எண்கள் மறைக்கப்பட்டுள்ளன.",
    submit: "சமர்ப்பிக்கவும்", change: "ஏதாவது மாற்றவும்", chooseChange: "மாற்ற ஒரு பதிலைத் தேர்ந்தெடுக்கவும்.",
    submitted: "உங்கள் விண்ணப்பம் சமர்ப்பிக்கப்பட்டது.", demoOnly: "டெமோ மட்டும். எதுவும் அனுப்பப்படவில்லை.",
    greeting: "வணக்கம்!", languageTyped: "மொழியைத் தேர்ந்தெடுக்க English, Hindi அல்லது Tamil எனத் தட்டச்சு செய்யவும்.",
    formName_widow: "விதவை ஓய்வூதியம்", formName_ration: "ரேஷன் அட்டை", formName_scholarship: "கல்வி உதவித்தொகை",
    field_fullName: "முழுப் பெயர்", field_husbandName: "கணவர் பெயர்", field_age: "வயது", field_village: "கிராமம்",
    field_mobile: "கைபேசி எண்", field_aadhaar: "ஆதார் எண்", field_bank: "வங்கிக் கணக்கு எண்",
    field_headName: "குடும்பத் தலைவர் பெயர்", field_members: "குடும்ப உறுப்பினர்களின் எண்ணிக்கை",
    field_studentName: "மாணவர் பெயர்", field_class: "வகுப்பு", field_school: "பள்ளி", field_parentMobile: "பெற்றோர் கைபேசி எண்",
    answerQuestion: "உங்கள் {field} கூறவும்.", confirmAction: "ஆம் அல்லது இல்லை என்று சொல்லவும், அல்லது பொத்தானைத் தொடவும்.",
    summaryRead: "உங்கள் விண்ணப்பத்தின் சுருக்கம்.", listeningHint: "இப்போது பேசுங்கள். சிறிது இடைவெளிக்குப் பிறகு கேட்பது நிற்கும்.",
    formWords_widow: "விதவை ஓய்வூதியம் பென்ஷன்", formWords_ration: "ரேஷன் அட்டை ரேஷன்", formWords_scholarship: "கல்வி உதவித்தொகை ஸ்காலர்ஷிப்",
    affirmative: "ஆம், ஆமாம், சரி, aamam, sari, yes, haan, ok, okay",
    negative: "இல்லை, இல்ல, illai, no, nahi"
  }
};

const FORMS = {
  widow: {
    label: "formName_widow", words: "formWords_widow",
    fields: [
      { key: "fullName", kind: "text", sample: "Rukmini" },
      { key: "husbandName", kind: "text", sample: "Arun Kumar" },
      { key: "age", kind: "range", min: 18, max: 110, sample: "42" },
      { key: "village", kind: "text", sample: "Greenfield" },
      { key: "mobile", kind: "digits", length: 10, mobile: true, sample: "9876543210" },
      { key: "aadhaar", kind: "digits", length: 12, sample: "234567890123" },
      { key: "bank", kind: "digits", minLength: 9, maxLength: 18, sample: "123456789012" }
    ]
  },
  ration: {
    label: "formName_ration", words: "formWords_ration",
    fields: [
      { key: "headName", kind: "text", sample: "Meena Devi" },
      { key: "members", kind: "range", min: 1, max: 30, sample: "5" },
      { key: "village", kind: "text", sample: "Greenfield" },
      { key: "mobile", kind: "digits", length: 10, mobile: true, sample: "9876543210" },
      { key: "aadhaar", kind: "digits", length: 12, sample: "234567890123" }
    ]
  },
  scholarship: {
    label: "formName_scholarship", words: "formWords_scholarship",
    fields: [
      { key: "studentName", kind: "text", sample: "Kavya" },
      { key: "class", kind: "range", min: 1, max: 12, sample: "8" },
      { key: "school", kind: "text", sample: "Government High School" },
      { key: "parentMobile", kind: "digits", length: 10, mobile: true, sample: "9876543210" },
      { key: "bank", kind: "digits", minLength: 9, maxLength: 18, sample: "123456789012" }
    ]
  }
};

const DIGIT_WORDS = {
  en: { zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 },
  hi: { शून्य: 0, जीरो: 0, एक: 1, दो: 2, तीन: 3, चार: 4, पांच: 5, पाँच: 5, छह: 6, सात: 7, आठ: 8, नौ: 9, दस: 10, ग्यारह: 11, बारह: 12, तेरह: 13, चौदह: 14, पंद्रह: 15, सोलह: 16, सत्रह: 17, अठारह: 18, उन्नीस: 19, बीस: 20, तीस: 30, चालीस: 40, पचास: 50, साठ: 60, सत्तर: 70, अस्सी: 80, नब्बे: 90 },
  ta: { பூஜ்ஜியம்: 0, பூஜ்ஜிய: 0, சுழியம்: 0, ஒன்று: 1, ஒரு: 1, இரண்டு: 2, மூன்று: 3, நான்கு: 4, ஐந்து: 5, ஆறு: 6, ஏழு: 7, எட்டு: 8, ஒன்பது: 9, பத்து: 10, பதினொன்று: 11, பன்னிரண்டு: 12, பதின்மூன்று: 13, பதினான்கு: 14, பதினைந்து: 15, பதினாறு: 16, பதினேழு: 17, பதினெட்டு: 18, பத்தொன்பது: 19, இருபது: 20, முப்பது: 30, நாற்பது: 40, ஐம்பது: 50, அறுபது: 60, எழுபது: 70, எண்பது: 80, தொண்ணூறு: 90 }
};

const view = document.getElementById("view");
const input = document.getElementById("typed-input");
const typedForm = document.getElementById("typed-form");
const status = document.getElementById("status");
const hint = document.getElementById("typed-hint");
const listenButton = document.getElementById("listen-button");
const repeatButton = document.getElementById("repeat-button");
const backButton = document.getElementById("back-button");
const restartButton = document.getElementById("restart-button");
const demoToggle = document.getElementById("demo-mode");
let screen = "language";
let language = null;
let currentForm = null;
let fieldIndex = 0;
let answers = {};
let pendingForm = null;
let pendingAnswer = "";
let failedListens = 0;
let isListening = false;
let typedMode = false;
let lastSpoken = "";
let voices = [];
let recognition = null;
let silenceTimer = null;
let demoTimer = null;
let changeMode = false;

function text(key, vars) {
  const dict = T[language || "en"];
  return String(dict[key] || T.en[key] || key).replace(/\{(\w+)\}/g, (_, name) => vars && vars[name] !== undefined ? vars[name] : "");
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function addButton(parent, label, action, className) {
  const button = element("button", className || "button button-secondary", label);
  button.type = "button";
  button.addEventListener("click", action);
  parent.append(button);
  return button;
}

function activeField() {
  return FORMS[currentForm].fields[fieldIndex];
}

function nameOf(formId) {
  return text(FORMS[formId].label);
}

function speak(message) {
  lastSpoken = message;
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = language ? T[language].langCode : "en-IN";
  const voice = voices.find(item => item.lang.toLowerCase() === utterance.lang.toLowerCase())
    || voices.find(item => item.lang.toLowerCase().startsWith((language || "en") + "-"));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function loadVoices() {
  voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
}

if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
}

function setStatus(message, isError) {
  status.textContent = message || "";
  status.classList.toggle("error", Boolean(isError));
}

function createScreen(title, prompt) {
  const section = element("section", "screen");
  section.setAttribute("aria-labelledby", "screen-title");
  section.append(element("h1", "", title));
  section.querySelector("h1").id = "screen-title";
  if (prompt) section.append(element("p", "screen-prompt", prompt));
  return section;
}

function renderLanguage() {
  language = null;
  document.documentElement.lang = "en";
  const card = createScreen(T.en.appTitle, T.en.languageIntro);
  card.append(element("h2", "", text("chooseLanguage")));
  const choices = element("div", "choices");
  [
    ["hi", "हिन्दी"], ["ta", "தமிழ்"], ["en", "English"]
  ].forEach(([code, label]) => addButton(choices, label, () => chooseLanguage(code), "choice"));
  card.append(choices);
  view.replaceChildren(card);
  updateUtilities();
}

function chooseLanguage(code) {
  language = code;
  document.documentElement.lang = code;
  screen = "form";
  setStatus("");
  window.clearTimeout(demoTimer);
  render();
  speak(text("welcome"));
}

function renderForm() {
  const card = createScreen(text("chooseForm"), text("chooseFormPrompt"));
  const choices = element("div", "choices");
  Object.keys(FORMS).forEach(id => addButton(choices, nameOf(id), () => chooseForm(id), "choice"));
  card.append(choices);
  if (pendingForm) {
    const confirm = element("div", "confirm-panel");
    confirm.append(element("p", "screen-prompt", text("confirmForm", { form: nameOf(pendingForm) })));
    const row = element("div", "button-row");
    addButton(row, text("confirmYes"), () => acceptForm(), "button button-primary");
    addButton(row, text("confirmNo"), () => { pendingForm = null; render(); speak(text("chooseFormPrompt")); }, "button button-secondary");
    confirm.append(row);
    card.append(confirm);
  }
  view.replaceChildren(card);
}

function chooseForm(id) {
  pendingForm = id;
  setStatus("");
  render();
  speak(text("confirmForm", { form: nameOf(id) }));
}

function acceptForm() {
  currentForm = pendingForm;
  pendingForm = null;
  fieldIndex = 0;
  answers = {};
  changeMode = false;
  failedListens = 0;
  screen = "question";
  render();
  askQuestion();
}

function renderProgress(card) {
  const total = FORMS[currentForm].fields.length;
  const wrap = element("div", "progress-wrap");
  const label = element("div", "progress-label");
  label.append(element("span", "", text("progress", { current: fieldIndex + 1, total })));
  label.append(element("span", "", Math.round(((fieldIndex + 1) / total) * 100) + "%"));
  const track = element("div", "progress-track");
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-valuemin", "1");
  track.setAttribute("aria-valuemax", String(total));
  track.setAttribute("aria-valuenow", String(fieldIndex + 1));
  const fill = element("div", "progress-fill");
  fill.style.width = ((fieldIndex + 1) / total) * 100 + "%";
  track.append(fill);
  wrap.append(label, track);
  card.append(wrap);
}

function renderQuestion() {
  const field = activeField();
  const label = text("field_" + field.key);
  const card = createScreen(label, text("answerQuestion", { field: label }));
  renderProgress(card);
  if (demoToggle.checked && !pendingAnswer) {
    card.append(element("p", "demo-badge", text("demoHint")));
  }
  if (pendingAnswer) {
    card.append(element("p", "screen-prompt", text("confirmAnswer", { answer: displayAnswer(pendingAnswer, field) })));
    const row = element("div", "button-row");
    addButton(row, text("yes"), () => confirmCurrentAnswer(true), "button button-primary");
    addButton(row, text("no"), () => confirmCurrentAnswer(false), "button button-secondary");
    card.append(row);
  }
  view.replaceChildren(card);
}

function displayAnswer(answer, field) {
  if (field.kind !== "digits" && field.kind !== "range") return answer;
  return answer.replace(/\d{1,4}/g, group => group).replace(/(\d{4})(?=\d)/g, "$1 ");
}

function renderNameCheck() {
  const card = createScreen(text("chooseSpelling"), "");
  const row = element("div", "button-row");
  addButton(row, text("useSpokenSpelling", { name: answers.fullName }), () => {
    continueAfterNameCheck(answers.fullName);
  }, "button button-primary");
  addButton(row, text("useSampleSpelling"), () => {
    continueAfterNameCheck("Rukmani");
  }, "button button-secondary");
  card.append(row);
  view.replaceChildren(card);
}

function renderSummary() {
  const card = createScreen(text("summary"), text("summaryPrompt"));
  const list = element("div", "summary-list");
  FORMS[currentForm].fields.forEach(field => {
    const item = element("div", "summary-item");
    item.append(element("span", "summary-label", text("field_" + field.key)));
    const value = answers[field.key] || "";
    let visibleValue = value;
    if (field.key === "aadhaar" || field.key === "bank") visibleValue = "•".repeat(Math.max(0, value.length - 4)) + value.slice(-4);
    const valueNode = element("span", "summary-value", visibleValue);
    item.append(valueNode);
    if (changeMode) {
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.setAttribute("aria-label", text("field_" + field.key));
      item.addEventListener("click", () => {
        fieldIndex = FORMS[currentForm].fields.indexOf(field);
        pendingAnswer = "";
        changeMode = false;
        screen = "question";
        render();
      });
    }
    list.append(item);
  });
  card.append(list);
  if (changeMode) {
    card.append(element("p", "screen-note", text("chooseChange")));
  } else {
    const row = element("div", "button-row");
    addButton(row, text("submit"), () => {
      screen = "success";
      render();
      speak(text("submitted") + " " + text("demoOnly"));
    }, "button button-primary");
    addButton(row, text("change"), () => {
      changeMode = true;
      render();
      speak(text("chooseChange"));
    }, "button button-secondary");
    card.append(row);
  }
  view.replaceChildren(card);
}

function renderSuccess() {
  const card = createScreen(text("submitted"), "");
  card.append(element("div", "success-mark", "✓"));
  card.append(element("p", "demo-badge", text("demoOnly")));
  view.replaceChildren(card);
}

function render() {
  if (screen === "language") return renderLanguage();
  if (screen === "form") renderForm();
  else if (screen === "question") renderQuestion();
  else if (screen === "nameCheck") renderNameCheck();
  else if (screen === "summary") renderSummary();
  else if (screen === "success") renderSuccess();
  updateUtilities();
}

function updateUtilities() {
  const dict = T[language || "en"];
  document.getElementById("demo-label").textContent = text("demoMode");
  document.getElementById("typed-label").textContent = text("typeAnswer");
  input.placeholder = text("typePlaceholder");
  document.getElementById("typed-submit").textContent = text("continue");
  repeatButton.textContent = text("hearAgain");
  backButton.textContent = text("back");
  restartButton.textContent = text("startOver");
  listenButton.textContent = isListening ? text("listening") : text("listen");
  listenButton.classList.toggle("listening", isListening);
  listenButton.setAttribute("aria-label", isListening ? text("listening") : text("listen"));
  listenButton.disabled = isListening || !("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  hint.textContent = typedMode ? text("typedHint") : (screen === "language" ? dict.languageTyped : "");
  document.getElementById("typed-form").classList.toggle("typed-mode", typedMode);
}

function askQuestion() {
  const field = activeField();
  speak(text("answerQuestion", { field: text("field_" + field.key) }));
  if (demoToggle.checked && answers[field.key] === undefined) {
    const timer = window.setTimeout(() => {
      if (screen === "question" && !pendingAnswer && demoToggle.checked) {
        validateAnswer(field.sample);
      }
    }, 250);
    demoTimer = timer;
  }
}

function normalizeDigits(value) {
  let normalized = value.replace(/[०-९]/g, char => String("०१२३४५६७८९".indexOf(char)));
  normalized = normalized.replace(/[௦-௯]/g, char => String("௦௧௨௩௪௫௬௭௮௯".indexOf(char)));
  const map = DIGIT_WORDS[language || "en"];
  const tokens = normalized.toLocaleLowerCase().replace(/[.,!?;:]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return "";
  const mapped = tokens.map(token => map[token]);
  if (mapped.every(value => value !== undefined)) {
    if (mapped.length > 1 && mapped.every(value => value >= 0 && value <= 9)) return mapped.join("");
    if (mapped.length === 2 && mapped[0] >= 20 && mapped[0] <= 90 && mapped[0] % 10 === 0 && mapped[1] > 0 && mapped[1] < 10) return String(mapped[0] + mapped[1]);
    return mapped.map(String).join("");
  }
  return normalized.replace(/[^\d]/g, "");
}

function validateAnswer(raw) {
  const field = activeField();
  let value = String(raw).trim();
  if (!value) {
    setStatus(text("invalidNumber"), true);
    speak(text("invalidNumber"));
    return;
  }
  if (field.kind === "digits") {
    value = normalizeDigits(value);
    const expected = field.length || (field.minLength + "-" + field.maxLength);
    if (field.length && value.length !== field.length) {
      const message = text("invalidDigits", { count: value.length, expected });
      setStatus(message, true);
      speak(message);
      return;
    }
    if (field.minLength && (value.length < field.minLength || value.length > field.maxLength)) {
      const message = text("invalidDigits", { count: value.length, expected });
      setStatus(message, true);
      speak(message);
      return;
    }
    if (field.mobile && !/^[6-9]\d{9}$/.test(value)) {
      const message = text("invalidMobile");
      setStatus(message, true);
      speak(message);
      return;
    }
  } else if (field.kind === "range") {
    value = normalizeDigits(value);
    if (!/^\d+$/.test(value)) {
      setStatus(text("invalidNumber"), true);
      speak(text("invalidNumber"));
      return;
    }
    const numeric = Number(value);
    if (numeric < field.min || numeric > field.max) {
      const message = text("invalidRange", { min: field.min, max: field.max });
      setStatus(message, true);
      speak(message);
      return;
    }
    value = String(numeric);
  }
  setStatus("");
  pendingAnswer = value;
  screen = "question";
  render();
  speak(text("confirmAnswer", { answer: displayAnswer(value, field) }));
}

function confirmCurrentAnswer(isYes) {
  if (!isYes) {
    pendingAnswer = "";
    render();
    speak(text("answerQuestion", { field: text("field_" + activeField().key) }));
    return;
  }
  const field = activeField();
  answers[field.key] = pendingAnswer;
  pendingAnswer = "";
  if (currentForm === "widow" && field.key === "fullName" && editDistance(answers.fullName.toLowerCase(), "rukmani") <= 2 && answers.fullName.toLowerCase() !== "rukmani") {
    screen = "nameCheck";
    render();
    speak(text("chooseSpelling"));
    return;
  }
  advanceQuestion();
}

function continueAfterNameCheck(name) {
  answers.fullName = name;
  screen = "question";
  advanceQuestion();
}

function advanceQuestion() {
  fieldIndex += 1;
  if (fieldIndex >= FORMS[currentForm].fields.length) {
    screen = "summary";
    changeMode = false;
    render();
    readSummary();
    return;
  }
  render();
  askQuestion();
}

function readSummary() {
  const spoken = FORMS[currentForm].fields.map(field => {
    const value = field.key === "aadhaar" || field.key === "bank"
      ? "ending " + answers[field.key].slice(-4)
      : displayAnswer(answers[field.key], field);
    return text("field_" + field.key) + ": " + value;
  });
  speak(text("summaryRead") + " " + spoken.join(". "));
}

function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

function recognizeLanguage(value) {
  const lower = value.trim().toLowerCase();
  if (/^(hi|hindi|हिन्दी|हिंदी)$/.test(lower)) return "hi";
  if (/^(ta|tamil|தமிழ்)$/.test(lower)) return "ta";
  if (/^(en|english)$/.test(lower)) return "en";
  return null;
}

function matchForm(value) {
  const lower = value.toLocaleLowerCase();
  return Object.keys(FORMS).filter(id => {
    const names = [nameOf(id), ...text(FORMS[id].words).split(/\s+/)];
    return names.some(word => word && lower.includes(word.toLocaleLowerCase()));
  });
}

function yesNo(value) {
  const lower = value.trim().toLocaleLowerCase().replace(/[.,!?]/g, "");
  const yesTerms = T[language].affirmative.split(",").map(item => item.trim().toLocaleLowerCase());
  const noTerms = T[language].negative.split(",").map(item => item.trim().toLocaleLowerCase());
  if (yesTerms.some(term => term === lower)) return true;
  if (noTerms.some(term => term === lower)) return false;
  return null;
}

function handleInput(value) {
  const answer = value.trim();
  if (!answer) return;
  setStatus("");
  if (screen === "language") {
    const code = recognizeLanguage(answer);
    if (code) chooseLanguage(code);
    else setStatus(text("languageTyped"), true);
    return;
  }
  if (screen === "form") {
    if (pendingForm) {
      const result = yesNo(answer);
      if (result === true) acceptForm();
      else if (result === false) { pendingForm = null; render(); speak(text("chooseFormPrompt")); }
      else { setStatus(text("unclear"), true); speak(text("unclear")); }
      return;
    }
    const matches = matchForm(answer);
    if (matches.length === 1) chooseForm(matches[0]);
    else {
      setStatus(text("matchForm"), true);
      speak(text("matchForm"));
    }
    return;
  }
  if (screen === "question") {
    if (pendingAnswer) {
      const result = yesNo(answer);
      if (result === null) {
        setStatus(text("unclear"), true);
        speak(text("unclear"));
      } else confirmCurrentAnswer(result);
    } else validateAnswer(answer);
    return;
  }
  if (screen === "summary" && changeMode) {
    const matches = FORMS[currentForm].fields.filter(field => text("field_" + field.key).toLocaleLowerCase().includes(answer.toLocaleLowerCase()));
    if (matches.length === 1) {
      fieldIndex = FORMS[currentForm].fields.indexOf(matches[0]);
      changeMode = false;
      screen = "question";
      render();
    } else setStatus(text("chooseChange"), true);
  }
}

function listen() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    setStatus(text("listenUnavailable"), true);
    return;
  }
  if (isListening) return;
  const wait = "speechSynthesis" in window && window.speechSynthesis.speaking ? 500 : 0;
  window.setTimeout(() => beginRecognition(Recognition), wait);
}

function beginRecognition(Recognition) {
  if (isListening) return;
  try {
    recognition = new Recognition();
    recognition.lang = T[language || "en"].langCode;
    recognition.continuous = false;
    recognition.interimResults = true;
    let gotResult = false;
    let failedThisListen = false;
    let permissionDenied = false;
    isListening = true;
    setStatus(text("listeningHint"), false);
    updateUtilities();
    const resetSilenceTimer = () => {
      window.clearTimeout(silenceTimer);
      silenceTimer = window.setTimeout(() => {
        if (recognition && isListening) recognition.stop();
      }, 8000);
    };
    recognition.onstart = () => {
      resetSilenceTimer();
    };
    recognition.onresult = event => {
      resetSilenceTimer();
      const result = event.results[event.results.length - 1];
      if (result.isFinal) {
        gotResult = true;
        handleInput(result[0].transcript);
      }
    };
    recognition.onerror = event => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        permissionDenied = true;
        isListening = false;
        typedMode = true;
        setStatus(text("denied"), true);
        updateUtilities();
        return;
      }
      if (event.error !== "aborted") {
        failedThisListen = true;
        failedListens += 1;
        if (failedListens >= 2) typedMode = true;
        setStatus(event.error === "no-speech" ? text("noSpeech") : text("listenError"), true);
      }
    };
    recognition.onend = () => {
      isListening = false;
      window.clearTimeout(silenceTimer);
      if (!gotResult && !failedThisListen && !permissionDenied) {
        failedListens += 1;
        if (failedListens >= 2) typedMode = true;
        if (status.textContent === text("listeningHint")) setStatus(text("noSpeech"), true);
      }
      updateUtilities();
    };
    recognition.start();
  } catch (error) {
    isListening = false;
    typedMode = true;
    setStatus(text("listenError"), true);
    updateUtilities();
  }
}

function repeatPrompt() {
  if (screen === "language") {
    setStatus(text("languageTyped"));
    return;
  }
  if (screen === "form") speak(pendingForm ? text("confirmForm", { form: nameOf(pendingForm) }) : text("chooseFormPrompt"));
  else if (screen === "question" && pendingAnswer) speak(text("confirmAnswer", { answer: displayAnswer(pendingAnswer, activeField()) }));
  else if (screen === "question") speak(text("answerQuestion", { field: text("field_" + activeField().key) }));
  else if (screen === "nameCheck") speak(text("chooseSpelling"));
  else if (screen === "summary") readSummary();
  else if (screen === "success") speak(text("submitted") + " " + text("demoOnly"));
}

function back() {
  setStatus("");
  if (screen === "form") {
    screen = "language";
    language = null;
    renderLanguage();
  } else if (screen === "question") {
    if (pendingAnswer) {
      pendingAnswer = "";
      render();
      return;
    }
    if (fieldIndex > 0) {
      fieldIndex -= 1;
      pendingAnswer = "";
      render();
      askQuestion();
    } else {
      screen = "form";
      currentForm = null;
      render();
    }
  } else if (screen === "nameCheck") {
    screen = "question";
    pendingAnswer = "";
    render();
  } else if (screen === "summary") {
    screen = "question";
    fieldIndex = FORMS[currentForm].fields.length - 1;
    pendingAnswer = "";
    changeMode = false;
    render();
    askQuestion();
  } else if (screen === "success") {
    screen = "summary";
    render();
  }
}

function restart() {
  if (recognition && isListening) recognition.abort();
  isListening = false;
  language = null;
  currentForm = null;
  fieldIndex = 0;
  answers = {};
  pendingForm = null;
  pendingAnswer = "";
  failedListens = 0;
  typedMode = false;
  changeMode = false;
  screen = "language";
  setStatus("");
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  renderLanguage();
}

typedForm.addEventListener("submit", event => {
  event.preventDefault();
  handleInput(input.value);
  input.value = "";
});
listenButton.addEventListener("click", listen);
repeatButton.addEventListener("click", repeatPrompt);
backButton.addEventListener("click", back);
restartButton.addEventListener("click", restart);
demoToggle.addEventListener("change", () => {
  setStatus("");
  render();
  if (screen === "question" && demoToggle.checked && !pendingAnswer) askQuestion();
});
document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  restart();
});

renderLanguage();
