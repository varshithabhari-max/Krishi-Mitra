import React, { useState, useRef } from 'react';
import {
  Upload,
  ScanLine,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  AlertCircle,
  MessageSquareText,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { DiseaseAnalysisResponse, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface DiseaseDetectionSectionProps {
  language: LanguageCode;
  onAskExpertChat: (prompt: string) => void;
}

const SAMPLE_LEAF_URL = '/src/assets/images/crop_disease_sample_leaf_1795842856372.jpg';

export const DiseaseDetectionSection: React.FC<DiseaseDetectionSectionProps> = ({
  language,
  onAskExpertChat,
}) => {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [isSamplePhoto, setIsSamplePhoto] = useState(false);

  const [cropName, setCropName] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DiseaseAnalysisResponse | null>(null);

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setError(null);
    setAnalysis(null);

    if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
      setError('Please upload a JPEG, PNG, or WebP photograph of your crop or leaf.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Photo size must be under 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      setPreviewUrl(dataUrl);
      setImageBase64(dataUrl);
      setMimeType(file.type || 'image/jpeg');
      setIsSamplePhoto(false);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSampleLeaf = async () => {
    setError(null);
    setAnalysis(null);
    try {
      const res = await fetch(SAMPLE_LEAF_URL);
      if (!res.ok) throw new Error('Unable to load sample leaf photo.');
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        setPreviewUrl(dataUrl);
        setImageBase64(dataUrl);
        setMimeType(blob.type || 'image/jpeg');
        setCropName('Tomato');
        setNotes('Dark concentric brown spots with yellow rings on older leaves.');
        setIsSamplePhoto(true);
      };
      reader.readAsDataURL(blob);
    } catch {
      setError('Could not load sample leaf photo. Please upload an image from your device.');
    }
  };

  const handleClearImage = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setAnalysis(null);
    setError(null);
    setIsSamplePhoto(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageBase64) {
      setError('Please upload a crop or leaf photograph first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/analyze-disease', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          cropName: cropName.trim(),
          notes: notes.trim(),
          language,
        }),
      });
      const data = (await res.json()) as DiseaseAnalysisResponse & { error?: string };
      if (!res.ok || typeof data.identifiedCondition !== 'string') {
        throw new Error(data.error || 'Unable to analyze this image right now.');
      }
      setAnalysis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete image screening.');
    } finally {
      setLoading(false);
    }
  };

  const renderSeverityIndicator = (severity: string) => {
    const normalized = severity.toLowerCase();
    if (normalized === 'healthy') {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534]">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>Condition: Healthy</span>
        </span>
      );
    }
    if (normalized === 'severe') {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#991B1B]">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          <span>Severity: Severe — Consult KVK Promptly</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#854D0E]">
        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
        <span>Severity: {severity}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[#142619]">{t.nav.disease}</h2>
        <p className="text-sm sm:text-base text-[#3D5242] mt-1">
          Upload a clear, well-lit photograph of an affected crop leaf, stem, or fruit to screen visible symptoms and review safe management options.
        </p>
      </div>

      {/* Upload & Details Grid */}
      <form
        onSubmit={handleAnalyze}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-6 bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[#142619]">01. Upload Crop or Leaf Photo</h3>
            <button
              type="button"
              onClick={() => void handleLoadSampleLeaf()}
              className="text-xs font-semibold text-[#166534] hover:underline cursor-pointer"
            >
              Use Sample Leaf Photo (Sample Data)
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
            className="hidden"
            id="leaf-upload-input"
          />

          {previewUrl ? (
            <div className="space-y-3">
              <div className="relative rounded-xl overflow-hidden border border-[#DCE4D5] bg-[#FAFBF7] aspect-[4/3]">
                <img
                  src={previewUrl}
                  alt="Uploaded crop leaf preview for disease screening"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleClearImage}
                  aria-label="Remove uploaded image"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-white/95 hover:bg-white text-[#142619] border border-[#DCE4D5] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {isSamplePhoto && (
                <p className="text-xs font-medium text-[#854D0E]">
                  Sample Data Loaded: Tomato leaf photo for demonstration. Upload your own field photo for live crop screening.
                </p>
              )}
            </div>
          ) : (
            <label
              htmlFor="leaf-upload-input"
              className="flex flex-col items-center justify-center text-center p-8 sm:p-10 rounded-xl border-2 border-dashed border-[#B7C7AE] hover:border-[#166534] bg-[#FAFBF7] hover:bg-[#F2F6EE] transition-colors cursor-pointer min-h-[240px]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E9F3EC] text-[#166534] flex items-center justify-center mb-3">
                <Upload className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-[#142619]">
                Tap to select a crop or leaf photo
              </p>
              <p className="text-sm text-[#3D5242] mt-1">
                JPEG, PNG, or WebP up to 5 MB. Take the photo in natural daylight.
              </p>
            </label>
          )}
        </div>

        <div className="lg:col-span-6 bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-5">
          <h3 className="text-lg font-bold text-[#142619]">02. Crop Details (Helpful Context)</h3>

          <div className="space-y-2">
            <label htmlFor="disease-crop-name" className="block text-sm font-semibold text-[#142619]">
              Crop Name (Optional)
            </label>
            <input
              id="disease-crop-name"
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="e.g., Tomato, Paddy, Cotton, Chilli, Banana"
              className="w-full px-4 py-3 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534] min-h-[48px]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="disease-notes" className="block text-sm font-semibold text-[#142619]">
              What Symptoms Do You Notice? (Optional)
            </label>
            <textarea
              id="disease-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Yellowing started on lower leaves 4 days ago, tiny insects under leaves..."
              className="w-full px-4 py-3 rounded-xl bg-[#FAFBF7] border border-[#DCE4D5] text-base text-[#142619] placeholder:text-[#5B6F60] focus:outline-none focus:ring-2 focus:ring-[#166534]"
            />
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={loading || !imageBase64}
              className="inline-flex items-center justify-center gap-2.5 flex-1 px-6 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-base transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  <span>Analyzing Leaf Image...</span>
                </>
              ) : (
                <>
                  <ScanLine className="w-5 h-5" aria-hidden="true" />
                  <span>Identify Symptoms</span>
                </>
              )}
            </button>

            {!previewUrl && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#F2F6EE] hover:bg-[#E4EDE0] text-[#142619] font-semibold text-sm transition-colors cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
              >
                <ImageIcon className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                <span>Browse File</span>
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Analysis Result */}
      {analysis && (
        <div className="space-y-5">
          <div className="bg-white border border-[#DCE4D5] rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#DCE4D5]">
              <div>
                <p className="text-xs font-medium text-[#5B6F60]">Visual Screening Summary</p>
                <h3 className="text-2xl font-bold text-[#142619] mt-0.5">
                  {analysis.identifiedCondition}
                </h3>
              </div>
              {renderSeverityIndicator(analysis.severityLevel)}
            </div>

            <p className="text-sm text-[#3D5242] leading-relaxed">{analysis.confidenceNote}</p>

            {!analysis.isPlantOrLeaf ? (
              <div className="p-4 rounded-xl bg-[#FEF9E7] border border-[#EAB308]/35 text-sm text-[#713F12]">
                This photograph does not clearly show a plant or leaf. Please upload a sharp, close-up picture of the affected plant part in daylight.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2.5">
                  <h4 className="text-base font-bold text-[#142619]">Visible Symptoms Observed</h4>
                  <ul className="space-y-2 text-sm text-[#3D5242]">
                    {analysis.visibleSymptoms.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#166534]">0{i + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-base font-bold text-[#142619]">Possible Causes</h4>
                  <ul className="space-y-2 text-sm text-[#3D5242]">
                    {analysis.possibleCauses.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#166534]">0{i + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-base font-bold text-[#142619]">Safe Management Steps</h4>
                  <ul className="space-y-2 text-sm text-[#142619]">
                    {analysis.safeManagementSteps.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono font-semibold text-[#166534]">0{i + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-base font-bold text-[#142619]">Prevention for Next Stage</h4>
                  <ul className="space-y-2 text-sm text-[#3D5242]">
                    {analysis.preventionMethods.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#166534]">0{i + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* KVK / Expert Escalation Box */}
          <div className="bg-[#FEF9E7] border border-[#EAB308]/40 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h4 className="text-base font-bold text-[#142619] inline-flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#854D0E]" aria-hidden="true" />
                <span>
                  {analysis.kvkExpertAdviceRequired
                    ? 'Expert Agricultural Verification Recommended'
                    : 'When to Contact Your Local Agricultural Officer or KVK'}
                </span>
              </h4>
              <p className="text-sm text-[#3D5242] leading-relaxed">{analysis.kvkGuidance}</p>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskExpertChat(
                  `My ${cropName || 'crop'} leaf screening showed possible "${analysis.identifiedCondition}" (${analysis.severityLevel}). What safe preventive practices should I follow while consulting my local KVK?`
                )
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>Discuss in Chat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
