import React, { useState } from 'react';
import {
  Sprout,
  Loader2,
  AlertCircle,
  Droplets,
  Calendar,
  HelpCircle,
  MessageSquareText,
  CheckCircle2,
} from 'lucide-react';
import { CropRecommendationResponse, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface CropRecommendationSectionProps {
  language: LanguageCode;
  onAskAboutCrop: (prompt: string) => void;
}

const SOIL_TYPES = [
  'Black Cotton Soil (Regur)',
  'Red Soil',
  'Alluvial Soil',
  'Laterite Soil',
  'Sandy / Loamy Soil',
  'Clay Soil',
];

const WATER_OPTIONS = [
  'Rainfed Only (Depends on monsoon)',
  'Limited Borewell / Open Well',
  'Assured Canal / Borewell Irrigation',
  'Drip / Sprinkler Micro-Irrigation',
];

const SEASONS = [
  'Kharif (Monsoon: June – October)',
  'Rabi (Winter: October – March)',
  'Zaid (Summer: March – June)',
  'Perennial / Year-Round',
];

const PH_PRESETS = [
  'Unknown (Not soil-tested yet)',
  'Acidic (pH below 6.0)',
  'Slightly Acidic (pH 6.0 – 6.5)',
  'Neutral (pH 6.5 – 7.5)',
  'Slightly Alkaline (pH 7.5 – 8.2)',
  'Alkaline / Sodic (pH above 8.2)',
];

export const CropRecommendationSection: React.FC<CropRecommendationSectionProps> = ({
  language,
  onAskAboutCrop,
}) => {
  const t = TRANSLATIONS[language];
  const [location, setLocation] = useState('');
  const [soilType, setSoilType] = useState(SOIL_TYPES[0]);
  const [soilPh, setSoilPh] = useState(PH_PRESETS[0]);
  const [waterAvailability, setWaterAvailability] = useState(WATER_OPTIONS[1]);
  const [season, setSeason] = useState(SEASONS[0]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CropRecommendationResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) {
      setError('Please enter your village, town, or district.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/recommend-crops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: location.trim(),
          soilType,
          soilPh: soilPh.startsWith('Unknown') ? '' : soilPh,
          waterAvailability,
          season,
          language,
        }),
      });
      const data = (await res.json()) as CropRecommendationResponse & { error?: string };
      if (!res.ok || !Array.isArray(data.recommendations)) {
        throw new Error(data.error || 'Could not generate crop recommendations.');
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch recommendations right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[#142619]">{t.nav.crops}</h2>
        <p className="text-sm sm:text-base text-[#3D5242] mt-1">
          Enter your field details below to see suitable crops and why each crop matches your soil, water, and season.
        </p>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="crop-location" className="block text-sm font-semibold text-[#142619]">
              Location (Village, Town, District, or State) *
            </label>
            <input
              id="crop-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Mandya, Karnataka or Akola, Maharashtra"
              className="w-full px-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            />
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#3D5242] pt-1">
              <span>Quick examples:</span>
              {['Mandya, Karnataka', 'Nagpur, Maharashtra', 'Karnal, Haryana', 'Guntur, Andhra Pradesh'].map(
                (sampleLoc) => (
                  <button
                    key={sampleLoc}
                    type="button"
                    onClick={() => setLocation(sampleLoc)}
                    className="underline hover:text-[#166534] cursor-pointer"
                  >
                    {sampleLoc}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="soil-type" className="block text-sm font-semibold text-[#142619]">
              Soil Type *
            </label>
            <select
              id="soil-type"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            >
              {SOIL_TYPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="soil-ph" className="block text-sm font-semibold text-[#142619]">
              Soil pH (Optional)
            </label>
            <select
              id="soil-ph"
              value={soilPh}
              onChange={(e) => setSoilPh(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            >
              {PH_PRESETS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="water-availability" className="block text-sm font-semibold text-[#142619]">
              Available Water *
            </label>
            <select
              id="water-availability"
              value={waterAvailability}
              onChange={(e) => setWaterAvailability(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            >
              {WATER_OPTIONS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="season" className="block text-sm font-semibold text-[#142619]">
              Season *
            </label>
            <select
              id="season"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            >
              {SEASONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DCE4D5]">
          <p className="text-xs text-[#3D5242]">
            Recommendations consider Indian cropping zones and seasonal water requirements.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:opacity-60 text-white font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>Finding Suitable Crops...</span>
              </>
            ) : (
              <>
                <Sprout className="w-5 h-5" aria-hidden="true" />
                <span>Get Crop Recommendations</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Results View */}
      {result && (
        <div className="space-y-6">
          <div className="bg-[#F2F6EE] border border-[#DCE4D5] rounded-2xl p-6 space-y-2">
            <p className="text-xs font-semibold text-[#166534]">Regional &amp; Soil Assessment</p>
            <p className="text-base text-[#142619] leading-relaxed">{result.regionSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {result.recommendations.map((crop, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#DCE4D5] rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono text-[#3D5242]">
                        Option 0{idx + 1}
                      </span>
                      <h3 className="text-xl font-bold text-[#142619] mt-0.5">{crop.cropName}</h3>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0 mt-1" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-[#3D5242] leading-relaxed">
                    {crop.suitabilityReason}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#DCE4D5] text-sm">
                    <div className="space-y-0.5">
                      <span className="text-xs font-medium text-[#5B6F60]">Ideal Soil &amp; pH</span>
                      <p className="font-medium text-[#142619]">{crop.idealSoilAndPh}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs font-medium text-[#5B6F60] inline-flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                        <span>Water Requirement</span>
                      </span>
                      <p className="font-medium text-[#142619]">{crop.waterNeed}</p>
                    </div>
                    <div className="space-y-0.5 sm:col-span-2">
                      <span className="text-xs font-medium text-[#5B6F60] inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                        <span>Crop Duration &amp; Sowing Tip</span>
                      </span>
                      <p className="text-[#142619]">
                        <span className="font-semibold">{crop.duration}</span> — {crop.sowingTips}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskAboutCrop(
                      `Give me a simple step-by-step cultivation guide for ${crop.cropName} in ${location} (${soilType}, ${season}).`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#166534] font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                  <span>Ask Krishi Mitra for {crop.cropName} Guide</span>
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-[#FEF9E7] border border-[#EAB308]/35 rounded-2xl p-6 space-y-2">
              <h4 className="text-base font-bold text-[#142619]">Soil Health &amp; Verification Note</h4>
              <p className="text-sm text-[#3D5242] leading-relaxed">{result.soilHealthAdvice}</p>
              <p className="text-xs text-[#854D0E] pt-1">{result.verificationNote}</p>
            </div>

            {result.followUpQuestions.length > 0 && (
              <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-3">
                <h4 className="text-base font-bold text-[#142619] inline-flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                  <span>To Refine This Further</span>
                </h4>
                <ul className="space-y-2 text-sm text-[#3D5242]">
                  {result.followUpQuestions.map((q, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-[#166534]">0{idx + 1}.</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
