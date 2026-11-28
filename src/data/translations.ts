import { LanguageCode, SectionId } from '../types';

export interface UITranslations {
  appName: string;
  tagline: string;
  nav: Record<SectionId, string>;
  askMitraCta: string;
  languageLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;
  quickActionsTitle: string;
  chatPlaceholder: string;
  sendBtn: string;
  clearChatBtn: string;
  voiceStart: string;
  voiceListening: string;
  voiceUnsupported: string;
  listenBtn: string;
  stopListenBtn: string;
  starterPromptsTitle: string;
}

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    appName: 'Krishi Mitra',
    tagline: 'Your Smart Farming Companion',
    nav: {
      home: 'Home',
      chat: 'Ask Krishi Mitra',
      crops: 'Crop Recommendation',
      weather: 'Weather Updates',
      disease: 'Crop Disease Detection',
      schemes: 'Government Schemes',
      tips: 'Farming Tips',
      about: 'About Us',
    },
    askMitraCta: 'Ask Krishi Mitra',
    languageLabel: 'Language',
    heroTitle: 'Reliable farming guidance for every season and soil.',
    heroSubtitle:
      'Ask questions in English, Kannada, or Hindi. Get crop recommendations, live village weather updates, leaf disease screening, and verified Indian government agricultural schemes.',
    heroPrimaryBtn: 'Start Chatting with Krishi Mitra',
    heroSecondaryBtn: 'Check Live Weather',
    quickActionsTitle: 'Core Farmer Tools',
    chatPlaceholder: 'Ask about crops, black soil, fertilizers, irrigation, or pests...',
    sendBtn: 'Send',
    clearChatBtn: 'Clear History',
    voiceStart: 'Speak',
    voiceListening: 'Listening...',
    voiceUnsupported: 'Voice input is not supported in this browser.',
    listenBtn: 'Read Aloud',
    stopListenBtn: 'Stop Audio',
    starterPromptsTitle: 'Common Farmer Questions',
  },
  kn: {
    appName: 'ಕೃಷಿ ಮಿತ್ರ',
    tagline: 'ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಂಗಾತಿ',
    nav: {
      home: 'ಮುಖಪುಟ',
      chat: 'ಕೃಷಿ ಮಿತ್ರನನ್ನು ಕೇಳಿ',
      crops: 'ಬೆಳೆ ಶಿಫಾರಸು',
      weather: 'ಹವಾಮಾನ ಮಾಹಿತಿ',
      disease: 'ಬೆಳೆ ರೋಗ ಪತ್ತೆ',
      schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      tips: 'ಕೃಷಿ ಸಲಹೆಗಳು',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    },
    askMitraCta: 'ಕೃಷಿ ಮಿತ್ರನನ್ನು ಕೇಳಿ',
    languageLabel: 'ಭಾಷೆ',
    heroTitle: 'ಪ್ರತಿ ಋತು ಮತ್ತು ಮಣ್ಣಿಗೆ ನಂಬಿಕಸ್ಥ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ.',
    heroSubtitle:
      'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಹಿಂದಿಯಲ್ಲಿ ಪ್ರಶ್ನೆ ಕೇಳಿ. ಬೆಳೆ ಶಿಫಾರಸು, ನೇರ ಹವಾಮಾನ ವರದಿ, ಎಲೆ ರೋಗ ಪರಿಶೀಲನೆ ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಕೃಷಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
    heroPrimaryBtn: 'ಕೃಷಿ ಮಿತ್ರನೊಂದಿಗೆ ಮಾತನಾಡಿ',
    heroSecondaryBtn: 'ಹವಾಮಾನ ನೋಡಿ',
    quickActionsTitle: 'ಪ್ರಮುಖ ರೈತ ಸೇವೆಗಳು',
    chatPlaceholder: 'ಬೆಳೆ, ಕಪ್ಪು ಮಣ್ಣು, ಗೊಬ್ಬರ, ನೀರಾವರಿ ಅಥವಾ ಕೀಟಗಳ ಬಗ್ಗೆ ಕೇಳಿ...',
    sendBtn: 'ಕಳುಹಿಸಿ',
    clearChatBtn: 'ಇತಿಹಾಸ ಅಳಿಸಿ',
    voiceStart: 'ಮಾತನಾಡಿ',
    voiceListening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ...',
    voiceUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.',
    listenBtn: 'ಕೇಳಿ',
    stopListenBtn: 'ನಿಲ್ಲಿಸಿ',
    starterPromptsTitle: 'ರೈತರ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
  },
  hi: {
    appName: 'कृषि मित्र',
    tagline: 'आपका स्मार्ट खेती साथी',
    nav: {
      home: 'होम',
      chat: 'कृषि मित्र से पूछें',
      crops: 'फसल सुझाव',
      weather: 'मौसम की जानकारी',
      disease: 'फसल रोग जांच',
      schemes: 'सरकारी योजनाएं',
      tips: 'खेती के टिप्स',
      about: 'हमारे बारे में',
    },
    askMitraCta: 'कृषि मित्र से पूछें',
    languageLabel: 'भाषा',
    heroTitle: 'हर मौसम और मिट्टी के लिए भरोसेमंद खेती मार्गदर्शन।',
    heroSubtitle:
      'हिंदी, कन्नड़ या अंग्रेज़ी में सवाल पूछें। फसल सुझाव, लाइव गांव मौसम रिपोर्ट, पत्तियों के रोग की जांच और भारतीय सरकारी कृषि योजनाओं की सटीक जानकारी पाएं।',
    heroPrimaryBtn: 'कृषि मित्र से चैट शुरू करें',
    heroSecondaryBtn: 'लाइव मौसम देखें',
    quickActionsTitle: 'मुख्य किसान सेवाएं',
    chatPlaceholder: 'फसल, काली मिट्टी, खाद, सिंचाई या कीट नियंत्रण के बारे में पूछें...',
    sendBtn: 'भेजें',
    clearChatBtn: 'इतिहास साफ करें',
    voiceStart: 'बोलकर पूछें',
    voiceListening: 'सुन रहे हैं...',
    voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।',
    listenBtn: 'सुनें',
    stopListenBtn: 'रोकें',
    starterPromptsTitle: 'किसानों के सामान्य प्रश्न',
  },
};

export const STARTER_PROMPTS: Record<LanguageCode, string[]> = {
  en: [
    'Which crop is suitable for black soil?',
    'How can I protect my tomato plants from pests?',
    'What government schemes are available for farmers?',
    'How should I prepare soil before Kharif paddy sowing?',
  ],
  kn: [
    'ಕಪ್ಪು ಮಣ್ಣಿಗೆ ಯಾವ ಬೆಳೆ ಸೂಕ್ತವಾಗಿದೆ?',
    'ನನ್ನ ಟೊಮೆಟೊ ಗಿಡಗಳನ್ನು ಕೀಟಗಳಿಂದ ಹೇಗೆ ರಕ್ಷಿಸಬಹುದು?',
    'ರೈತರಿಗೆ ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಲಭ್ಯವಿವೆ?',
    'ಮುಂಗಾರು ಭತ್ತ ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಮಣ್ಣನ್ನು ಹೇಗೆ ಸಿದ್ಧಪಡಿಸಬೇಕು?',
  ],
  hi: [
    'काली मिट्टी के लिए कौन सी फसल उपयुक्त है?',
    'मैं अपने टमाटर के पौधों को कीटों से कैसे बचा सकता हूँ?',
    'किसानों के लिए कौन-कौन सी सरकारी योजनाएं उपलब्ध हैं?',
    'खरीफ धान की बुवाई से पहले मिट्टी कैसे तैयार करें?',
  ],
};
