import React, { useState } from 'react';
import { BookOpenCheck, MessageSquareText, AlertCircle } from 'lucide-react';
import { FARMING_TIPS, TIP_CATEGORIES } from '../data/farmingTips';
import { LanguageCode, TipCategory } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface TipsSectionProps {
  language: LanguageCode;
  onAskAboutTip: (prompt: string) => void;
}

export const TipsSection: React.FC<TipsSectionProps> = ({ language, onAskAboutTip }) => {
  const t = TRANSLATIONS[language];
  const [activeCategory, setActiveCategory] = useState<'All' | TipCategory>('All');
  const tipOfDay = FARMING_TIPS[new Date().getDate() % FARMING_TIPS.length];

  const visibleTips =
    activeCategory === 'All'
      ? FARMING_TIPS
      : FARMING_TIPS.filter((tip) => tip.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-[#142619]">{t.nav.tips}</h2>
          <p className="text-sm sm:text-base text-[#3D5242] mt-1">
            Practical field practices covering seed selection, soil preparation, fertilizer timing, irrigation, pest care, harvesting, and organic farming.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
              activeCategory === 'All'
                ? 'bg-[#166534] text-white'
                : 'bg-[#F2F6EE] text-[#142619] hover:bg-[#E4EDE0]'
            }`}
          >
            All 7 Guides
          </button>
          {TIP_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
                activeCategory === category
                  ? 'bg-[#166534] text-white'
                  : 'bg-[#F2F6EE] text-[#142619] hover:bg-[#E4EDE0]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Tip Spotlight */}
      {activeCategory === 'All' && (
        <div className="bg-[#FEF9E7] border border-[#EAB308]/40 rounded-2xl p-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#854D0E]">
            <span>Featured Daily Tip</span>
            <span aria-hidden="true">·</span>
            <span>{tipOfDay.category}</span>
            <span aria-hidden="true">·</span>
            <span>{tipOfDay.seasonNote}</span>
          </div>
          <h3 className="text-xl font-bold text-[#142619]">{tipOfDay.title}</h3>
          <p className="text-sm sm:text-base text-[#3D5242] leading-relaxed">{tipOfDay.guidance}</p>
        </div>
      )}

      {/* Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleTips.map((tip) => (
          <article
            key={tip.id}
            className="bg-white border border-[#DCE4D5] rounded-2xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3D5242]">
                  <span className="font-semibold text-[#166534]">{tip.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tip.seasonNote}</span>
                </div>
                <h3 className="text-xl font-bold text-[#142619]">{tip.title}</h3>
              </div>

              <p className="text-sm sm:text-base text-[#3D5242] leading-relaxed">{tip.guidance}</p>

              <div className="space-y-2 pt-2 border-t border-[#DCE4D5]">
                <p className="text-xs font-semibold text-[#142619] inline-flex items-center gap-1.5">
                  <BookOpenCheck className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>Recommended Field Steps</span>
                </p>
                <ol className="space-y-2 text-sm text-[#142619]">
                  {tip.actionSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono font-semibold text-[#166534]">0{i + 1}.</span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-xs text-[#3D5242] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#854D0E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tip.cautionNote}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskAboutTip(
                  `Give me practical advice on "${tip.category}: ${tip.title}" for my farm.`
                )
              }
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#166534] font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>Ask Krishi Mitra for Crop-Specific Tip</span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
