import React from 'react';
import { ShieldCheck, Globe, Sprout, CloudSun, ScanLine, Landmark } from 'lucide-react';
import { LanguageCode, SectionId } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AboutSectionProps {
  language: LanguageCode;
  onNavigate: (section: SectionId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3D5242]">
            <span>{t.appName}</span>
            <span aria-hidden="true">·</span>
            <span>CSE–Data Science Project</span>
            <span aria-hidden="true">·</span>
            <span>Built for Indian Agriculture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#142619]">
            Krishi Mitra – Your Smart Farming Companion
          </h2>
          <p className="text-base text-[#3D5242] leading-relaxed">
            Krishi Mitra is designed to bridge the agricultural knowledge gap by giving Indian farmers simple, reliable, and accessible guidance in English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी)—combining conversational AI, live meteorological forecasts, leaf image screening, and verified government scheme portals in one easy-to-use workspace.
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-center">
          <img
            src="/src/assets/images/krishi_mitra_emblem_1795842857234.jpg"
            alt="Krishi Mitra agricultural emblem"
            referrerPolicy="no-referrer"
            className="w-44 h-44 rounded-2xl object-cover border border-[#DCE4D5]"
          />
        </div>
      </div>

      {/* Data Sources & Transparency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center">
            <Globe className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[#142619]">Multilingual Voice &amp; Chat Assistance</h3>
          <p className="text-sm text-[#3D5242] leading-relaxed">
            Powered by Google Gemini through secure server-side endpoints. Supports natural questions in English, Kannada, and Hindi with browser speech-to-text and read-aloud playback for accessible use.
          </p>
        </div>

        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center">
            <CloudSun className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[#142619]">Live Weather Grounding</h3>
          <p className="text-sm text-[#3D5242] leading-relaxed">
            Real-time weather conditions and 5-day forecasts are fetched live from the Open-Meteo Geocoding and Forecast APIs. Farming suggestions are generated directly from actual readings—never simulated.
          </p>
        </div>

        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center">
            <ScanLine className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[#142619]">Responsible Crop Disease Screening</h3>
          <p className="text-sm text-[#3D5242] leading-relaxed">
            Leaf photograph analysis identifies visible symptoms and safe cultural or preventive management steps. For severe infections or chemical spraying decisions, farmers are advised to verify with their local Krishi Vigyan Kendra (KVK).
          </p>
        </div>

        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center">
            <Landmark className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-[#142619]">Verified Government Schemes</h3>
          <p className="text-sm text-[#3D5242] leading-relaxed">
            Scheme summaries link directly to official Government of India portals including PM-KISAN, PMFBY, JanSamarth/KCC, Soil Health Card, PMKSY, e-NAM, PKVY, and SMAM.
          </p>
        </div>
      </div>

      {/* Advisory Disclaimer */}
      <div className="bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h3 className="text-base font-bold text-[#142619] inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#854D0E]" aria-hidden="true" />
            <span>Advisory Note for Farmers</span>
          </h3>
          <p className="text-sm text-[#3D5242] leading-relaxed">
            General agricultural advice in Krishi Mitra supports informed planning, while local soil lab testing (Soil Health Card) and KVK / State Agriculture Officer guidance remain essential for chemical dosages and severe pest outbreaks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
        >
          <Sprout className="w-4 h-4" aria-hidden="true" />
          <span>Start Using Krishi Mitra</span>
        </button>
      </div>
    </div>
  );
};
