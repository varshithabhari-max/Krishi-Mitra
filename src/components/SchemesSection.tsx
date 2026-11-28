import React, { useState } from 'react';
import {
  ExternalLink,
  Search,
  MessageSquareText,
  FileText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { GOVERNMENT_SCHEMES } from '../data/schemes';
import { GovernmentScheme, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface SchemesSectionProps {
  language: LanguageCode;
  onAskAboutScheme: (prompt: string) => void;
}

const CATEGORIES: Array<'All' | GovernmentScheme['category']> = [
  'All',
  'Income Support',
  'Crop Insurance',
  'Credit & Loans',
  'Irrigation & Soil',
  'Market & Organic',
];

export const SchemesSection: React.FC<SchemesSectionProps> = ({
  language,
  onAskAboutScheme,
}) => {
  const t = TRANSLATIONS[language];
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GovernmentScheme['category']>('All');
  const [expandedId, setExpandedId] = useState<string>(GOVERNMENT_SCHEMES[0].id);

  const filtered = GOVERNMENT_SCHEMES.filter((scheme) => {
    const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      scheme.name.toLowerCase().includes(q) ||
      scheme.shortName.toLowerCase().includes(q) ||
      scheme.summary.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#142619]">{t.nav.schemes}</h2>
            <p className="text-sm sm:text-base text-[#3D5242] mt-1">
              Verified Central Government agricultural schemes with official eligibility, benefits, required documents, and direct .gov.in portal links.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#5B6F60] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search PM-KISAN, insurance, drip..."
              aria-label="Search government schemes"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-sm text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[44px]"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#166534] text-white'
                    : 'bg-[#F2F6EE] text-[#142619] hover:bg-[#E4EDE0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scheme List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#DCE4D5] rounded-2xl p-8 text-center space-y-2">
          <p className="text-base font-semibold text-[#142619]">No schemes matched your search.</p>
          <p className="text-sm text-[#3D5242]">Clear your search text or choose &quot;All&quot; categories.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((scheme) => {
            const isExpanded = expandedId === scheme.id;
            return (
              <article
                key={scheme.id}
                className="bg-white border border-[#DCE4D5] rounded-2xl overflow-hidden"
              >
                <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3D5242]">
                      <span className="text-[#166534] font-semibold">{scheme.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{scheme.ministry}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#142619]">{scheme.name}</h3>
                    <p className="text-sm sm:text-base text-[#3D5242] leading-relaxed">
                      {scheme.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FEF9E7] hover:bg-[#FEF08A]/70 text-[#713F12] border border-[#EAB308]/40 text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
                    >
                      <span>Official Site</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : scheme.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#142619] text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Eligibility & Steps'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-5 border-t border-[#DCE4D5] bg-[#FAFBF7] space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2.5">
                        <h4 className="text-sm font-bold text-[#142619]">Eligibility Criteria</h4>
                        <ul className="space-y-2 text-sm text-[#3D5242]">
                          {scheme.eligibility.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <h4 className="text-sm font-bold text-[#142619]">Key Benefits</h4>
                        <ul className="space-y-2 text-sm text-[#142619]">
                          {scheme.benefits.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-mono font-semibold text-[#166534]">0{idx + 1}.</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <h4 className="text-sm font-bold text-[#142619] inline-flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                          <span>Required Documents</span>
                        </h4>
                        <ul className="space-y-1.5 text-sm text-[#3D5242]">
                          {scheme.documentsRequired.map((doc, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span aria-hidden="true">·</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <h4 className="text-sm font-bold text-[#142619]">How to Apply</h4>
                        <ol className="space-y-2 text-sm text-[#3D5242]">
                          {scheme.applicationProcess.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-mono font-semibold text-[#166534]">0{idx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#DCE4D5]">
                      <p className="text-xs text-[#5B6F60]">
                        Verify latest state-specific circulars and deadlines on{' '}
                        <a
                          href={scheme.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold text-[#166534]"
                        >
                          {scheme.officialPortalLabel}
                        </a>
                        .
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          onAskAboutScheme(
                            `Explain ${scheme.name} (${scheme.shortName}) eligibility and required documents in simple steps.`
                          )
                        }
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
                      >
                        <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                        <span>Ask Krishi Mitra About {scheme.shortName}</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
