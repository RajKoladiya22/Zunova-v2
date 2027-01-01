import type { Lang } from "@/lib/langs";
import { ml } from "@/lib/translations/ml";
import { mr } from "@/lib/translations/mr";
import { pa } from "@/lib/translations/pa";
import { ta } from "@/lib/translations/ta";
import { te } from "@/lib/translations/te";

// Server-side copy for every language. Client components get one language's copy as a
// prop, so this file (and every translation) stays out of the browser bundle.

export type Copy = {
  skip: string;
  navJoin: string;
  lang: string;
  tag: string;
  h1: string;
  sub: string;
  soon: string;
  fh: string;
  name: string;
  phone: string;
  city: string;
  email: string;
  opt: string;
  researchH: string;
  researchP: string;
  role: string;
  roleTaking: string;
  rolePlanning: string;
  roleFamily: string;
  roleClinician: string;
  roleOther: string;
  stage: string;
  stageStart: string;
  stageEarly: string;
  stageLater: string;
  stageStopped: string;
  stageNa: string;
  diet: string;
  dietVeg: string;
  dietEgg: string;
  dietNonveg: string;
  needs: string;
  needProtein: string;
  needMeals: string;
  needHydration: string;
  needNausea: string;
  needDigestion: string;
  needIndian: string;
  needBreakfast: string;
  needSpice: string;
  needOffice: string;
  needStrength: string;
  researchConsent: string;
  consent: string;
  how: string;
  go: string;
  sending: string;
  eName: string;
  ePhone: string;
  eEmail: string;
  eOk: string;
  eResearch: string;
  eSend: string;
  okH: string;
  okP: string;
  pvH: string;
  pvP: string;
  pvN: string;
  proof1: string;
  proof2: string;
  proof3: string;
  proof4: string;
  whyH: string;
  whyIntro: string;
  why1: string;
  why1p: string;
  why1s: string;
  why1k: string;
  why2: string;
  why2p: string;
  why2s: string;
  why2k: string;
  why3: string;
  why3p: string;
  why3s: string;
  why3k: string;
  why4: string;
  why4p: string;
  why4s: string;
  why4k: string;
  why5: string;
  why5p: string;
  why5s: string;
  why5k: string;
  why6: string;
  why6p: string;
  why7: string;
  why7p: string;
  why7s: string;
  why7k: string;
  why8: string;
  why8p: string;
  why8s: string;
  why8k: string;
  solH: string;
  solIntro: string;
  sol1: string;
  sol1p: string;
  sol2: string;
  sol2p: string;
  sol3: string;
  sol3p: string;
  sol4: string;
  sol4p: string;
  whoH: string;
  whoIntro: string;
  whoK: string;
  who1: string;
  who1k: string;
  who1p: string;
  who2: string;
  who2k: string;
  who2p: string;
  who3: string;
  who3k: string;
  who3p: string;
  who4: string;
  who4k: string;
  who4p: string;
  dayH: string;
  dayIntro: string;
  dayK: string;
  day1: string;
  day1k: string;
  day1p: string;
  day2: string;
  day2k: string;
  day2p: string;
  day3: string;
  day3k: string;
  day3p: string;
  mh: string;
  m1: string;
  m1for: string;
  m1p: string;
  m2: string;
  m2for: string;
  m2p: string;
  m3: string;
  m3for: string;
  m3p: string;
  m4: string;
  m4for: string;
  m4p: string;
  cd: string;
  mn: string;
  vh: string;
  vk: string;
  v1: string;
  v1k: string;
  v1p: string;
  v2: string;
  v2k: string;
  v2p: string;
  v3: string;
  v3k: string;
  v3p: string;
  v4: string;
  v4k: string;
  v4p: string;
  qh: string;
  q1: string;
  a1: string;
  q2: string;
  a2: string;
  q3: string;
  a3: string;
  q4: string;
  a4: string;
  q5: string;
  a5: string;
  q6: string;
  a6: string;
  q7: string;
  a7: string;
  q8: string;
  a8: string;
  qWhat: string;
  aWhat: string;
  qBuy: string;
  aBuy: string;
  qVeg: string;
  aVeg: string;
  metaTitle: string;
  metaDescription: string;
  /** Alt text for the four pack images. Describes the picture only, no product claims. */
  altTub: string;
  altBottle: string;
  altPouch: string;
  altRange: string;
  ph: string;
  p1: string;
  p1d: string;
  p2: string;
  p2d: string;
  p3: string;
  p3d: string;
  p4: string;
  p4d: string;
  p5: string;
  p5d: string;
  p6: string;
  p6d: string;
  install: string;
  installBtn: string;
  dismiss: string;
  leg: string;
  noteHealth: string;
};

