import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About Us',
    stores: 'Stores',
    menu: 'Menu',
    contact: 'Contact Us',
    signIn: 'Sign In',

    // Landing Page
    fastestDelivery: 'Fastest Delivery in Town',
    heroTitle1: 'Your Favourite Food',
    heroTitle2: 'Delivery Partner',
    heroSubtitle: 'Experience the best meals and drinks from our restaurant directly at your doorstep. Fresh, hot, and strictly on time.',
    orderNow: 'Order Now',
    kOrders: '10k+ Orders',
    kStores: '50+ Stores',
    popularMenu: 'Our Popular Menu',
    popularMenuSub: 'Explore the most loved dishes selected by our customers',
    bestService: 'Best Service to fulfill your expectations',
    bestServiceSub: 'We make sure that your food arrives hot, fresh, and on time. We take pride in delivering the highest quality experience directly to your table.',
    fastDeliveryTitle: 'Fastest Delivery',
    fastDeliveryDesc: 'Delivery that is always on time even faster',
    bestQualityTitle: 'Best Quality',
    bestQualityDesc: 'Not only fast but the quality is highly maintained',
    promoTitle: 'We Deliver as fast as you expect',
    promoSub: 'Check if we deliver to your area and get your favourite food now!',
    enterAddress: 'Enter your delivery address',
    submit: 'Submit',

    // Auth Pages
    welcomeBack: 'Welcome Back!',
    signInDetails: 'Please enter your details to sign in.',
    usernameEmail: 'Username or Email',
    emailPlaceholder: 'Enter your email',
    password: 'Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot Password?',
    loginBtn: 'Log In',
    orLoginWith: 'or login with',
    noAccount: 'Don\'t have an account?',
    signUpLink: 'Sign up',
    createAccount: 'Create an Account',
    joinUsSub: 'Join us to get your favorite food delivered fast.',
    fullName: 'Full Name',
    namePlaceholder: 'John Doe',
    emailAddress: 'Email Address',
    confirmPassword: 'Confirm Password',
    signUpBtn: 'Sign Up',
    orRegisterWith: 'or register with',
    alreadyAccount: 'Already have an account?',

    // Contact
    contactHeroTitle: "Get In Touch",
    contactHeroSub: "We'd love to hear from you. Our friendly team is always here to chat.",
    reachOut: "Reach Out to Us",
    reachOutSub: "Have a question about your order, want to partner with us, or just want to say hi? We are ready to help!",
    ourHq: "Our Headquarters",
    phoneNumber: "Phone Number",
    emailAddressLabel: "Email Address",
    workingHours: "Working Hours",
    monFri: "Mon - Fri: 8:00 AM - 10:00 PM",
    satSun: "Sat - Sun: 10:00 AM - 11:00 PM",
    sendMessage: "Send us a Message",
    subject: "Subject",
    howCanWeHelp: "How can we help?",
    messageLabel: "Message",
    typeMessage: "Type your message here...",
    sendMsgBtn: "Send Message",

    // About Us
    aboutHeroTitle: 'Our Story',
    aboutHeroSub: 'Delivering happiness, one meal at a time.',
    whoWeAre: 'Who We Are',
    whoWeAreDesc1: 'Born in 2024 from a fierce passion for flavor, MyBar Eats isn\'t just about delivery�it\'s about breaking down the barriers between you and your city\'s ultimate culinary experiences. No endless waits, no geographical limits, just pure, uninterrupted joy on a plate.',
    whoWeAreDesc2: 'What started as an ambitious spark has exploded into a dynamic network of top-tier local kitchens. From midnight comfort cravings to exquisite gourmet dinners, we orchestrate the perfect meal journey straight to your door�flawless, fast, and steaming hot.',
    ourMission: 'Our Mission',
    missionDesc: 'To revolutionize the way you experience food. We deliver lightning-fast service, guarantee uncompromising culinary quality, and provide a thriving digital platform that empowers our local restaurant heroes to shine.',
    whyChooseUs: 'Why Choose Us?',
    fastDeliveryFact: 'Lightning Fast Delivery',
    fastDeliveryFactSub: 'Average delivery time under 30 minutes. Your food arrives hot, just the way you like it.',
    qualityFact: 'Quality Guaranteed',
    qualityFactSub: 'We partner only with top-rated restaurants that meet our strict quality and hygiene standards.',
    supportFact: '24/7 Support',
    supportFactSub: 'Our dedicated customer service team is always awake, ready to assist you anytime.',

    // Menu
    menuHeroTitle: "Our Menu",
    menuHeroSub: "Discover a wide variety of delicious meals categorized just for you.",
    all: "All",
    burger: "Burger",
    pizza: "Pizza",
    mexican: "Mexican",
    asian: "Asian",
    dessert: "Dessert",
    drink: "Drink",

    // Stores
    storesHeroTitle: "Taste the Extraordinary",
    storesHeroSub: "Dive into a handpicked collection of elite local kitchens and beloved neighborhood spots. What are you craving today?",
    searchStoresPlaceholder: "Discover legendary pizza, fresh sushi, juicy burgers...",
    categories: "Categories:",
    noStoresFound: "No stores found matching your criteria.",
    tryAdjustingFilter: "Try adjusting your search or category filter.",

    // Footer
    footerAboutText: "Your favorite food, delivered fast to your door. Experience the best meals from local restaurants.",
    quickLinks: "Quick Links",
    contactInfo: "Contact Info",
    copyright: "� 2024 MyBar Eats. All rights reserved."
  },
  am: {
    "home": "ዋና ገጽ",
    "about": "ስለ እኛ",
    "stores": "መደብሮች",
    "menu": "ማውጫ",
    "contact": "አድራሻ",
    "signIn": "ግባ",
    "fastestDelivery": "በከተማው ውስጥ ፈጣን አቅርቦት",
    "heroTitle1": "የሚወዱት ምግብ",
    "heroTitle2": "አቅርቦት አጋር",
    "heroSubtitle": "በቀጥታ ወደ በርዎ ከምግብ ቤታችን ምርጥ ምግቦችን ያግኙ። ትኩስ ሆኖ በሰዓቱ።",
    "orderNow": "አሁን ይዘዙ",
    "kOrders": "10ሺህ+ ትዕዛዞች",
    "kStores": "50+ መደብሮች",
    "popularMenu": "ተወዳጅ ምግቦቻችን",
    "popularMenuSub": "በደንበኞቻችን በጣም የተወደዱ ምግቦችን ያስሱ",
    "bestService": "ፍላጎትዎን ለማሟላት ምርጥ አገልግሎት",
    "bestServiceSub": "ምግብዎን ትኩስና በሰዓቱ ማድረሳችንን እናረጋግጣለን። ከፍተኛ ጥራት ያለው አገልግሎት በማቅረብ እንኮራለን።",
    "fastDeliveryTitle": "ፈጣን አቅርቦት",
    "fastDeliveryDesc": "በሰዓቱ እና ፈጣን የሆነ የምግብ አቅርቦት",
    "bestQualityTitle": "ምርጥ ጥራት",
    "bestQualityDesc": "ፈጣን ብቻ ሳይሆን ከፍተኛ ጥራት ያለው",
    "promoTitle": "በሚጠብቁት ፍጥነት እናደርሳለን",
    "promoSub": "ወደ እርስዎ አካባቢ ማድረሳችንን ያረጋግጡና የሚወዱት ምግብ አሁን ያግኙ!",
    "enterAddress": "የመላኪያ አድራሻዎን ያስገቡ",
    "submit": "አስገባ",
    "welcomeBack": "እንኳን በደህና መጡ!",
    "signInDetails": "እባክዎ ለመግባት መረጃዎን ያስገቡ።",
    "usernameEmail": "የተጠቃሚ ስም ወይም ኢሜል",
    "emailPlaceholder": "ኢሜልዎን ያስገቡ",
    "password": "የይለፍ ቃል",
    "rememberMe": "አስታውሰኝ",
    "forgotPassword": "የይለፍ ቃል ረሱ?",
    "loginBtn": "ግባ",
    "orLoginWith": "ወይም በዚህ ይግቡ",
    "noAccount": "መለያ የለዎትም?",
    "signUpLink": "ተመዝገብ",
    "createAccount": "መለያ ፍጠር",
    "joinUsSub": "የሚወዱት ምግብ በፍጥነት እንዲደርስዎ ይቀላቀሉን።",
    "fullName": "ሙሉ ስም",
    "namePlaceholder": "አበበ በላቸው",
    "emailAddress": "የኢሜል አድራሻ",
    "confirmPassword": "የይለፍ ቃል አረጋግጥ",
    "signUpBtn": "ተመዝገብ",
    "orRegisterWith": "ወይም በሌላ ይመዝገቡ",
    "alreadyAccount": "መለያ አልዎት?",
    "contactHeroTitle": "ያግኙን",
    "contactHeroSub": "ከእርስዎ መስማት እንፈልጋለን። የእኛ ቡድን ሁልጊዜ ለማውራት ዝግጁ ነው።",
    "reachOut": "ወደ እኛ ይድረሱ",
    "reachOutSub": "ስለ ትዕዛዝዎ ጥያቄ አልዎት፣ ከእኛ ጋር አብረው መስራት ይፈልጋሉ፣ ወይስ ዝም ብለው ሰላም ማለት ይፈልጋሉ? እኛ ለመርዳት ዝግጁ ነን!",
    "ourHq": "ዋናው ቢሮ",
    "phoneNumber": "ስልክ ቁጥር",
    "emailAddressLabel": "የኢሜል አድራሻ",
    "workingHours": "የስራ ሰዓታት",
    "monFri": "ሰኞ - አርብ: 2:00 ጠዋት - 4:00 ማታ",
    "satSun": "ቅዳሜ - እሁድ: 4:00 ጠዋት - 5:00 ማታ",
    "sendMessage": "መልዕክት ይላኩልን",
    "subject": "ርዕስ",
    "yourMessage": "መልዕክትዎ",
    "sendBtn": "መልዕክት ላክ",
    "fastFood": "ፈጣን ምግብ",
    "healthy": "ጤናማ",
    "pizza": "ፒዛ",
    "asian": "እስያ",
    "mexican": "ሜክሲኮ",
    "italian": "ጣሊያን",
    "drink": "መጠጥ",
    "storesHeroTitle": "የተለየ ጣዕም ያጣጥሙ",
    "storesHeroSub": "ከተመረጡ የአካባቢ ምግብ ቤቶች እና ታዋቂ ስፍራዎች ይምረጡ። ዛሬ ምን ያምርዎታል?",
    "searchStoresPlaceholder": "ምርጥ ፒዛ፣ ሱሺ፣ እና በርገርን ይፈልጉ...",
    "categories": "ምድቦች:",
    "noStoresFound": "ከእርስዎ ፍለጋ ጋር የሚስማማ ምግብ ቤት አልተገኘም።",
    "tryAdjustingFilter": "እባክዎ ፍለጋዎን ወይም ምድብ ማጣሪያዎን ያስተካክሉ።",
    "aboutHeroTitle": "ታሪካችን",
    "aboutHeroSub": "በእያንዳንዱ ምግብ ደስታን ማቅረብ።",
    "whoWeAre": "እኛ ማን ነን?",
    "whoWeAreDesc1": "በ2024 ከጣዕም ጋር በተያያዘ ጥልቅ ስሜት የተጀመረው MyBar Eats፣ ታላላቅ የሀገር ውስጥ ምግብ ቤቶችን ከእርስዎ ጋር ለማገናኘት የተፈጠረ ነው። ምንም ረጅም ጥበቃ የለም፣ የቦታ ገደብ የለም፣ ንጹህ የሆነ ጣዕም በሰዓቱ።",
    "whoWeAreDesc2": "ጠንንካራ ከሆኑ የአካባቢ ምግብ ቤቶች ጋር በመተባበር ደስታን፣ ትኩስ ምግቦችን እና ልዩ እርካታ ወደ በርዎ እናደርሳለን።",
    "ourMission": "ተልዕኳችን",
    "missionDesc": "የምግብ አቅርቦትን ፈጣን አገልግሎት በማቅረብ፣ የምግብ ጥራትን በመጠበቅ፣ እና የአካባቢ ንግዶችን በዲጂታል ዘመን እንዲያድጉ የሚያስችል መድረክ በማቅረብ መቀየር።",
    "whyChooseUs": "ለምን እኛን ይመርጣሉ?",
    "fastDeliveryFact": "በጣም ፈጣን አቅርቦት",
    "fastDeliveryFactSub": "አማካይ የአቅርቦት ጊዜ ከ 30 ደቂቃ በታች ነው። ምግብዎ ልክ እንደሚወዱት ትኩስ ሆኖ ይደርሳል።"
}
};

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'am' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};




