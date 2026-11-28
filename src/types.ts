export type LanguageCode = 'en' | 'kn' | 'hi';

export type SectionId =
  | 'home'
  | 'chat'
  | 'crops'
  | 'weather'
  | 'disease'
  | 'schemes'
  | 'tips'
  | 'about';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  language: LanguageCode;
}

export interface CropRecommendationItem {
  cropName: string;
  suitabilityReason: string;
  idealSoilAndPh: string;
  waterNeed: string;
  duration: string;
  sowingTips: string;
}

export interface CropRecommendationResponse {
  regionSummary: string;
  recommendations: CropRecommendationItem[];
  soilHealthAdvice: string;
  followUpQuestions: string[];
  verificationNote: string;
}

export interface WeatherForecastDay {
  date: string;
  condition: string;
  weatherCode: number;
  tempMaxC: number;
  tempMinC: number;
  rainProbabilityPercent: number;
  precipitationSumMm: number;
  windSpeedMaxKmh: number;
}

export interface WeatherResponse {
  location: {
    name: string;
    region: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  source: string;
  current: {
    time: string;
    temperatureC: number;
    humidityPercent: number;
    windSpeedKmh: number;
    precipitationMm: number;
    rainProbabilityPercent: number;
    condition: string;
    weatherCode: number;
  };
  forecast: WeatherForecastDay[];
  farmingAdvice: string[];
}

export interface DiseaseAnalysisResponse {
  isPlantOrLeaf: boolean;
  identifiedCondition: string;
  severityLevel: 'Healthy' | 'Mild' | 'Moderate' | 'Severe' | 'Unclear' | string;
  confidenceNote: string;
  visibleSymptoms: string[];
  possibleCauses: string[];
  safeManagementSteps: string[];
  preventionMethods: string[];
  kvkExpertAdviceRequired: boolean;
  kvkGuidance: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  shortName: string;
  category: 'Income Support' | 'Crop Insurance' | 'Credit & Loans' | 'Irrigation & Soil' | 'Market & Organic';
  ministry: string;
  summary: string;
  eligibility: string[];
  benefits: string[];
  documentsRequired: string[];
  applicationProcess: string[];
  officialUrl: string;
  officialPortalLabel: string;
}

export type TipCategory =
  | 'Seed Selection'
  | 'Soil Preparation'
  | 'Fertilizer Management'
  | 'Irrigation'
  | 'Pest Control'
  | 'Harvesting'
  | 'Organic Farming';

export interface FarmingTip {
  id: string;
  category: TipCategory;
  title: string;
  seasonNote: string;
  guidance: string;
  actionSteps: string[];
  cautionNote: string;
}
