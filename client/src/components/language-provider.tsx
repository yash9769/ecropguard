import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "hi" | "mr";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    "app.title": "EcropGuard",
    "app.tagline": "Detect, Learn, and Protect — Smarter Farming for Every Farmer.",
    "nav.home": "Home",
    "nav.detect": "Detect Disease",
    "nav.remedies": "Remedies",
    "nav.expert": "Expert Connect",
    "nav.chatbot": "Ask Assistant",
    "hero.title": "Protect Your Crops with AI-Powered Disease Detection",
    "hero.subtitle": "Instant diagnosis for blackgram and chickpea diseases. Get remedies in your language.",
    "hero.cta": "Detect Disease Now",
    "hero.trust": "Trusted by 10,000+ Maharashtra farmers",
    "upload.title": "Upload Leaf Image",
    "upload.drag": "Drag and drop or click to upload",
    "upload.take": "Take Photo",
    "upload.choose": "Upload Image",
    "upload.analyze": "Analyze Leaf",
    "result.disease": "Disease Detected",
    "result.confidence": "Confidence",
    "result.severity": "Severity",
    "result.healthy": "Healthy Leaf",
    "result.infected": "Infected Leaf",
    "feedback.correct": "Correct",
    "feedback.unsure": "Unsure",
    "feedback.incorrect": "Incorrect",
    "feedback.thanks": "Thank you for your feedback!",
    "expert.title": "Connect with Agricultural Expert",
    "expert.name": "Your Name",
    "expert.phone": "Phone Number",
    "expert.location": "Location (District)",
    "expert.crop": "Crop Type",
    "expert.issue": "Describe Your Issue",
    "expert.submit": "Connect with Expert",
    "chatbot.title": "AI Assistant",
    "chatbot.placeholder": "Ask about crop diseases...",
    "chatbot.send": "Send",
    "remedy.title": "Disease Remedies",
    "remedy.chemical": "Chemical",
    "remedy.organic": "Organic",
    "remedy.cultural": "Cultural",
    "remedy.download": "Download Guide",
    "feature.detect": "AI Detection",
    "feature.detect.desc": "Instant disease identification using advanced AI",
    "feature.expert": "Expert Support",
    "feature.expert.desc": "Connect with agricultural officers for guidance",
    "feature.multilingual": "Multilingual",
    "feature.multilingual.desc": "Available in English, Hindi, and Marathi",
    "feature.community": "Community",
    "feature.community.desc": "Join thousands of farmers improving together",
  },
  hi: {
    "app.title": "ईक्रॉपगार्ड",
    "app.tagline": "पता लगाएं, सीखें और सुरक्षित रखें — हर किसान के लिए स्मार्ट खेती।",
    "nav.home": "होम",
    "nav.detect": "रोग पहचान",
    "nav.remedies": "उपचार",
    "nav.expert": "विशेषज्ञ से संपर्क",
    "nav.chatbot": "सहायक से पूछें",
    "hero.title": "एआई-संचालित रोग पहचान से अपनी फसलों की रक्षा करें",
    "hero.subtitle": "उड़द और चने की बीमारियों का तुरंत निदान। अपनी भाषा में उपचार प्राप्त करें।",
    "hero.cta": "अभी रोग पहचानें",
    "hero.trust": "10,000+ महाराष्ट्र किसानों द्वारा विश्वसनीय",
    "upload.title": "पत्ती की तस्वीर अपलोड करें",
    "upload.drag": "खींचें और छोड़ें या क्लिक करके अपलोड करें",
    "upload.take": "फोटो लें",
    "upload.choose": "तस्वीर अपलोड करें",
    "upload.analyze": "पत्ती का विश्लेषण करें",
    "result.disease": "रोग का पता चला",
    "result.confidence": "विश्वास",
    "result.severity": "गंभीरता",
    "result.healthy": "स्वस्थ पत्ती",
    "result.infected": "संक्रमित पत्ती",
    "feedback.correct": "सही",
    "feedback.unsure": "अनिश्चित",
    "feedback.incorrect": "गलत",
    "feedback.thanks": "आपकी प्रतिक्रिया के लिए धन्यवाद!",
    "expert.title": "कृषि विशेषज्ञ से संपर्क करें",
    "expert.name": "आपका नाम",
    "expert.phone": "फोन नंबर",
    "expert.location": "स्थान (जिला)",
    "expert.crop": "फसल का प्रकार",
    "expert.issue": "अपनी समस्या बताएं",
    "expert.submit": "विशेषज्ञ से संपर्क करें",
    "chatbot.title": "एआई सहायक",
    "chatbot.placeholder": "फसल रोगों के बारे में पूछें...",
    "chatbot.send": "भेजें",
    "remedy.title": "रोग उपचार",
    "remedy.chemical": "रासायनिक",
    "remedy.organic": "जैविक",
    "remedy.cultural": "सांस्कृतिक",
    "remedy.download": "गाइड डाउनलोड करें",
    "feature.detect": "एआई पहचान",
    "feature.detect.desc": "उन्नत एआई का उपयोग करके तत्काल रोग पहचान",
    "feature.expert": "विशेषज्ञ सहायता",
    "feature.expert.desc": "मार्गदर्शन के लिए कृषि अधिकारियों से जुड़ें",
    "feature.multilingual": "बहुभाषी",
    "feature.multilingual.desc": "अंग्रेजी, हिंदी और मराठी में उपलब्ध",
    "feature.community": "समुदाय",
    "feature.community.desc": "हजारों किसान एक साथ बेहतर हो रहे हैं",
  },
  mr: {
    "app.title": "ईक्रॉपगार्ड",
    "app.tagline": "शोधा, शिका आणि संरक्षण करा — प्रत्येक शेतकऱ्यासाठी स्मार्ट शेती।",
    "nav.home": "होम",
    "nav.detect": "रोग ओळख",
    "nav.remedies": "उपाय",
    "nav.expert": "तज्ञांशी संपर्क",
    "nav.chatbot": "सहाय्यक विचारा",
    "hero.title": "AI-संचालित रोग ओळखीने आपल्या पिकांचे संरक्षण करा",
    "hero.subtitle": "उडीद आणि हरभरा रोगांचे त्वरित निदान. आपल्या भाषेत उपाय मिळवा।",
    "hero.cta": "आता रोग ओळखा",
    "hero.trust": "10,000+ महाराष्ट्र शेतकऱ्यांचा विश्वास",
    "upload.title": "पानाचा फोटो अपलोड करा",
    "upload.drag": "ड्रॅग आणि ड्रॉप करा किंवा अपलोड करण्यासाठी क्लिक करा",
    "upload.take": "फोटो काढा",
    "upload.choose": "फोटो अपलोड करा",
    "upload.analyze": "पानाचे विश्लेषण करा",
    "result.disease": "रोग आढळला",
    "result.confidence": "विश्वास",
    "result.severity": "तीव्रता",
    "result.healthy": "निरोगी पान",
    "result.infected": "संक्रमित पान",
    "feedback.correct": "बरोबर",
    "feedback.unsure": "अनिश्चित",
    "feedback.incorrect": "चूक",
    "feedback.thanks": "आपल्या प्रतिक्रियेबद्दल धन्यवाद!",
    "expert.title": "कृषी तज्ञांशी संपर्क साधा",
    "expert.name": "तुमचे नाव",
    "expert.phone": "फोन नंबर",
    "expert.location": "स्थान (जिल्हा)",
    "expert.crop": "पीक प्रकार",
    "expert.issue": "तुमची समस्या सांगा",
    "expert.submit": "तज्ञांशी संपर्क साधा",
    "chatbot.title": "AI सहाय्यक",
    "chatbot.placeholder": "पीक रोगांबद्दल विचारा...",
    "chatbot.send": "पाठवा",
    "remedy.title": "रोग उपाय",
    "remedy.chemical": "रासायनिक",
    "remedy.organic": "सेंद्रिय",
    "remedy.cultural": "सांस्कृतिक",
    "remedy.download": "मार्गदर्शक डाउनलोड करा",
    "feature.detect": "AI ओळख",
    "feature.detect.desc": "प्रगत AI वापरून त्वरित रोग ओळख",
    "feature.expert": "तज्ञ समर्थन",
    "feature.expert.desc": "मार्गदर्शनासाठी कृषी अधिकाऱ्यांशी संपर्क साधा",
    "feature.multilingual": "बहुभाषिक",
    "feature.multilingual.desc": "इंग्रजी, हिंदी आणि मराठीमध्ये उपलब्ध",
    "feature.community": "समुदाय",
    "feature.community.desc": "हजारो शेतकरी एकत्र सुधारत आहेत",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("ecropguard-language") as Language;
    return stored || "en";
  });

  const handleSetLanguage = (lang: Language) => {
    localStorage.setItem("ecropguard-language", lang);
    setLanguage(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
