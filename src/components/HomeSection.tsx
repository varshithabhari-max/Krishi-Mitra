import React from 'react';
import {
  ArrowRight,
  CloudSun,
  MessageSquareText,
  ScanLine,
  Sprout,
  Landmark,
  BookOpenCheck,
  Mic,
  ShieldCheck,
} from 'lucide-react';
import { LanguageCode, SectionId } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { FARMING_TIPS } from '../data/farmingTips';

interface HomeSectionProps {
  language: LanguageCode;
  onNavigate: (section: SectionId) => void;
  onQuickChat: (prompt: string) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  language,
  onNavigate,
  onQuickChat,
}) => {
  const t = TRANSLATIONS[language];
  const tipOfDay = FARMING_TIPS[new Date().getDate() % FARMING_TIPS.length];

  const primaryTools: Array<{
    id: SectionId;
    title: string;
    desc: string;
    icon: React.FC<{ className?: string }>;
    actionLabel: string;
  }> = [
    {
      id: 'chat',
      title: t.nav.chat,
      desc:
        language === 'kn'
          ? 'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಹಿಂದಿಯಲ್ಲಿ ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯದ ಮೂಲಕ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.'
          : language === 'hi'
          ? 'हिंदी, कन्नड़ या अंग्रेज़ी में बोलकर या लिखकर खेती से जुड़े सवाल पूछें।'
          : 'Ask about crops, soil, fertilizers, or irrigation in English, Kannada, or Hindi with voice support.',
      icon: MessageSquareText,
      actionLabel: t.askMitraCta,
    },
    {
      id: 'crops',
      title: t.nav.crops,
      desc:
        language === 'kn'
          ? 'ನಿಮ್ಮ ಸ್ಥಳ, ಮಣ್ಣಿನ ಪ್ರಕಾರ, ನೀರು ಮತ್ತು ಋತುವಿಗೆ ತಕ್ಕ ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ.'
          : language === 'hi'
          ? 'अपने क्षेत्र, मिट्टी के प्रकार, पानी और मौसम के अनुसार उपयुक्त फसल सुझाव पाएं।'
          : 'Get tailored crop options based on your district, soil type, water source, and season.',
      icon: Sprout,
      actionLabel: language === 'kn' ? 'ಬೆಳೆ ಹುಡುಕಿ' : language === 'hi' ? 'फसल चुनें' : 'Find Crops',
    },
    {
      id: 'weather',
      title: t.nav.weather,
      desc:
        language === 'kn'
          ? 'ನಿಮ್ಮ ಗ್ರಾಮ ಅಥವಾ ತಾಲ್ಲೂಕಿನ ನೇರ ಹವಾಮಾನ, ಮಳೆ ಸಾಧ್ಯತೆ ಮತ್ತು ಕೃಷಿ ಸಲಹೆ ನೋಡಿ.'
          : language === 'hi'
          ? 'अपने गांव या जिले का लाइव मौसम, बारिश की संभावना और खेती सलाह देखें।'
          : 'Check live temperature, humidity, wind, and 5-day rain forecasts for your village or district.',
      icon: CloudSun,
      actionLabel: language === 'kn' ? 'ಹವಾಮಾನ ನೋಡಿ' : language === 'hi' ? 'मौसम देखें' : 'Check Weather',
    },
    {
      id: 'disease',
      title: t.nav.disease,
      desc:
        language === 'kn'
          ? 'ಬೆಳೆ ಅಥವಾ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ರೋಗ ಮತ್ತು ಕೀಟದ ಲಕ್ಷಣಗಳನ್ನು ತಿಳಿಯಿರಿ.'
          : language === 'hi'
          ? 'फसल या पत्ती की फोटो अपलोड करें और रोग व कीट प्रबंधन के सुरक्षित उपाय जानें।'
          : 'Upload a crop or leaf photo to screen visible symptoms and get safe management guidance.',
      icon: ScanLine,
      actionLabel: language === 'kn' ? 'ಫೋಟೋ ಪರೀಕ್ಷಿಸಿ' : language === 'hi' ? 'फोटो जांचें' : 'Scan Leaf',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-[#DCE4D5] rounded-2xl overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3D5242]">
              <span>{t.tagline}</span>
              <span aria-hidden="true">·</span>
              <span>English / ಕನ್ನಡ / हिन्दी</span>
              <span aria-hidden="true">·</span>
              <span>Indian Agricultural Advisory</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#142619] leading-[1.15] [text-wrap:balance]">
              {t.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#3D5242] leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
              >
                <MessageSquareText className="w-5 h-5" aria-hidden="true" />
                <span>{t.heroPrimaryBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('weather')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FEF9E7] hover:bg-[#FEF08A]/70 text-[#713F12] border border-[#EAB308]/40 font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8A04]"
              >
                <CloudSun className="w-5 h-5" aria-hidden="true" />
                <span>{t.heroSecondaryBtn}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#3D5242]">
              <span className="inline-flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                <span>Voice &amp; Audio Support</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                <span>Verified Official Scheme Links</span>
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#E8EFE2]">
          <img
            src="/src/assets/images/hero_indian_farmland_1795842856473.jpg"
            alt="Green terraced agricultural farmland in India under warm morning sunlight"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#142619]/75 via-[#142619]/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-xs font-medium text-[#FEF08A]">Kharif · Rabi · Zaid Guidance</p>
            <p className="text-sm sm:text-base font-semibold mt-0.5">
              Practical field advice tailored to Indian soils, crops, and regional weather.
            </p>
          </div>
        </div>
      </section>

      {/* Core 4-Column Farmer Tools */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#142619]">{t.quickActionsTitle}</h2>
          <span className="text-sm text-[#3D5242]">Tap any service to begin</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {primaryTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className="group text-left bg-white hover:bg-[#F2F6EE] border border-[#DCE4D5] rounded-2xl p-6 transition-colors flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142619]">{tool.title}</h3>
                  <p className="text-sm text-[#3D5242] leading-relaxed">{tool.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] group-hover:underline">
                  <span>{tool.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Asymmetric Split: Tip of the Day (Light Yellow) + Soil & Schemes */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Daily Farming Tip Spotlight */}
        <div className="lg:col-span-7 bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#854D0E]">
              <span>Today&apos;s Farming Tip</span>
              <span aria-hidden="true">·</span>
              <span>{tipOfDay.category}</span>
              <span aria-hidden="true">·</span>
              <span>{tipOfDay.seasonNote}</span>
            </div>
            <h2 className="text-2xl font-bold text-[#142619]">{tipOfDay.title}</h2>
            <p className="text-base text-[#3D5242] leading-relaxed">{tipOfDay.guidance}</p>
            <ul className="space-y-2 pt-1">
              {tipOfDay.actionSteps.slice(0, 2).map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#142619]">
                  <span className="font-mono font-semibold text-[#854D0E] mt-0.5">0{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#EAB308]/25">
            <button
              type="button"
              onClick={() => onNavigate('tips')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
            >
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              <span>Explore All 7 Tip Guides</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickChat(`Tell me more about: ${tipOfDay.title}`)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAFBF7] text-[#142619] border border-[#DCE4D5] text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
            >
              <span>Ask Krishi Mitra</span>
            </button>
          </div>
        </div>

        {/* Schemes + Fertile Soil Showcase */}
        <div className="lg:col-span-5 bg-white border border-[#DCE4D5] rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="h-44 bg-[#E8EFE2] relative overflow-hidden">
            <img
              src="/src/assets/images/fertile_soil_field_1795842857226.jpg"
              alt="Prepared dark black soil furrows with healthy young seedlings"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#3D5242]">
                <span>Government Support</span>
                <span aria-hidden="true">·</span>
                <span>Official Portals</span>
              </div>
              <h3 className="text-xl font-bold text-[#142619]">
                Indian Government Agricultural Schemes
              </h3>
              <p className="text-sm text-[#3D5242] leading-relaxed">
                Check verified eligibility, benefits, required documents, and direct application links for PM-KISAN, PMFBY Crop Insurance, KCC, Soil Health Card, and PMKSY.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('schemes')}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#166534] font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <Landmark className="w-4 h-4" aria-hidden="true" />
              <span>View Government Schemes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