export const TEXT: Record<Lang, Copy> = {
  en: {
    skip: "Skip to waitlist",
    navJoin: "Get launch updates",
    lang: "Language",
    tag: "Every day, link by link.",
    h1: "Good nutrition, even on small meals",
    sub: "Light protein drinks, an electrolyte stick and a ginger lozenge, being made for Indian homes.",
    soon: "Not on sale yet. Joining is free.",
    fh: "Get launch updates",
    name: "Your name",
    phone: "WhatsApp number",
    city: "City",
    email: "Email",
    opt: "(optional)",
    researchH: "Help us plan the range",
    researchP:
      "Optional. These answers help us design food that fits Indian meals. Do not send medicine names, doses, weight or lab reports.",
    role: "I am",
    roleTaking: "Taking a GLP-1 medicine",
    rolePlanning: "Planning to start",
    roleFamily: "Supporting someone at home",
    roleClinician: "A doctor or dietitian",
    roleOther: "Here for everyday nutrition",
    stage: "Where I am now",
    stageStart: "Just started",
    stageEarly: "1 to 3 months",
    stageLater: "More than 3 months",
    stageStopped: "Have stopped",
    stageNa: "Not taking one",
    diet: "Usual food",
    dietVeg: "Vegetarian",
    dietEgg: "Eggetarian",
    dietNonveg: "Non-vegetarian",
    needs: "What is hardest right now",
    needProtein: "Protein on a small appetite",
    needMeals: "Eating enough at meals",
    needHydration: "Drinking enough water",
    needNausea: "Nausea around food",
    needDigestion: "Constipation or loose stools",
    needIndian: "Indian home food and protein",
    needBreakfast: "Getting through breakfast",
    needSpice: "Spice, fat or heavy plates",
    needOffice: "Office and canteen meals",
    needStrength: "Feeling weaker on smaller meals",
    researchConsent:
      "I agree that Zunova may keep these optional answers to plan products. I can ask for them to be deleted.",
    consent:
      "I am 18 or older and I agree to get WhatsApp messages from Zunova about its launch.",
    how: "How we use your details",
    go: "Get launch updates",
    sending: "Saving…",
    eName: "Please write your name.",
    ePhone: "Please check the number. An Indian mobile number has 10 digits.",
    eEmail: "Please check the email address.",
    eOk: "Please tick this box so that we may message you.",
    eResearch: "Please tick the research box, or leave the optional questions blank.",
    eSend: "Your details were not saved. Please check your internet and try again.",
    okH: "You are on the list",
    okP: "Thank you. We will message you on WhatsApp when the first products are ready. Reply STOP or write to info@zunovacare.com to leave the list at any time.",
    pvH: "This is a preview",
    pvP: "The form works, but it is not connected yet, so nothing was saved.",
    pvN: "Preview: this form is not connected yet, so it saves nothing.",
    proof1: "Made for Indian plates",
    proof2: "Vegetarian range planned",
    proof3: "Full ingredient list on every pack",
    proof4: "Ask your doctor first",
    whyH: "Smaller meals, made simpler",
    whyIntro:
      "When you eat less, it is harder to fit everything on the plate.",
    why1: "Protein is easy to miss",
    why1p: "Dal, roti and rice can fill you up before you have had much protein.",
    why1s: "Dal, roti and rice can fill you up first.",
    why1k: "Plate",
    why2: "Breakfast gets skipped",
    why2p: "Poha, paratha and chai are easy to leave half-eaten.",
    why2s: "Poha, paratha and chai are easy to leave half-eaten.",
    why2k: "Morning",
    why3: "Meals can feel uneasy",
    why3p: "Food can sit longer. Hot, oily, fried or very spicy plates, creamy gravy and a full thali feel harder. Many people live on toast and tea, and protein drops further. Indian food is not the problem. Mild home cooking is often easier.",
    why3s: "Hot, oily, fried or very spicy plates feel harder.",
    why3k: "Meals",
    why4: "Water gets forgotten",
    why4p: "When you eat less, it is easy to drink less too.",
    why4s: "When you eat less, it is easy to drink less too.",
    why4k: "Fluids",
    why5: "The gut feels stuck or unsettled",
    why5p: "Constipation, reflux, vomiting and loose stools are common complaints, especially when a dose starts or goes up. Food volume and fat make this harder.",
    why5s: "Constipation, reflux and loose stools are common.",
    why5k: "Gut",
    why6: "Spice, ghee and heavy plates sit longer",
    why6p: "Indian food is not the problem. A slowed stomach struggles with fried food, creamy gravy and a full thali. Mild home cooking is often easier.",
    why7: "Office days are harder",
    why7p: "Canteen meals and late dinners leave little room for planning.",
    why7s: "Canteen meals and late dinners leave little room for planning.",
    why7k: "Office",
    why8: "Strength can fade while the scale moves",
    why8p: "When meals get smaller, people notice stairs, bags and tiredness. Everyday protein, water and real meals still matter. This is not a medicine claim.",
    why8s: "Stairs, bags and tiredness show up as meals shrink.",
    why8k: "Strength",
    solH: "What we are making",
    solIntro:
      "A small set of everyday foods for people who eat smaller meals.",
    sol1: "Protein without a heavy shake",
    sol1p: "A clear whey drink and a plant protein drink are planned to mix into water or milk, so protein can sit beside dal, paneer, curd and eggs.",
    sol2: "Water when thirst is low",
    sol2p: "A small electrolyte stick is planned for a 500 ml bottle. It is there to make drinking easier through the day.",
    sol3: "A ginger lozenge in saunf-nimbu flavour",
    sol3p: "Made with dried ginger and ginger extract. It is a food, not a treatment.",
    sol4: "Built around Indian homes",
    sol4p: "The range is being planned for dal-roti plates, vegetarian homes, office dabbas and people who cannot finish a Western-style shake.",
    whoH: "Who this waitlist is for",
    whoIntro: "Join if any of these is you. Optional questions help us plan the range. They are not a diagnosis.",
    whoK: "Who can join",
    who1: "Taking a GLP-1 medicine",
    who1k: "Smaller appetite",
    who1p: "You are eating less and want everyday food that fits a smaller appetite.",
    who2: "Planning to start",
    who2k: "Getting ready",
    who2p: "You want to understand the food side before meals change.",
    who3: "Supporting someone at home",
    who3k: "At home",
    who3p: "You cook, pack or shop for a person whose appetite has dropped.",
    who4: "A doctor or dietitian",
    who4k: "In clinic",
    who4p: "You want to see what we are making before you talk about food with patients.",
    dayH: "A simpler day, not a longer shelf",
    dayIntro:
      "A short daily set that sits next to home food.",
    dayK: "A short day",
    day1: "Keep the meal. Add what is missing.",
    day1k: "With the meal",
    day1p: "Dal, roti, paneer, curd and eggs stay. The drinks are meant to fill a protein gap when the plate is small.",
    day2: "Drink through the day.",
    day2k: "Through the day",
    day2p: "The hydration stick is an everyday drink. It does not treat dehydration. If someone is vomiting or cannot keep fluids down, call a doctor.",
    day3: "Call the doctor when it is more than food.",
    day3k: "When to call",
    day3p: "Severe vomiting, dark urine, fainting, or symptoms that last for weeks need medical care. Zunova is food, not treatment.",
    mh: "What we are making",
    m1: "A clear protein drink",
    m1for: "For protein when a full meal feels too much",
    m1p: "Whey protein that mixes light and clear, closer to nimbu pani than to a milkshake. Contains milk.",
    m2: "A plant protein drink",
    m2for: "For vegetarian homes and people who skip whey",
    m2p: "Made with soy and pea protein, for people who do not want whey. Contains soy.",
    m3: "A hydration drink",
    m3for: "For days when thirst and fluids drop",
    m3p: "A small stick of electrolytes that you mix into a 500 ml bottle of water.",
    m4: "A ginger lozenge",
    m4for: "A chewable ginger lozenge",
    m4p: "Dried ginger and ginger extract, in saunf-nimbu flavour.",
    cd: "Concept design. The pack, numbers and flavour may change.",
    mn: "All four are planned as vegetarian. The recipes are still being tested, so details may change before launch.",
    vh: "What you can expect from us",
    vk: "How we work",
    v1: "Every ingredient on the pack",
    v1k: "On the pack",
    v1p: "Every ingredient, with the amount of each active one, in words you can read.",
    v2: "No added sugar",
    v2k: "Sweetness",
    v2p: "If an ingredient brings its own natural sugar, the label will say so.",
    v3: "Tested before it is sold",
    v3k: "Before sale",
    v3p: "Nothing goes on sale until lab reports are in our hands.",
    v4: "No miracle promises",
    v4k: "Food, not medicine",
    v4p: "These are foods, not medicines. They do not replace meals, treatment or your doctor's advice.",
    qh: "Questions",
    q1: "When will you launch?",
    a1: "We have not fixed a public date. We will tell the waitlist first.",
    q2: "Do I have to pay or buy anything?",
    a2: "No. Joining is free and does not bind you to buy.",
    q3: "Can I take these with my medicines?",
    a3: "Please ask your doctor before you add any supplement, above all if you take regular medicines, have high blood pressure, a bleeding disorder, or a kidney or heart condition, or are pregnant.",
    q4: "How do I leave the list?",
    a4: "Write to info@zunovacare.com or reply STOP to any message from us. We will delete your details.",
    q5: "Is this only for people on GLP-1 medicines?",
    a5: "No. The range is for anyone eating smaller meals. The waitlist also asks optional questions so we can learn what people on GLP-1 medicines find hardest.",
    q6: "Will these products stop nausea or protect muscle?",
    a6: "No. They are foods. They do not treat nausea, vomiting, constipation or muscle loss, and they do not replace meals, exercise or your doctor's advice.",
    q7: "Are these meal replacements?",
    a7: "No. They are planned to sit beside Indian home food, not to replace dal, roti, paneer, curd, eggs or the rest of the plate.",
    q8: "Should I stop my medicine if eating is hard?",
    a8: "Do not stop or change a medicine because of this page. Talk to the doctor who prescribed it. Seek care quickly if vomiting is severe or you cannot keep fluids down.",
    qWhat: "What is Zunova?",
    aWhat: "Zunova is an Indian nutrition brand by Girama Lifescience Pvt. Ltd. It is developing protein drinks, an electrolyte stick and a ginger lozenge for people who eat smaller meals.",
    qBuy: "Where can I buy Zunova?",
    aBuy: "Nowhere yet. Zunova is not on sale, online or in shops. People on the launch list will hear first on WhatsApp when it is ready.",
    qVeg: "Is Zunova vegetarian?",
    aVeg: "Yes, all four products are planned as vegetarian. The clear protein drink contains milk, and the plant protein drink contains soy.",
    altTub: "Zunova day tub and daily sachet",
    altBottle: "Zunova bottle",
    altPouch: "Zunova refill pouch",
    altRange: "Zunova packaging arranged together",
    metaTitle: "Zunova | Light protein and hydration for smaller meals",
    metaDescription:
      "Light protein drinks, an electrolyte stick and a ginger lozenge, being made for Indian homes where meals are smaller. Join the free launch list.",
    ph: "How we use your details",
    p1: "What we keep",
    p1d: "Your name, WhatsApp number, city and email if you give them, language, consent date, and any optional answers you agree to share. Please do not send medicine names, doses, weight or lab reports.",
    p2: "Why",
    p2d: "To message you about the Zunova launch, and, only if you agree, to plan products from the optional answers. We do not sell your details.",
    p3: "Where",
    p3d: "In a private Google Sheet that only the Zunova team can open. Google may store it outside India.",
    p4: "How long",
    p4d: "Until you ask us to delete it, or six months after launch, whichever comes first.",
    p5: "Your choice",
    p5d: "You can see, correct or delete your details, or take back your consent, by writing to info@zunovacare.com.",
    p6: "Complaints",
    p6d: "Write to us first at the same address. You also have the right to complain to the Data Protection Board of India.",
    install: "Add Zunova to your home screen for quicker access.",
    installBtn: "Add to home screen",
    dismiss: "Not now",
    leg: "Zunova is a brand of Girama Lifescience Pvt. Ltd., India. The colours, chain and pack language on this page are concept designs, not finished products.",
    noteHealth:
      "This page is general information. It is not medical advice. Talk to your doctor about any medicine or diet change.",
  },
  hi: {
    skip: "वेटलिस्ट पर जाएँ",
    navJoin: "लॉन्च अपडेट पाएँ",
    lang: "भाषा",
    tag: "हर दिन, कड़ी से कड़ी।",
    h1: "खाना कम हो, तब भी पोषण अच्छा हो",
    sub: "हल्के प्रोटीन ड्रिंक, इलेक्ट्रोलाइट स्टिक और अदरक की लोज़ेंज, भारतीय घरों के लिए बनाए जा रहे हैं।",
    soon: "अभी बिक्री शुरू नहीं हुई है। जुड़ना मुफ़्त है।",
    fh: "लॉन्च अपडेट पाएँ",
    name: "आपका नाम",
    phone: "WhatsApp नंबर",
    city: "शहर",
    email: "ईमेल",
    opt: "(ज़रूरी नहीं)",
    researchH: "रेंज बनाने में मदद करें",
    researchP:
      "ज़रूरी नहीं। ये जवाब भारतीय खाने के हिसाब से प्रोडक्ट सोचने में मदद करेंगे। दवा का नाम, डोज़, वज़न या लैब रिपोर्ट न भेजें।",
    role: "मैं",
    roleTaking: "GLP-1 दवा ले रहा/रही हूँ",
    rolePlanning: "शुरू करने की सोच रहा/रही हूँ",
    roleFamily: "घर में किसी की मदद कर रहा/रही हूँ",
    roleClinician: "डॉक्टर या डाइटिशियन हूँ",
    roleOther: "रोज़ के पोषण के लिए आया/आई हूँ",
    stage: "अभी कहाँ हूँ",
    stageStart: "अभी शुरू किया है",
    stageEarly: "1 से 3 महीने",
    stageLater: "3 महीने से ज़्यादा",
    stageStopped: "बंद कर चुका/चुकी हूँ",
    stageNa: "कोई ऐसी दवा नहीं लेता/लेती",
    diet: "आमतौर पर क्या खाते हैं",
    dietVeg: "शाकाहारी",
    dietEgg: "अंडा लेते हैं",
    dietNonveg: "मांसाहारी",
    needs: "अभी सबसे मुश्किल क्या है",
    needProtein: "कम भूख में प्रोटीन",
    needMeals: "खाने में पर्याप्त मात्रा",
    needHydration: "पर्याप्त पानी",
    needNausea: "खाने के आसपास मतली",
    needDigestion: "कब्ज़ या पतला पेट",
    needIndian: "भारतीय घर का खाना और प्रोटीन",
    needBreakfast: "नाश्ता पूरा करना",
    needSpice: "तीखा, चिकना या भारी खाना",
    needOffice: "ऑफ़िस और कैंटीन का खाना",
    needStrength: "कम खाने पर कमज़ोरी लगना",
    researchConsent:
      "मैं सहमत हूँ कि Zunova ये वैकल्पिक जवाब प्रोडक्ट योजना के लिए रख सकता है। मैं इन्हें मिटवाने को कह सकता/सकती हूँ।",
    consent:
      "मेरी उम्र 18 साल या उससे ज़्यादा है और मुझे Zunova के लॉन्च के बारे में WhatsApp मैसेज पाना मंज़ूर है।",
    how: "आपकी जानकारी का इस्तेमाल",
    go: "लॉन्च अपडेट पाएँ",
    sending: "सेव हो रहा है…",
    eName: "कृपया अपना नाम लिखें।",
    ePhone: "कृपया नंबर जाँच लें। भारतीय मोबाइल नंबर 10 अंकों का होता है।",
    eEmail: "कृपया ईमेल जाँच लें।",
    eOk: "मैसेज भेजने की अनुमति के लिए यहाँ टिक करें।",
    eResearch: "रिसर्च वाले बॉक्स पर टिक करें, या वैकल्पिक सवाल खाली छोड़ दें।",
    eSend: "आपकी जानकारी सेव नहीं हुई। इंटरनेट देखकर फिर से कोशिश करें।",
    okH: "आप लिस्ट में जुड़ गए हैं",
    okP: "धन्यवाद। पहले प्रोडक्ट तैयार होते ही हम आपको WhatsApp पर मैसेज करेंगे। लिस्ट से हटने के लिए कभी भी STOP भेजें या info@zunovacare.com पर लिखें।",
    pvH: "यह सिर्फ़ प्रीव्यू है",
    pvP: "फ़ॉर्म चल रहा है, लेकिन अभी जोड़ा नहीं गया है, इसलिए कुछ भी सेव नहीं हुआ।",
    pvN: "प्रीव्यू: यह फ़ॉर्म अभी जोड़ा नहीं गया है, इसलिए कुछ सेव नहीं होगा।",
    proof1: "भारतीय थाली के लिए",
    proof2: "शाकाहारी रेंज की योजना",
    proof3: "हर पैक पर पूरी सामग्री सूची",
    proof4: "पहले डॉक्टर से पूछें",
    whyH: "छोटा खाना, आसान ढंग से",
    whyIntro:
      "जब आप कम खाते हैं, थाली में सब कुछ समेटना मुश्किल हो जाता है।",
    why1: "प्रोटीन आसानी से छूट जाता है",
    why1p: "दाल, रोटी और चावल पेट भर सकते हैं, इससे पहले कि आपने ज़्यादा प्रोटीन लिया हो।",
    why1s: "दाल, रोटी और चावल पहले पेट भर सकते हैं।",
    why1k: "थाली",
    why2: "नाश्ता छूट जाता है",
    why2p: "पोहा, पराठा और चाय आधी छोड़ देना आसान है।",
    why2s: "पोहा, पराठा और चाय आधी छोड़ देना आसान है।",
    why2k: "सुबह",
    why3: "खाना बेचैन लग सकता है",
    why3p: "खाना देर तक पेट में रह सकता है। गरम, तैलीय, तला या बहुत तीखा खाना, मलाई वाली ग्रेवी और पूरी थाली भारी लगती है। कई लोग टोस्ट और चाय पर आ जाते हैं, और प्रोटीन और घटता है। भारतीय खाना समस्या नहीं है। हल्का घर का खाना अक्सर आसान होता है।",
    why3s: "गरम, तैलीय, तला या बहुत तीखा खाना भारी लगता है।",
    why3k: "खाना",
    why4: "पानी भूल जाता है",
    why4p: "जब आप कम खाते हैं, पानी भी कम पीना आसान हो जाता है।",
    why4s: "जब आप कम खाते हैं, पानी भी कम पीना आसान हो जाता है।",
    why4k: "पानी",
    why5: "पेट अटक जाता है या बिगड़ जाता है",
    why5p: "कब्ज़, जलन, उल्टी और पतला पेट आम शिकायतें हैं, खासकर जब दवा शुरू हो या डोज़ बढ़े। ज़्यादा मात्रा और चिकनाई इसे और मुश्किल बनाती है।",
    why5s: "कब्ज़, जलन और पतला पेट आम शिकायतें हैं।",
    why5k: "पेट",
    why6: "मिर्च, घी और भारी थाली देर तक रहती है",
    why6p: "भारतीय खाना समस्या नहीं है। धीमे पेट को तला खाना, मलाई वाली ग्रेवी और पूरी थाली भारी लगती है। हल्का घर का खाना अक्सर आसान होता है।",
    why7: "ऑफ़िस के दिन और मुश्किल होते हैं",
    why7p: "कैंटीन का खाना और देर का भोजन योजना के लिए कम जगह छोड़ते हैं।",
    why7s: "कैंटीन का खाना और देर का भोजन योजना के लिए कम जगह छोड़ते हैं।",
    why7k: "ऑफ़िस",
    why8: "तराज़ू हिले, ताकत कम लगे",
    why8p: "खाना कम होने पर सीढ़ियाँ, थैले और थकान साफ़ दिखते हैं। रोज़ का प्रोटीन, पानी और असली खाना तब भी मायने रखते हैं। यह दवा का दावा नहीं है।",
    why8s: "खाना कम होने पर सीढ़ियाँ, थैले और थकान दिखते हैं।",
    why8k: "ताकत",
    solH: "हम क्या बना रहे हैं",
    solIntro:
      "कम खाना खाने वालों के लिए रोज़ के खाद्य पदार्थों का एक छोटा सेट।",
    sol1: "भारी शेक के बिना प्रोटीन",
    sol1p: "क्लियर व्हे ड्रिंक और प्लांट प्रोटीन ड्रिंक पानी या दूध में घुलने के लिए सोचे गए हैं, ताकि प्रोटीन दाल, पनीर, दही और अंडे के साथ रह सके।",
    sol2: "जब प्यास कम हो, तब पानी",
    sol2p: "इलेक्ट्रोलाइट की छोटी स्टिक 500 ml बोतल के लिए है। दिन भर पानी पीना आसान बनाने के लिए।",
    sol3: "सौंफ-नींबू फ़्लेवर में अदरक की लोज़ेंज",
    sol3p: "सूखी अदरक और अदरक के अर्क से बनी। यह खाद्य है, इलाज नहीं।",
    sol4: "भारतीय घरों के हिसाब से",
    sol4p: "रेंज दाल-रोटी, शाकाहारी घर, ऑफ़िस डब्बा और उन लोगों के लिए सोची जा रही है जो पश्चिमी शेक पूरा नहीं कर पाते।",
    whoH: "यह वेटलिस्ट किनके लिए है",
    whoIntro: "अगर इनमें से कोई बात आप पर लागू हो, जुड़िए। वैकल्पिक सवाल रेंज सोचने में मदद करेंगे। ये निदान नहीं हैं।",
    whoK: "कौन जुड़ सकता है",
    who1: "GLP-1 दवा ले रहे हैं",
    who1k: "छोटी भूख",
    who1p: "आप कम खा रहे हैं और छोटी भूख के हिसाब का रोज़ का खाना चाहते हैं।",
    who2: "शुरू करने की सोच रहे हैं",
    who2k: "तैयारी",
    who2p: "खाना बदलने से पहले भोजन वाली बात समझना चाहते हैं।",
    who3: "घर में किसी की मदद कर रहे हैं",
    who3k: "घर पर",
    who3p: "आप उस व्यक्ति के लिए पकाते, डब्बा बनाते या खरीदते हैं जिसकी भूख घट गई है।",
    who4: "डॉक्टर या डाइटिशियन हैं",
    who4k: "क्लिनिक में",
    who4p: "मरीज़ से खाने की बात करने से पहले देखना चाहते हैं कि हम क्या बना रहे हैं।",
    dayH: "सरल दिन, लंबी अलमारी नहीं",
    dayIntro:
      "घर के खाने के साथ रहने वाली एक छोटी रोज़ की सेट।",
    dayK: "छोटा दिन",
    day1: "खाना रखें। जो कम है, वह जोड़ें।",
    day1k: "खाने के साथ",
    day1p: "दाल, रोटी, पनीर, दही और अंडे रहेंगे। ड्रिंक छोटी थाली में प्रोटीन की कमी भरने के लिए हैं।",
    day2: "दिन भर पानी पिएँ।",
    day2k: "दिन भर",
    day2p: "हाइड्रेशन स्टिक रोज़ का पेय है। यह डिहाइड्रेशन का इलाज नहीं है। अगर किसी को उल्टी हो या तरल न टिके, डॉक्टर को कॉल करें।",
    day3: "जब बात खाने से बड़ी हो, डॉक्टर को कॉल करें।",
    day3k: "कब कॉल करें",
    day3p: "तेज़ उल्टी, गहरा पेशाब, चक्कर, या हफ़्तों तक रहने वाली तकलीफ़ में चिकित्सा चाहिए। Zunova खाद्य है, इलाज नहीं।",
    mh: "हम क्या बना रहे हैं",
    m1: "क्लियर प्रोटीन ड्रिंक",
    m1for: "जब पूरा खाना भारी लगे, तब प्रोटीन के लिए",
    m1p: "ऐसा व्हे प्रोटीन जो हल्का और साफ़ घुलता है, मिल्कशेक से ज़्यादा नींबू पानी जैसा। इसमें दूध का अंश है।",
    m2: "प्लांट प्रोटीन ड्रिंक",
    m2for: "शाकाहारी घरों और व्हे न लेने वालों के लिए",
    m2p: "सोया और मटर के प्रोटीन से बना, उनके लिए जो व्हे नहीं लेना चाहते। इसमें सोया है।",
    m3: "हाइड्रेशन ड्रिंक",
    m3for: "जब प्यास और पानी कम हो जाएँ",
    m3p: "इलेक्ट्रोलाइट की एक छोटी स्टिक, जिसे 500 ml पानी की बोतल में मिलाना है।",
    m4: "अदरक की लोज़ेंज",
    m4for: "चबाने वाली अदरक की लोज़ेंज",
    m4p: "सूखी अदरक और अदरक का अर्क, सौंफ-नींबू फ़्लेवर में।",
    cd: "कॉन्सेप्ट डिज़ाइन। पैक, आँकड़े और फ़्लेवर बदल सकते हैं।",
    mn: "चारों को शाकाहारी बनाने की योजना है। रेसिपी की जाँच अभी चल रही है, इसलिए लॉन्च से पहले कुछ बातें बदल सकती हैं।",
    vh: "आप हमसे क्या उम्मीद रख सकते हैं",
    vk: "हम कैसे काम करेंगे",
    v1: "पैक पर हर सामग्री",
    v1k: "पैक पर",
    v1p: "हर सामग्री का नाम और हर सक्रिय सामग्री की मात्रा, आसान शब्दों में।",
    v2: "अलग से चीनी नहीं",
    v2k: "मिठास",
    v2p: "अगर किसी सामग्री में अपनी प्राकृतिक शर्करा है, तो लेबल पर लिखा होगा।",
    v3: "पहले जाँच, फिर बिक्री",
    v3k: "बिक्री से पहले",
    v3p: "लैब रिपोर्ट हाथ में आने से पहले कुछ भी नहीं बिकेगा।",
    v4: "चमत्कार के वादे नहीं",
    v4k: "खाद्य, दवा नहीं",
    v4p: "ये खाद्य पदार्थ हैं, दवा नहीं। ये खाने, इलाज या डॉक्टर की सलाह की जगह नहीं लेते।",
    qh: "सवाल",
    q1: "लॉन्च कब होगा?",
    a1: "हमने अभी तारीख़ घोषित नहीं की है। सबसे पहले वेटलिस्ट के लोगों को बताएँगे।",
    q2: "क्या मुझे पैसे देने होंगे या कुछ ख़रीदना होगा?",
    a2: "नहीं। जुड़ना मुफ़्त है और ख़रीदने की कोई बाध्यता नहीं है।",
    q3: "क्या मैं इन्हें अपनी दवाओं के साथ ले सकता/सकती हूँ?",
    a3: "कोई भी सप्लीमेंट शुरू करने से पहले अपने डॉक्टर से पूछें, ख़ासकर अगर आप रोज़ दवा लेते हैं, हाई ब्लड प्रेशर, खून बहने की बीमारी, किडनी या दिल की तकलीफ़ है, या आप गर्भवती हैं।",
    q4: "लिस्ट से कैसे हटूँ?",
    a4: "info@zunovacare.com पर लिखें या हमारे किसी भी मैसेज के जवाब में STOP भेजें। हम आपकी जानकारी मिटा देंगे।",
    q5: "क्या यह सिर्फ़ GLP-1 दवा लेने वालों के लिए है?",
    a5: "नहीं। रेंज कम खाने वाले किसी के लिए है। वेटलिस्ट वैकल्पिक सवाल भी पूछती है, ताकि हम जान सकें कि GLP-1 दवा लेने वालों को सबसे मुश्किल क्या लगता है।",
    q6: "क्या ये प्रोडक्ट मतली रोकेंगे या मांसपेशी बचाएँगे?",
    a6: "नहीं। ये खाद्य पदार्थ हैं। ये मतली, उल्टी, कब्ज़ या मांसपेशी घटने का इलाज नहीं करते, और खाने, व्यायाम या डॉक्टर की सलाह की जगह नहीं लेते।",
    q7: "क्या ये खाने की जगह हैं?",
    a7: "नहीं। ये भारतीय घर के खाने के साथ रहने के लिए हैं, दाल, रोटी, पनीर, दही, अंडे या बाकी थाली की जगह नहीं।",
    q8: "खाना मुश्किल हो तो क्या दवा बंद कर दूँ?",
    a8: "इस पेज की वजह से कोई दवा बंद या बदलें नहीं। जिस डॉक्टर ने दवा लिखी है, उनसे बात करें। अगर उल्टी तेज़ हो या पानी न टिके, जल्दी देखभाल लें।",
    qWhat: "Zunova क्या है?",
    aWhat: "Zunova, Girama Lifescience Pvt. Ltd. का एक भारतीय न्यूट्रिशन ब्रांड है। यह कम खाना खाने वालों के लिए प्रोटीन ड्रिंक, इलेक्ट्रोलाइट स्टिक और अदरक की लोज़ेंज बना रहा है।",
    qBuy: "Zunova कहाँ से ख़रीदें?",
    aBuy: "अभी कहीं नहीं। Zunova अभी ऑनलाइन या दुकानों में नहीं बिक रहा है। तैयार होते ही लॉन्च लिस्ट के लोगों को सबसे पहले WhatsApp पर बताया जाएगा।",
    qVeg: "क्या Zunova शाकाहारी है?",
    aVeg: "हाँ, चारों प्रोडक्ट शाकाहारी बनाने की योजना है। क्लियर प्रोटीन ड्रिंक में दूध है, और प्लांट प्रोटीन ड्रिंक में सोया है।",
    altTub: "Zunova का डे टब और रोज़ का सैशे",
    altBottle: "Zunova की बोतल",
    altPouch: "Zunova का रिफ़िल पाउच",
    altRange: "एक साथ रखे Zunova के पैक",
    metaTitle: "Zunova | छोटे खाने के लिए हल्का प्रोटीन और हाइड्रेशन",
    metaDescription:
      "हल्के प्रोटीन ड्रिंक, इलेक्ट्रोलाइट स्टिक और अदरक की लोज़ेंज, उन भारतीय घरों के लिए बनाए जा रहे हैं जहाँ खाना कम हो गया है। मुफ़्त लॉन्च लिस्ट में जुड़ें।",
    ph: "आपकी जानकारी का इस्तेमाल",
    p1: "हम क्या रखते हैं",
    p1d: "आपका नाम, WhatsApp नंबर, शहर और ईमेल अगर आप दें, भाषा, सहमति की तारीख़, और वे वैकल्पिक जवाब जिन्हें आप साझा करने को सहमत हों। कृपया दवा का नाम, डोज़, वज़न या लैब रिपोर्ट न भेजें।",
    p2: "क्यों",
    p2d: "Zunova के लॉन्च के बारे में मैसेज करने के लिए, और केवल आपकी सहमति पर वैकल्पिक जवाबों से प्रोडक्ट योजना के लिए। हम आपकी जानकारी नहीं बेचते।",
    p3: "कहाँ",
    p3d: "एक निजी Google Sheet में, जिसे सिर्फ़ Zunova की टीम खोल सकती है। Google इसे भारत के बाहर भी रख सकता है।",
    p4: "कब तक",
    p4d: "जब तक आप हटाने को न कहें, या लॉन्च के छह महीने बाद तक, जो भी पहले हो।",
    p5: "आपका अधिकार",
    p5d: "info@zunovacare.com पर लिखकर आप अपनी जानकारी देख, सुधार या मिटवा सकते हैं, और सहमति वापस ले सकते हैं।",
    p6: "शिकायत",
    p6d: "पहले इसी पते पर हमें लिखें। आपको भारत के डेटा प्रोटेक्शन बोर्ड में शिकायत करने का भी अधिकार है।",
    install: "तेज़ पहुँच के लिए Zunova को होम स्क्रीन पर जोड़ें।",
    installBtn: "होम स्क्रीन पर जोड़ें",
    dismiss: "अभी नहीं",
    leg: "Zunova, Girama Lifescience Pvt. Ltd., भारत का ब्रांड है। इस पेज के रंग, चेन और पैक भाषा कॉन्सेप्ट डिज़ाइन हैं, तैयार प्रोडक्ट नहीं।",
    noteHealth:
      "यह पेज आम जानकारी है। यह चिकित्सा सलाह नहीं है। किसी दवा या खाने में बदलाव से पहले अपने डॉक्टर से बात करें।",
  },
  gu: {
    skip: "વેઇટલિસ્ટ પર જાઓ",
    navJoin: "લોન્ચ અપડેટ મેળવો",
    lang: "ભાષા",
    tag: "દરરોજ, કડીથી કડી.",
    h1: "ઓછું જમો, તોય પોષણ સારું મળે",
    sub: "હલકા પ્રોટીન ડ્રિંક, ઇલેક્ટ્રોલાઇટ સ્ટિક અને આદુની લોઝેન્જ, ભારતીય ઘરો માટે બનાવાઈ રહ્યાં છે.",
    soon: "હજી વેચાણ શરૂ થયું નથી. જોડાવું મફત છે.",
    fh: "લોન્ચ અપડેટ મેળવો",
    name: "તમારું નામ",
    phone: "WhatsApp નંબર",
    city: "શહેર",
    email: "ઈમેલ",
    opt: "(જરૂરી નથી)",
    researchH: "રેન્જ બનાવવામાં મદદ કરો",
    researchP:
      "જરૂરી નથી. આ જવાબો ભારતીય ભોજન પ્રમાણે પ્રોડક્ટ વિચારવામાં મદદ કરશે. દવાનું નામ, ડોઝ, વજન કે લેબ રિપોર્ટ ન મોકલો.",
    role: "હું",
    roleTaking: "GLP-1 દવા લઉં છું",
    rolePlanning: "શરૂ કરવાનું વિચારું છું",
    roleFamily: "ઘરમાં કોઈની મદદ કરું છું",
    roleClinician: "ડૉક્ટર અથવા ડાયેટિશિયન છું",
    roleOther: "રોજના પોષણ માટે આવ્યો/આવી છું",
    stage: "હમણાં ક્યાં છું",
    stageStart: "હમણાં શરૂ કર્યું છે",
    stageEarly: "1થી 3 મહિના",
    stageLater: "3 મહિનાથી વધુ",
    stageStopped: "બંધ કરી ચૂક્યો/ચૂકી છું",
    stageNa: "આવી કોઈ દવા લેતો/લેતી નથી",
    diet: "સામાન્ય રીતે શું જમો છો",
    dietVeg: "શાકાહારી",
    dietEgg: "ઈંડું લો છો",
    dietNonveg: "માંસાહારી",
    needs: "હમણાં સૌથી અઘરું શું છે",
    needProtein: "ઓછી ભૂખમાં પ્રોટીન",
    needMeals: "જમવામાં પૂરતું પ્રમાણ",
    needHydration: "પૂરતું પાણી",
    needNausea: "જમતી વખતે ઉબકા",
    needDigestion: "કબજિયાત કે પાતળું પેટ",
    needIndian: "ભારતીય ઘરનું ભોજન અને પ્રોટીન",
    needBreakfast: "નાસ્તો પૂરો કરવો",
    needSpice: "તીખું, ચીકણું કે ભારે ભોજન",
    needOffice: "ઑફિસ અને કેન્ટીનનું ભોજન",
    needStrength: "ઓછું જમતાં નબળાઈ લાગવી",
    researchConsent:
      "હું સંમત છું કે Zunova આ વૈકલ્પિક જવાબો પ્રોડક્ટ આયોજન માટે રાખી શકે. હું તે કઢાવવાનું કહી શકું છું.",
    consent:
      "મારી ઉંમર 18 વર્ષ કે તેથી વધુ છે અને Zunovaના લોન્ચ વિશે WhatsApp મેસેજ મેળવવા હું સંમત છું.",
    how: "તમારી માહિતીનો ઉપયોગ",
    go: "લોન્ચ અપડેટ મેળવો",
    sending: "સેવ થઈ રહ્યું છે…",
    eName: "કૃપા કરીને તમારું નામ લખો.",
    ePhone: "કૃપા કરીને નંબર તપાસો. ભારતીય મોબાઇલ નંબર 10 આંકડાનો હોય છે.",
    eEmail: "કૃપા કરીને ઈમેલ તપાસો.",
    eOk: "મેસેજ મોકલવાની મંજૂરી માટે અહીં ટિક કરો.",
    eResearch: "રિસર્ચવાળા બોક્સ પર ટિક કરો, અથવા વૈકલ્પિક પ્રશ્નો ખાલી રાખો.",
    eSend: "તમારી માહિતી સેવ થઈ નથી. ઇન્ટરનેટ તપાસીને ફરી પ્રયત્ન કરો.",
    okH: "તમે લિસ્ટમાં જોડાઈ ગયા છો",
    okP: "આભાર. પહેલાં પ્રોડક્ટ તૈયાર થતાં જ અમે તમને WhatsApp પર મેસેજ કરીશું. લિસ્ટમાંથી નીકળવા ગમે ત્યારે STOP મોકલો અથવા info@zunovacare.com પર લખો.",
    pvH: "આ ફક્ત પ્રીવ્યૂ છે",
    pvP: "ફોર્મ ચાલે છે, પણ હજી જોડાયેલું નથી, એટલે કંઈ સેવ થયું નથી.",
    pvN: "પ્રીવ્યૂ: આ ફોર્મ હજી જોડાયેલું નથી, એટલે કંઈ સેવ નહીં થાય.",
    proof1: "ભારતીય થાળી માટે",
    proof2: "શાકાહારી રેન્જની યોજના",
    proof3: "દરેક પેક પર પૂરી સામગ્રીની યાદી",
    proof4: "પહેલાં ડૉક્ટરને પૂછો",
    whyH: "ઓછું ભોજન, સહેલી રીતે",
    whyIntro:
      "જ્યારે તમે ઓછું જમો છો, થાળીમાં બધું સમાવવું અઘરું પડે છે.",
    why1: "પ્રોટીન સહેલાઈથી છૂટી જાય છે",
    why1p: "દાળ, રોટલી અને ભાત પેટ ભરી શકે છે, તે પહેલાં કે તમે વધુ પ્રોટીન લીધું હોય.",
    why1s: "દાળ, રોટલી અને ભાત પહેલાં પેટ ભરી શકે છે.",
    why1k: "થાળી",
    why2: "નાસ્તો છૂટી જાય છે",
    why2p: "પૌંઆ, પરાઠા અને ચા અડધાં છોડવાં સહેલાં છે.",
    why2s: "પૌંઆ, પરાઠા અને ચા અડધાં છોડવાં સહેલાં છે.",
    why2k: "સવાર",
    why3: "ભોજન બેચેન લાગી શકે છે",
    why3p: "ભોજન પેટમાં વધુ વાર રહી શકે. ગરમ, તેલવાળું, તળેલું કે ખૂબ તીખું ભોજન, મલાઈવાળી ગ્રેવી અને આખી થાળી ભારે લાગે છે. ઘણા લોકો ટોસ્ટ અને ચા પર આવી જાય છે, અને પ્રોટીન વધુ ઘટે છે. ભારતીય ભોજન સમસ્યા નથી. હળવું ઘરનું ભોજન ઘણી વાર સહેલું પડે છે.",
    why3s: "ગરમ, તેલવાળું, તળેલું કે ખૂબ તીખું ભોજન ભારે લાગે છે.",
    why3k: "ભોજન",
    why4: "પાણી ભુલાઈ જાય છે",
    why4p: "જ્યારે તમે ઓછું જમો છો, પાણી પણ ઓછું પીવું સહેલું પડે છે.",
    why4s: "જ્યારે તમે ઓછું જમો છો, પાણી પણ ઓછું પીવું સહેલું પડે છે.",
    why4k: "પાણી",
    why5: "પેટ અટકી જાય કે બગડી જાય",
    why5p: "કબજિયાત, બળતરા, ઉલટી અને પાતળું પેટ સામાન્ય ફરિયાદો છે, ખાસ કરીને જ્યારે દવા શરૂ થાય કે ડોઝ વધે. વધુ જથ્થો અને ચીકાશ આને વધુ અઘરું બનાવે છે.",
    why5s: "કબજિયાત, બળતરા અને પાતળું પેટ સામાન્ય છે.",
    why5k: "પેટ",
    why6: "મરચું, ઘી અને ભારે થાળી વધુ વાર રહે છે",
    why6p: "ભારતીય ભોજન સમસ્યા નથી. ધીમા પેટને તળેલું ભોજન, મલાઈવાળી ગ્રેવી અને આખી થાળી ભારે લાગે છે. હળવું ઘરનું ભોજન ઘણી વાર સહેલું પડે છે.",
    why7: "ઑફિસના દિવસો વધુ અઘરા પડે છે",
    why7p: "કેન્ટીનનું ભોજન અને મોડું જમવાનું આયોજન માટે ઓછી જગ્યા છોડે છે.",
    why7s: "કેન્ટીનનું ભોજન અને મોડું જમવાનું આયોજન માટે ઓછી જગ્યા છોડે છે.",
    why7k: "ઑફિસ",
    why8: "ત્રાજવું હલે, તાકાત ઓછી લાગે",
    why8p: "ભોજન ઓછું થાય ત્યારે સીડી, થેલા અને થાક દેખાય છે. રોજનું પ્રોટીન, પાણી અને સાચું ભોજન ત્યારે પણ મહત્ત્વનાં છે. આ દવાનો દાવો નથી.",
    why8s: "ભોજન ઓછું થાય ત્યારે સીડી, થેલા અને થાક દેખાય છે.",
    why8k: "તાકાત",
    solH: "અમે શું બનાવી રહ્યા છીએ",
    solIntro:
      "ઓછું ભોજન કરનારા માટે રોજના ખોરાકનો એક નાનો સેટ.",
    sol1: "ભારે શેક વગર પ્રોટીન",
    sol1p: "ક્લિયર વ્હે ડ્રિંક અને પ્લાન્ટ પ્રોટીન ડ્રિંક પાણી કે દૂધમાં ભળે તે માટે વિચારાયાં છે, જેથી પ્રોટીન દાળ, પનીર, દહીં અને ઈંડાં સાથે રહી શકે.",
    sol2: "તરસ ઓછી હોય ત્યારે પાણી",
    sol2p: "ઇલેક્ટ્રોલાઇટની નાની સ્ટિક 500 ml બોટલ માટે છે. આખો દિવસ પાણી પીવું સહેલું બનાવવા માટે.",
    sol3: "વરિયાળી-લીંબુ ફ્લેવરમાં આદુની લોઝેન્જ",
    sol3p: "સૂકા આદુ અને આદુના અર્કથી બનેલી. આ ખોરાક છે, સારવાર નથી.",
    sol4: "ભારતીય ઘરો પ્રમાણે",
    sol4p: "રેન્જ દાળ-રોટલી, શાકાહારી ઘર, ઑફિસ ડબ્બો અને જેઓ પશ્ચિમી શેક પૂરો ન કરી શકે તેમના માટે વિચારાઈ રહી છે.",
    whoH: "આ વેઇટલિસ્ટ કોના માટે છે",
    whoIntro: "જો આમાંથી કોઈ વાત તમારા પર લાગુ પડે, જોડાઓ. વૈકલ્પિક પ્રશ્નો રેન્જ વિચારવામાં મદદ કરશે. આ નિદાન નથી.",
    whoK: "કોણ જોડાઈ શકે",
    who1: "GLP-1 દવા લો છો",
    who1k: "નાની ભૂખ",
    who1p: "તમે ઓછું જમો છો અને નાની ભૂખ પ્રમાણેનું રોજનું ભોજન ઇચ્છો છો.",
    who2: "શરૂ કરવાનું વિચારો છો",
    who2k: "તૈયારી",
    who2p: "ભોજન બદલાય તે પહેલાં ખોરાકની વાત સમજવા માંગો છો.",
    who3: "ઘરમાં કોઈની મદદ કરો છો",
    who3k: "ઘરે",
    who3p: "તમે એ વ્યક્તિ માટે રાંધો, ડબ્બો બનાવો કે ખરીદી કરો જેની ભૂખ ઘટી છે.",
    who4: "ડૉક્ટર અથવા ડાયેટિશિયન છો",
    who4k: "ક્લિનિકમાં",
    who4p: "દર્દી સાથે ભોજનની વાત કરતાં પહેલાં જોવા માંગો છો કે અમે શું બનાવી રહ્યા છીએ.",
    dayH: "સરળ દિવસ, લાંબી અભરાઈ નહીં",
    dayIntro:
      "ઘરના ભોજન સાથે રહેનારી નાની રોજની સેટ.",
    dayK: "ટૂંકો દિવસ",
    day1: "ભોજન રાખો. જે ઓછું છે તે ઉમેરો.",
    day1k: "ભોજન સાથે",
    day1p: "દાળ, રોટલી, પનીર, દહીં અને ઈંડાં રહેશે. ડ્રિંક નાની થાળીમાં પ્રોટીનની ખોટ પૂરવા માટે છે.",
    day2: "આખો દિવસ પાણી પીઓ.",
    day2k: "આખો દિવસ",
    day2p: "હાઇડ્રેશન સ્ટિક રોજનું પીણું છે. તે ડિહાઇડ્રેશનની સારવાર નથી. જો કોઈને ઉલટી થાય કે પ્રવાહી ન ટકે, ડૉક્ટરને કૉલ કરો.",
    day3: "વાત ભોજનથી મોટી હોય ત્યારે ડૉક્ટરને કૉલ કરો.",
    day3k: "ક્યારે કૉલ કરવો",
    day3p: "તીવ્ર ઉલટી, ઘેરો પેશાબ, ચક્કર, કે અઠવાડિયાં સુધી રહેતી તકલીફમાં તબીબી સારવાર જોઈએ. Zunova ખોરાક છે, સારવાર નથી.",
    mh: "અમે શું બનાવી રહ્યા છીએ",
    m1: "ક્લિયર પ્રોટીન ડ્રિંક",
    m1for: "જ્યારે પૂરું ભોજન ભારે લાગે ત્યારે પ્રોટીન માટે",
    m1p: "એવું વ્હે પ્રોટીન જે હલકું અને ચોખ્ખું ઓગળે, મિલ્કશેક કરતાં લીંબુ પાણી જેવું વધારે. તેમાં દૂધનો અંશ છે.",
    m2: "પ્લાન્ટ પ્રોટીન ડ્રિંક",
    m2for: "શાકાહારી ઘરો અને વ્હે ન લેનારા માટે",
    m2p: "સોયા અને વટાણાના પ્રોટીનમાંથી બનેલું, જેમને વ્હે ન લેવું હોય તેમના માટે. તેમાં સોયા છે.",
    m3: "હાઇડ્રેશન ડ્રિંક",
    m3for: "જ્યારે તરસ અને પાણી ઘટે",
    m3p: "ઇલેક્ટ્રોલાઇટની નાની સ્ટિક, જે 500 ml પાણીની બોટલમાં ભેળવવાની છે.",
    m4: "આદુની લોઝેન્જ",
    m4for: "ચાવવાની આદુની લોઝેન્જ",
    m4p: "સૂકું આદુ અને આદુનો અર્ક, વરિયાળી-લીંબુ ફ્લેવરમાં.",
    cd: "કોન્સેપ્ટ ડિઝાઇન. પેક, આંકડા અને ફ્લેવર બદલાઈ શકે છે.",
    mn: "ચારેય શાકાહારી બનાવવાની યોજના છે. રેસિપીની તપાસ હજી ચાલુ છે, એટલે લોન્ચ પહેલાં કેટલીક વિગતો બદલાઈ શકે છે.",
    vh: "તમે અમારી પાસેથી શું અપેક્ષા રાખી શકો",
    vk: "અમે કેવી રીતે કામ કરીશું",
    v1: "પેક પર દરેક ઘટક",
    v1k: "પેક પર",
    v1p: "દરેક ઘટકનું નામ અને દરેક સક્રિય ઘટકની માત્રા, સહેલા શબ્દોમાં.",
    v2: "ઉપરથી ખાંડ નહીં",
    v2k: "મીઠાશ",
    v2p: "જો કોઈ ઘટકમાં પોતાની કુદરતી શર્કરા હશે, તો લેબલ પર લખેલું હશે.",
    v3: "પહેલાં તપાસ, પછી વેચાણ",
    v3k: "વેચાણ પહેલાં",
    v3p: "લેબ રિપોર્ટ હાથમાં આવે તે પહેલાં કંઈ વેચાશે નહીં.",
    v4: "ચમત્કારનાં વચન નહીં",
    v4k: "ખોરાક, દવા નહીં",
    v4p: "આ ખોરાક છે, દવા નથી. તે ભોજન, સારવાર કે ડૉક્ટરની સલાહની જગ્યા લેતાં નથી.",
    qh: "સવાલ",
    q1: "લોન્ચ ક્યારે થશે?",
    a1: "અમે હજી તારીખ જાહેર કરી નથી. સૌથી પહેલાં વેઇટલિસ્ટના લોકોને જણાવીશું.",
    q2: "મારે પૈસા આપવા પડશે કે કંઈ ખરીદવું પડશે?",
    a2: "ના. જોડાવું મફત છે અને ખરીદવાનું કોઈ બંધન નથી.",
    q3: "શું હું આ મારી દવાઓ સાથે લઈ શકું?",
    a3: "કોઈ પણ સપ્લિમેન્ટ શરૂ કરતાં પહેલાં તમારા ડૉક્ટરને પૂછો, ખાસ કરીને જો તમે નિયમિત દવા લેતા હો, હાઈ બ્લડ પ્રેશર, લોહી વહેવાની બીમારી, કિડની કે હૃદયની તકલીફ હોય, અથવા તમે ગર્ભવતી હો.",
    q4: "લિસ્ટમાંથી કેવી રીતે નીકળું?",
    a4: "info@zunovacare.com પર લખો અથવા અમારા કોઈ પણ મેસેજના જવાબમાં STOP મોકલો. અમે તમારી માહિતી કાઢી નાખીશું.",
    q5: "શું આ ફક્ત GLP-1 દવા લેનારા માટે છે?",
    a5: "ના. રેન્જ ઓછું જમનાર કોઈ માટે છે. વેઇટલિસ્ટ વૈકલ્પિક પ્રશ્નો પણ પૂછે છે, જેથી અમે જાણી શકીએ કે GLP-1 દવા લેનારાને સૌથી અઘરું શું લાગે છે.",
    q6: "શું આ પ્રોડક્ટ ઉબકા રોકશે કે સ્નાયુ બચાવશે?",
    a6: "ના. આ ખોરાક છે. તે ઉબકા, ઉલટી, કબજિયાત કે સ્નાયુ ઘટવાની સારવાર નથી, અને ભોજન, કસરત કે ડૉક્ટરની સલાહની જગ્યા લેતાં નથી.",
    q7: "શું આ ભોજનની જગ્યા છે?",
    a7: "ના. આ ભારતીય ઘરના ભોજન સાથે રહેવા માટે છે, દાળ, રોટલી, પનીર, દહીં, ઈંડાં કે બાકીની થાળીની જગ્યાએ નહીં.",
    q8: "જમવું અઘરું હોય તો શું દવા બંધ કરું?",
    a8: "આ પેજને લીધે કોઈ દવા બંધ કે બદલશો નહીં. જે ડૉક્ટરે દવા લખી હોય તેમની સાથે વાત કરો. જો ઉલટી તીવ્ર હોય કે પાણી ન ટકે, જલદી સારવાર લો.",
    qWhat: "Zunova શું છે?",
    aWhat: "Zunova, Girama Lifescience Pvt. Ltd.ની એક ભારતીય ન્યુટ્રિશન બ્રાન્ડ છે. તે ઓછું જમનારા લોકો માટે પ્રોટીન ડ્રિંક, ઇલેક્ટ્રોલાઇટ સ્ટિક અને આદુની લોઝેન્જ બનાવી રહી છે.",
    qBuy: "Zunova ક્યાંથી ખરીદી શકાય?",
    aBuy: "હજી ક્યાંય નહીં. Zunova હજી ઓનલાઇન કે દુકાનોમાં વેચાતું નથી. તૈયાર થતાં જ લોન્ચ લિસ્ટના લોકોને સૌથી પહેલાં WhatsApp પર જણાવાશે.",
    qVeg: "શું Zunova શાકાહારી છે?",
    aVeg: "હા, ચારેય પ્રોડક્ટ શાકાહારી બનાવવાની યોજના છે. ક્લિયર પ્રોટીન ડ્રિંકમાં દૂધ છે, અને પ્લાન્ટ પ્રોટીન ડ્રિંકમાં સોયા છે.",
    altTub: "Zunovaનો ડે ટબ અને રોજનું સેશે",
    altBottle: "Zunovaની બોટલ",
    altPouch: "Zunovaનું રિફિલ પાઉચ",
    altRange: "એકસાથે ગોઠવેલા Zunovaના પેક",
    metaTitle: "Zunova | ઓછા ભોજન માટે હલકું પ્રોટીન અને હાઇડ્રેશન",
    metaDescription:
      "હલકા પ્રોટીન ડ્રિંક, ઇલેક્ટ્રોલાઇટ સ્ટિક અને આદુની લોઝેન્જ, એવાં ભારતીય ઘરો માટે બનાવાઈ રહ્યાં છે જ્યાં ભોજન ઓછું થયું છે. મફત લોન્ચ લિસ્ટમાં જોડાઓ.",
    ph: "તમારી માહિતીનો ઉપયોગ",
    p1: "અમે શું રાખીએ છીએ",
    p1d: "તમારું નામ, WhatsApp નંબર, શહેર અને ઈમેલ જો તમે આપો, ભાષા, સંમતિની તારીખ, અને જે વૈકલ્પિક જવાબો તમે શેર કરવા સંમત થાઓ. કૃપા કરીને દવાનું નામ, ડોઝ, વજન કે લેબ રિપોર્ટ ન મોકલો.",
    p2: "શા માટે",
    p2d: "Zunovaના લોન્ચ વિશે મેસેજ કરવા માટે, અને ફક્ત તમારી સંમતિથી વૈકલ્પિક જવાબો પરથી પ્રોડક્ટ આયોજન માટે. અમે તમારી માહિતી વેચતા નથી.",
    p3: "ક્યાં",
    p3d: "એક ખાનગી Google Sheetમાં, જે ફક્ત Zunovaની ટીમ ખોલી શકે છે. Google તેને ભારતની બહાર પણ રાખી શકે છે.",
    p4: "ક્યાં સુધી",
    p4d: "તમે કાઢી નાખવાનું કહો ત્યાં સુધી, અથવા લોન્ચના છ મહિના પછી સુધી, જે પહેલાં આવે તે.",
    p5: "તમારો અધિકાર",
    p5d: "info@zunovacare.com પર લખીને તમે તમારી માહિતી જોઈ, સુધારી કે કઢાવી શકો છો, અને સંમતિ પાછી લઈ શકો છો.",
    p6: "ફરિયાદ",
    p6d: "પહેલાં આ જ સરનામે અમને લખો. તમને ભારતના ડેટા પ્રોટેક્શન બોર્ડમાં ફરિયાદ કરવાનો પણ અધિકાર છે.",
    install: "ઝડપી પહોંચ માટે Zunovaને હોમ સ્ક્રીન પર ઉમેરો.",
    installBtn: "હોમ સ્ક્રીન પર ઉમેરો",
    dismiss: "હમણાં નહીં",
    leg: "Zunova, Girama Lifescience Pvt. Ltd., ભારતની બ્રાન્ડ છે. આ પેજના રંગ, ચેઇન અને પેક ભાષા કોન્સેપ્ટ ડિઝાઇન છે, તૈયાર પ્રોડક્ટ નથી.",
    noteHealth:
      "આ પેજ સામાન્ય માહિતી છે. આ તબીબી સલાહ નથી. કોઈ દવા કે ભોજનમાં ફેરફાર પહેલાં તમારા ડૉક્ટર સાથે વાત કરો.",
  },
  mr,
  pa,
  ml,
  ta,
  te,
};
