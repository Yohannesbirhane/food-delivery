const fs = require('fs');

const amharicDict = {
  // Navigation
  home: 'ዋና ገጽ',
  about: 'ስለ እኛ',
  stores: 'መደብሮች',
  menu: 'ማውጫ',
  contact: 'አድራሻ',
  signIn: 'ግባ',

  // Landing Page
  fastestDelivery: 'በከተማው ውስጥ ፈጣን አቅርቦት',
  heroTitle1: 'የሚወዱት ምግብ',
  heroTitle2: 'አቅርቦት አጋር',
  heroSubtitle: 'በቀጥታ ወደ በርዎ ከምግብ ቤታችን ምርጥ ምግቦችን ያግኙ። ትኩስ ሆኖ በሰዓቱ።',
  orderNow: 'አሁን ይዘዙ',
  kOrders: '10ሺህ+ ትዕዛዞች',
  kStores: '50+ መደብሮች',
  popularMenu: 'ተወዳጅ ምግቦቻችን',
  popularMenuSub: 'በደንበኞቻችን በጣም የተወደዱ ምግቦችን ያስሱ',
  bestService: 'ፍላጎትዎን ለማሟላት ምርጥ አገልግሎት',
  bestServiceSub: 'ምግብዎን ትኩስና በሰዓቱ ማድረሳችንን እናረጋግጣለን። ከፍተኛ ጥራት ያለው አገልግሎት በማቅረብ እንኮራለን።',
  fastDeliveryTitle: 'ፈጣን አቅርቦት',
  fastDeliveryDesc: 'በሰዓቱ እና ፈጣን የሆነ የምግብ አቅርቦት',
  bestQualityTitle: 'ምርጥ ጥራት',
  bestQualityDesc: 'ፈጣን ብቻ ሳይሆን ከፍተኛ ጥራት ያለው',
  promoTitle: 'በሚጠብቁት ፍጥነት እናደርሳለን',
  promoSub: 'ወደ እርስዎ አካባቢ ማድረሳችንን ያረጋግጡና የሚወዱት ምግብ አሁን ያግኙ!',
  enterAddress: 'የመላኪያ አድራሻዎን ያስገቡ',
  submit: 'አስገባ',

  // Auth Pages
  welcomeBack: 'እንኳን በደህና መጡ!',
  signInDetails: 'እባክዎ ለመግባት መረጃዎን ያስገቡ።',
  usernameEmail: 'የተጠቃሚ ስም ወይም ኢሜል',
  emailPlaceholder: 'ኢሜልዎን ያስገቡ',
  password: 'የይለፍ ቃል',
  rememberMe: 'አስታውሰኝ',
  forgotPassword: 'የይለፍ ቃል ረሱ?',
  loginBtn: 'ግባ',
  orLoginWith: 'ወይም በዚህ ይግቡ',
  noAccount: 'መለያ የለዎትም?',
  signUpLink: 'ተመዝገብ',
  createAccount: 'መለያ ፍጠር',
  joinUsSub: 'የሚወዱት ምግብ በፍጥነት እንዲደርስዎ ይቀላቀሉን።',
  fullName: 'ሙሉ ስም',
  namePlaceholder: 'አበበ በላቸው',
  emailAddress: 'የኢሜል አድራሻ',
  confirmPassword: 'የይለፍ ቃል አረጋግጥ',
  signUpBtn: 'ተመዝገብ',
  orRegisterWith: 'ወይም በሌላ ይመዝገቡ',
  alreadyAccount: 'መለያ አልዎት?',

  // Contact
  contactHeroTitle: "ያግኙን",
  contactHeroSub: "ከእርስዎ መስማት እንፈልጋለን። የእኛ ቡድን ሁልጊዜ ለማውራት ዝግጁ ነው።",
  reachOut: "ወደ እኛ ይድረሱ",
  reachOutSub: "ስለ ትዕዛዝዎ ጥያቄ አልዎት፣ ከእኛ ጋር አብረው መስራት ይፈልጋሉ፣ ወይስ ዝም ብለው ሰላም ማለት ይፈልጋሉ? እኛ ለመርዳት ዝግጁ ነን!",
  ourHq: "ዋናው ቢሮ",
  phoneNumber: "ስልክ ቁጥር",
  emailAddressLabel: "የኢሜል አድራሻ",
  workingHours: "የስራ ሰዓታት",
  monFri: "ሰኞ - አርብ: 2:00 ጠዋት - 4:00 ማታ",
  satSun: "ቅዳሜ - እሁድ: 4:00 ጠዋት - 5:00 ማታ",
  sendMessage: "መልዕክት ይላኩልን",
  subject: "ርዕስ",
  yourMessage: "መልዕክትዎ",
  sendBtn: "መልዕክት ላክ",

  // Food Menu
  fastFood: "ፈጣን ምግብ",
  healthy: "ጤናማ",
  pizza: "ፒዛ",
  asian: "እስያ",
  mexican: "ሜክሲኮ",
  italian: "ጣሊያን",
  drink: "መጠጥ",

  // Stores
  storesHeroTitle: "የተለየ ጣዕም ያጣጥሙ",
  storesHeroSub: "ከተመረጡ የአካባቢ ምግብ ቤቶች እና ታዋቂ ስፍራዎች ይምረጡ። ዛሬ ምን ያምርዎታል?",
  searchStoresPlaceholder: "ምርጥ ፒዛ፣ ሱሺ፣ እና በርገርን ይፈልጉ...",
  categories: "ምድቦች:",
  noStoresFound: "ከእርስዎ ፍለጋ ጋር የሚስማማ ምግብ ቤት አልተገኘም።",
  tryAdjustingFilter: "እባክዎ ፍለጋዎን ወይም ምድብ ማጣሪያዎን ያስተካክሉ።",

  // About 
  aboutHeroTitle: 'ታሪካችን',
  aboutHeroSub: 'በእያንዳንዱ ምግብ ደስታን ማቅረብ።',
  whoWeAre: 'እኛ ማን ነን?',
  whoWeAreDesc1: 'በ2024 ከጣዕም ጋር በተያያዘ ጥልቅ ስሜት የተጀመረው MyBar Eats፣ ታላላቅ የሀገር ውስጥ ምግብ ቤቶችን ከእርስዎ ጋር ለማገናኘት የተፈጠረ ነው። ምንም ረጅም ጥበቃ የለም፣ የቦታ ገደብ የለም፣ ንጹህ የሆነ ጣዕም በሰዓቱ።',
  whoWeAreDesc2: 'ጠንንካራ ከሆኑ የአካባቢ ምግብ ቤቶች ጋር በመተባበር ደስታን፣ ትኩስ ምግቦችን እና ልዩ እርካታ ወደ በርዎ እናደርሳለን።',
  ourMission: 'ተልዕኳችን',
  missionDesc: 'የምግብ አቅርቦትን ፈጣን አገልግሎት በማቅረብ፣ የምግብ ጥራትን በመጠበቅ፣ እና የአካባቢ ንግዶችን በዲጂታል ዘመን እንዲያድጉ የሚያስችል መድረክ በማቅረብ መቀየር።',
  whyChooseUs: 'ለምን እኛን ይመርጣሉ?',
  fastDeliveryFact: 'በጣም ፈጣን አቅርቦት',
  fastDeliveryFactSub: 'አማካይ የአቅርቦት ጊዜ ከ 30 ደቂቃ በታች ነው። ምግብዎ ልክ እንደሚወዱት ትኩስ ሆኖ ይደርሳል።'
};

const filePath = 'src/context/LanguageContext.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// Replace the buggy am section
content = content.replace(/am:\s*\{[\s\S]*?\}/, 'am: ' + JSON.stringify(amharicDict, null, 4));

fs.writeFileSync(filePath, content, 'utf8');
console.log('Amharic translations fixed successfully.');
