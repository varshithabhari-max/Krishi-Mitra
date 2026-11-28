import React, { useState } from 'react';
import {
  Home,
  MessageSquareText,
  Sprout,
  CloudSun,
  ScanLine,
  Landmark,
  BookOpenCheck,
  Info,
  Menu,
  X,
  Languages,
} from 'lucide-react';
import { LanguageCode, SectionId } from './types';
import { TRANSLATIONS } from './data/translations';
import { HomeSection } from './components/HomeSection';
import { ChatbotSection } from './components/ChatbotSection';
import { CropRecommendationSection } from './components/CropRecommendationSection';
import { WeatherSection } from './components/WeatherSection';
import { DiseaseDetectionSection } from './components/DiseaseDetectionSection';
import { SchemesSection } from './components/SchemesSection';
import { TipsSection } from './components/TipsSection';
import { AboutSection } from './components/AboutSection';

const NAV_ITEMS: Array<{ id: SectionId; icon: React.FC<{ className?: string }> }> = [
  { id: 'home', icon: Home },
  { id: 'chat', icon: MessageSquareText },
  { id: 'crops', icon: Sprout },
  { id: 'weather', icon: CloudSun },
  { id: 'disease', icon: ScanLine },
  { id: 'schemes', icon: Landmark },
  { id: 'tips', icon: BookOpenCheck },
  { id: 'about', icon: Info },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickChat = (prompt: string) => {
    setPendingChatPrompt(prompt);
    handleNavigate('chat');
  };

  return (
    <div className="min-h-screen bg-[#FAFBF7] text-[#142619] flex flex-col">
      {/* Clean Single-Row Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE4D5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 -ml-2 rounded-xl text-[#142619] hover:bg-[#F2F6EE] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="text-xl font-bold tracking-tight text-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Krishi Mitra
            </button>
          </div>

          {/* Zone 2: Concise Top Nav Links (Desktop) */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3D5242]"
          >
            {(['home', 'crops', 'weather', 'disease', 'schemes'] as SectionId[]).map((secId) => (
              <button
                key={secId}
                type="button"
                onClick={() => handleNavigate(secId)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  activeSection === secId
                    ? 'border-[#166534] text-[#142619] font-semibold'
                    : 'border-transparent hover:text-[#142619]'
                }`}
              >
                {t.nav[secId]}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('chat')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>{t.askMitraCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Canvas: Left Sidebar (Desktop) + Main Content */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-64 xl:w-68 shrink-0 flex-col gap-5">
          <div className="bg-white border border-[#DCE4D5] rounded-2xl p-4 space-y-1.5">
            <p className="px-3 py-1.5 text-xs font-semibold text-[#5B6F60]">
              Dashboard Sections
            </p>
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left min-h-[44px] ${
                    isActive
                      ? 'bg-[#166534] text-white font-semibold'
                      : 'text-[#142619] hover:bg-[#F2F6EE]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FEF08A]' : 'text-[#166534]'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{t.nav[id]}</span>
                </button>
              );
            })}
          </div>

          {/* Language Switcher Card */}
          <div className="bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#854D0E]">
              <Languages className="w-4 h-4" aria-hidden="true" />
              <span>{t.languageLabel} · ಭಾಷೆ · भाषा</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
                  { code: 'hi', label: 'हिन्दी (Hindi)' },
                ] as const
              ).map((langOpt) => {
                const active = language === langOpt.code;
                return (
                  <button
                    key={langOpt.code}
                    type="button"
                    onClick={() => setLanguage(langOpt.code)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
                      active
                        ? 'bg-[#166534] text-white font-semibold'
                        : 'bg-white hover:bg-[#FAFBF7] text-[#142619] border border-[#DCE4D5]'
                    }`}
                  >
                    {langOpt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border border-[#DCE4D5] rounded-2xl p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {NAV_ITEMS.map(({ id, icon: Icon }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left min-h-[44px] ${
                      isActive
                        ? 'bg-[#166534] text-white font-semibold'
                        : 'bg-[#FAFBF7] text-[#142619] hover:bg-[#F2F6EE]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.nav[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 space-y-5">
          {/* Compact Workspace Toolbar: Breadcrumb + Mobile Language Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#DCE4D5] rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-[#3D5242]">
              <span className="font-medium text-[#166534]">{t.appName}</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#142619]">{t.nav[activeSection]}</span>
            </div>

            <div className="flex lg:hidden items-center gap-1.5">
              {(
                [
                  { code: 'en', label: 'EN' },
                  { code: 'kn', label: 'ಕನ್ನಡ' },
                  { code: 'hi', label: 'हिन्दी' },
                ] as const
              ).map((langOpt) => (
                <button
                  key={langOpt.code}
                  type="button"
                  onClick={() => setLanguage(langOpt.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer min-h-[36px] ${
                    language === langOpt.code
                      ? 'bg-[#166534] text-white'
                      : 'bg-[#F2F6EE] text-[#142619]'
                  }`}
                >
                  {langOpt.label}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs text-[#3D5242]">
              <span>{t.tagline}</span>
              <span aria-hidden="true">·</span>
              <span>Active Language: {language === 'kn' ? 'ಕನ್ನಡ' : language === 'hi' ? 'हिन्दी' : 'English'}</span>
            </div>
          </div>

          {activeSection === 'home' && (
            <HomeSection
              language={language}
              onNavigate={handleNavigate}
              onQuickChat={handleQuickChat}
            />
          )}

          {activeSection === 'chat' && (
            <ChatbotSection
              language={language}
              pendingPrompt={pendingChatPrompt}
              onConsumePendingPrompt={() => setPendingChatPrompt(null)}
            />
          )}

          {activeSection === 'crops' && (
            <CropRecommendationSection
              language={language}
              onAskAboutCrop={handleQuickChat}
            />
          )}

          {activeSection === 'weather' && <WeatherSection language={language} />}

          {activeSection === 'disease' && (
            <DiseaseDetectionSection
              language={language}
              onAskExpertChat={handleQuickChat}
            />
          )}

          {activeSection === 'schemes' && (
            <SchemesSection
              language={language}
              onAskAboutScheme={handleQuickChat}
            />
          )}

          {activeSection === 'tips' && (
            <TipsSection
              language={language}
              onAskAboutTip={handleQuickChat}
            />
          )}

          {activeSection === 'about' && (
            <AboutSection
              language={language}
              onNavigate={handleNavigate}
            />
          )}
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DCE4D5] bg-white mt-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B6F60]">
          <p>Krishi Mitra – Your Smart Farming Companion</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('schemes')}
              className="hover:text-[#166534] cursor-pointer"
            >
              Government Schemes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('weather')}
              className="hover:text-[#166534] cursor-pointer"
            >
              Weather Updates
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              className="hover:text-[#166534] cursor-pointer"
            >
              About &amp; KVK Advisory
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
