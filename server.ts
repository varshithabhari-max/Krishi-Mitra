import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/jpg']);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.');
    (err as Error & { statusCode?: number }).statusCode = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageLabel(lang: unknown): 'English' | 'Kannada' | 'Hindi' {
  if (lang === 'kn') return 'Kannada';
  if (lang === 'hi') return 'Hindi';
  return 'English';
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const msg = error instanceof Error ? error.message : String(error);
  const statusCode = (error as { statusCode?: number; status?: number })?.statusCode ||
    (error as { status?: number })?.status;

  if (msg.includes('GEMINI_API_KEY is not configured')) {
    return { status: 500, message: msg };
  }
  if (msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID') || statusCode === 403 || statusCode === 400) {
    return {
      status: 400,
      message: 'The Gemini API key could not be verified. Please check your key in the Settings > Secrets panel.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || statusCode === 429) {
    return {
      status: 429,
      message: 'API request quota reached. Please wait a moment and try again, or check your quota in Settings > Secrets.',
    };
  }
  if (msg.includes('NOT_FOUND') || statusCode === 404) {
    return {
      status: 404,
      message: 'The requested AI model was unavailable. Please try again.',
    };
  }
  return {
    status: 500,
    message: 'Unable to complete the request right now. Please try again shortly.',
  };
}

function weatherCodeToDescription(code: number): string {
  const map: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return map[code] ?? 'Variable conditions';
}

function buildRuleBasedWeatherAdvice(params: {
  temp: number;
  humidity: number;
  rainProb: number;
  windSpeed: number;
  lang: string;
}): string[] {
  const { temp, humidity, rainProb, windSpeed, lang } = params;
  const advice: string[] = [];

  if (rainProb >= 60) {
    advice.push(
      lang === 'kn'
        ? 'ಮಳೆ ಬರುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚಿರುವುದರಿಂದ ಇಂದು ಕೀಟನಾಶಕ ಅಥವಾ ರಸಗೊಬ್ಬರ ಸಿಂಪಡಣೆಯನ್ನು ಮುಂದೂಡಿ ಮತ್ತು ಹೊಲದ ನೀರು ಹರಿದುಹೋಗುವ ಕಾಲುವೆಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ.'
        : lang === 'hi'
        ? 'बारिश की अधिक संभावना के कारण आज छिड़काव या उर्वरक डालने से बचें और खेत में जल निकासी की व्यवस्था जांच लें।'
        : 'High rain probability ahead: postpone foliar sprays or top-dress fertilizer application and ensure field drainage channels are clear.'
    );
  } else if (temp >= 34 && rainProb < 30) {
    advice.push(
      lang === 'kn'
        ? 'ತಾಪಮಾನ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಬೆಳಿಗ್ಗೆ ಬೇಗ ಅಥವಾ ಸಂಜೆ ವೇಳೆಯಲ್ಲಿ ನೀರು ಹಾಯಿಸಿ, ಮಣ್ಣಿನ ತೇವಾಂಶ ಉಳಿಸಲು ಹಸಿರು ಹೊದಿಕೆ (ಮಲ್ಚಿಂಗ್) ಬಳಸಿ.'
        : lang === 'hi'
        ? 'अधिक तापमान को देखते हुए सिंचाई सुबह जल्दी या शाम के समय करें और नमी बचाने के लिए पलवार (मल्चिंग) का उपयोग करें।'
        : 'Warm temperatures with low rain chance: irrigate early morning or late evening to reduce evaporation, and apply organic mulch where possible.'
    );
  } else {
    advice.push(
      lang === 'kn'
        ? 'ಪ್ರಸ್ತುತ ಹವಾಮಾನವು ನಿಯಮಿತ ಬೆಳೆ ನಿರ್ವಹಣೆ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲನೆಗೆ ಅನುಕೂಲಕರವಾಗಿದೆ.'
        : lang === 'hi'
        ? 'वर्तमान मौसम सामान्य कृषि कार्यों, निराई-गुड़ाई और मिट्टी की नमी की जांच के लिए अनुकूल है।'
        : 'Conditions are suitable for routine field inspection, weeding, and checking root-zone soil moisture before scheduling irrigation.'
    );
  }

  if (windSpeed >= 18) {
    advice.push(
      lang === 'kn'
        ? 'ಗಾಳಿಯ ವೇಗ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಸಿಂಪಡಣೆ ಮಾಡುವುದು ಸುರಕ್ಷಿತವಲ್ಲ; ಗಾಳಿ ಕಡಿಮೆಯಾದಾಗ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ.'
        : lang === 'hi'
        ? 'तेज़ हवा के कारण कीटनाशक या पोषक तत्वों का छिड़काव टालें ताकि दवा बहकर बर्बाद न हो।'
        : 'Moderate-to-high winds detected: avoid pesticide or micronutrient spraying until wind drops below 15 km/h to prevent drift.'
    );
  } else {
    advice.push(
      lang === 'kn'
        ? 'ಗಾಳಿಯ ವೇಗ ಮಿತವಾಗಿರುವುದರಿಂದ ಅಗತ್ಯವಿದ್ದರೆ ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಸಮಯದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಸಿಂಪಡಣೆ ಮಾಡಬಹುದು.'
        : lang === 'hi'
        ? 'हवा की गति सामान्य है, आवश्यकता होने पर सुबह या शाम के शांत समय में सुरक्षित छिड़काव किया जा सकता है।'
        : 'Wind speed is calm enough for targeted spraying during cool morning or evening hours if pest thresholds require it.'
    );
  }

  if (humidity >= 80) {
    advice.push(
      lang === 'kn'
        ? 'ತೇವಾಂಶ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಶಿಲೀಂಧ್ರ ರೋಗಗಳ (ಎಲೆ ಚುಕ್ಕೆ, ಬೂದು ರೋಗ) ಲಕ್ಷಣಗಳಿಗಾಗಿ ಎಲೆಗಳನ್ನು ಗಮನಿಸಿ.'
        : lang === 'hi'
        ? 'अधिक नमी (आर्द्रता) के कारण पत्तियों पर फफूंद जनित रोगों के लक्षणों की नियमित जांच करें।'
        : 'High relative humidity increases fungal disease risk: inspect lower leaves closely for early spots, blight, or powdery mildew.'
    );
  }

  return advice;
}

// 1. AI Farmer Chatbot Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, language, location } = req.body ?? {};
    if (typeof message !== 'string' || message.trim().length === 0) {
      res.status(400).json({ error: 'Please enter a valid farming question.' });
      return;
    }
    if (message.length > 2000) {
      res.status(400).json({ error: 'Message is too long. Please keep it under 2000 characters.' });
      return;
    }

    const langLabel = getLanguageLabel(language);
    const safeHistory = Array.isArray(history)
      ? history
          .slice(-10)
          .filter(
            (item): item is { role: 'user' | 'model'; text: string } =>
              item &&
              (item.role === 'user' || item.role === 'model') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
      : [];

    const locationNote =
      typeof location === 'string' && location.trim().length > 0
        ? `Farmer's mentioned location/region: ${location.trim().slice(0, 100)}.`
        : 'No specific location provided yet.';

    const systemInstruction = `You are "Krishi Mitra", a warm, friendly, trustworthy agricultural assistant designed specifically for Indian farmers, including farmers with limited technical background.

Language Rule:
- Reply clearly in ${langLabel}. If ${langLabel} is Kannada, use natural, easy-to-read Kannada script (ಕನ್ನಡ). If ${langLabel} is Hindi, use natural, easy-to-read Devanagari Hindi (हिन्दी). If the farmer explicitly writes in another of these three languages, respond clearly in that language while keeping terms simple.

Core Guidance Rules:
1. Keep language simple, practical, respectful, and easy to understand. Use short numbered steps or clear bullet points for step-by-step farming guidance.
2. Focus on Indian agricultural conditions, Indian cropping seasons (Kharif, Rabi, Zaid), Indian soil types (Black/Regur, Red, Alluvial, Laterite, Sandy/Loamy), and common Indian crops.
3. Ask polite follow-up questions whenever key farming details are missing (such as district/state, soil type, irrigation source, or current season) so you can tailor advice accurately.
4. Clearly distinguish general educational information from location-specific or soil-test-verified recommendations.
5. NEVER invent or fabricate live weather forecasts, market mandi prices, or fictional government scheme rules/amounts. For live weather, direct the farmer to check the Weather Updates tab; for verified schemes, refer to official portals or the Government Schemes tab.
6. For serious crop diseases, severe pest outbreaks, or chemical pesticide/fertilizer dosages, always recommend consulting the local Agricultural Officer or nearest Krishi Vigyan Kendra (KVK) for field-verified guidance.
${locationNote}`;

    const ai = getGeminiClient();
    const contents = [
      ...safeHistory.map((item) => ({
        role: item.role,
        parts: [{ text: item.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: message.trim() }],
      },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Received an empty response from the assistant. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (error) {
    const formatted = formatGeminiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 2. Crop Recommendation Endpoint
app.post('/api/recommend-crops', async (req, res) => {
  try {
    const { location, soilType, soilPh, waterAvailability, season, language } = req.body ?? {};

    if (typeof location !== 'string' || location.trim().length < 2) {
      res.status(400).json({ error: 'Please enter your village, town, district, or state.' });
      return;
    }
    if (typeof soilType !== 'string' || soilType.trim().length === 0) {
      res.status(400).json({ error: 'Please select a soil type.' });
      return;
    }
    if (typeof waterAvailability !== 'string' || waterAvailability.trim().length === 0) {
      res.status(400).json({ error: 'Please select available water conditions.' });
      return;
    }
    if (typeof season !== 'string' || season.trim().length === 0) {
      res.status(400).json({ error: 'Please select a cropping season.' });
      return;
    }

    const langLabel = getLanguageLabel(language);
    const phText = typeof soilPh === 'string' && soilPh.trim() ? soilPh.trim().slice(0, 20) : 'Not provided (unknown)';

    const prompt = `Provide practical, Indian-agriculture-grounded crop recommendations for a farmer with these exact conditions:
- Location: ${location.trim().slice(0, 120)}
- Soil Type: ${soilType.trim().slice(0, 60)}
- Soil pH: ${phText}
- Water Availability: ${waterAvailability.trim().slice(0, 80)}
- Cropping Season: ${season.trim().slice(0, 60)}

Respond in ${langLabel}. Recommend 3 to 4 suitable crops. Explain clearly why each crop fits this exact soil, water, season, and region. Clearly distinguish general agronomic suitability from local soil-test-verified recommendations, and include practical follow-up questions if pH or irrigation specifics would improve precision.`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: `You are Krishi Mitra, an Indian agronomy advisor. Give accurate, practical crop recommendations strictly grounded in Indian agricultural zones, soil science, and seasonal water needs. Respond in ${langLabel}. Never fabricate fake yield guarantees.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            regionSummary: { type: Type.STRING, description: 'Brief context about the location, soil, and season.' },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  cropName: { type: Type.STRING },
                  suitabilityReason: { type: Type.STRING },
                  idealSoilAndPh: { type: Type.STRING },
                  waterNeed: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  sowingTips: { type: Type.STRING },
                },
                required: ['cropName', 'suitabilityReason', 'idealSoilAndPh', 'waterNeed', 'duration', 'sowingTips'],
              },
            },
            soilHealthAdvice: { type: Type.STRING },
            followUpQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            verificationNote: { type: Type.STRING },
          },
          required: ['regionSummary', 'recommendations', 'soilHealthAdvice', 'followUpQuestions', 'verificationNote'],
        },
      },
    });

    const raw = response.text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Unable to generate crop recommendations right now.' });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (error) {
    const formatted = formatGeminiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 3. Real Weather API Endpoint (Open-Meteo Geocoding + Forecast)
app.get('/api/weather', async (req, res) => {
  try {
    const rawQuery = typeof req.query.query === 'string' ? req.query.query.trim() : '';
    const lang = typeof req.query.lang === 'string' ? req.query.lang : 'en';

    if (rawQuery.length < 2 || rawQuery.length > 100) {
      res.status(400).json({ error: 'Please enter a valid village, town, or district name.' });
      return;
    }

    // Search Open-Meteo Geocoding API (try full query first, then city-only before comma if needed)
    const searchCandidates = [rawQuery];
    if (rawQuery.includes(',')) {
      const firstPart = rawQuery.split(',')[0].trim();
      if (firstPart.length >= 2) searchCandidates.push(firstPart);
    }

    let matchedPlace: {
      name: string;
      admin1?: string;
      country?: string;
      country_code?: string;
      latitude: number;
      longitude: number;
    } | null = null;

    for (const candidate of searchCandidates) {
      const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
      geoUrl.searchParams.set('name', candidate);
      geoUrl.searchParams.set('count', '8');
      geoUrl.searchParams.set('language', 'en');
      geoUrl.searchParams.set('format', 'json');

      const geoRes = await fetch(geoUrl.toString());
      if (!geoRes.ok) {
        throw new Error(`Weather geocoding service returned status ${geoRes.status}`);
      }
      const geoData = (await geoRes.json()) as {
        results?: Array<{
          name: string;
          admin1?: string;
          country?: string;
          country_code?: string;
          latitude: number;
          longitude: number;
        }>;
      };

      if (geoData.results && geoData.results.length > 0) {
        const indianMatch = geoData.results.find((r) => r.country_code === 'IN');
        matchedPlace = indianMatch ?? geoData.results[0];
        break;
      }
    }

    if (!matchedPlace) {
      res.status(404).json({
        error: `No location matched "${rawQuery}". Try entering a nearby town or district name (for example, Mysuru, Pune, Karnal, or Nashik).`,
      });
      return;
    }

    const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
    forecastUrl.searchParams.set('latitude', String(matchedPlace.latitude));
    forecastUrl.searchParams.set('longitude', String(matchedPlace.longitude));
    forecastUrl.searchParams.set(
      'current',
      'temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m'
    );
    forecastUrl.searchParams.set(
      'daily',
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max'
    );
    forecastUrl.searchParams.set('hourly', 'precipitation_probability');
    forecastUrl.searchParams.set('forecast_days', '5');
    forecastUrl.searchParams.set('timezone', 'auto');

    const weatherRes = await fetch(forecastUrl.toString());
    if (!weatherRes.ok) {
      throw new Error(`Weather forecast service returned status ${weatherRes.status}`);
    }

    const weatherData = (await weatherRes.json()) as {
      timezone?: string;
      current: {
        time: string;
        temperature_2m: number;
        relative_humidity_2m: number;
        precipitation: number;
        weather_code: number;
        wind_speed_10m: number;
      };
      hourly?: {
        precipitation_probability?: number[];
      };
      daily: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        precipitation_probability_max: number[];
        precipitation_sum: number[];
        wind_speed_10m_max: number[];
      };
    };

    const currentRainProb =
      weatherData.hourly?.precipitation_probability?.[0] ??
      weatherData.daily.precipitation_probability_max?.[0] ??
      0;

    const current = {
      time: weatherData.current.time,
      temperatureC: weatherData.current.temperature_2m,
      humidityPercent: weatherData.current.relative_humidity_2m,
      windSpeedKmh: weatherData.current.wind_speed_10m,
      precipitationMm: weatherData.current.precipitation,
      rainProbabilityPercent: currentRainProb,
      condition: weatherCodeToDescription(weatherData.current.weather_code),
      weatherCode: weatherData.current.weather_code,
    };

    const forecast = weatherData.daily.time.map((dateStr, idx) => ({
      date: dateStr,
      condition: weatherCodeToDescription(weatherData.daily.weather_code[idx] ?? 0),
      weatherCode: weatherData.daily.weather_code[idx] ?? 0,
      tempMaxC: weatherData.daily.temperature_2m_max[idx],
      tempMinC: weatherData.daily.temperature_2m_min[idx],
      rainProbabilityPercent: weatherData.daily.precipitation_probability_max[idx] ?? 0,
      precipitationSumMm: weatherData.daily.precipitation_sum[idx] ?? 0,
      windSpeedMaxKmh: weatherData.daily.wind_speed_10m_max[idx] ?? 0,
    }));

    // Generate farming advice grounded strictly in these real readings
    let farmingAdvice = buildRuleBasedWeatherAdvice({
      temp: current.temperatureC,
      humidity: current.humidityPercent,
      rainProb: current.rainProbabilityPercent,
      windSpeed: current.windSpeedKmh,
      lang,
    });

    try {
      if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
        const ai = getGeminiClient();
        const langLabel = getLanguageLabel(lang);
        const aiRes = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Based strictly on these LIVE weather readings for ${matchedPlace.name}, ${matchedPlace.admin1 || ''}, ${matchedPlace.country || ''}:
- Current Temp: ${current.temperatureC}°C, Condition: ${current.condition}
- Humidity: ${current.humidityPercent}%
- Wind Speed: ${current.windSpeedKmh} km/h
- Current Rain Probability: ${current.rainProbabilityPercent}%
- Next 3 days max rain probabilities: ${forecast.slice(0, 3).map((d) => `${d.date}: ${d.rainProbabilityPercent}% (${d.tempMinC}-${d.tempMaxC}°C)`).join('; ')}

Give 3 concise, practical farming action points in ${langLabel} covering irrigation, spraying safety, and crop/harvest protection. Do not invent any weather figures outside what is listed above.`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                tips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ['tips'],
            },
          },
        });
        const parsed = JSON.parse((aiRes.text ?? '{}').trim()) as { tips?: string[] };
        if (Array.isArray(parsed.tips) && parsed.tips.length > 0) {
          farmingAdvice = parsed.tips.slice(0, 4);
        }
      }
    } catch {
      // Fall back cleanly to deterministic threshold advice based on the live Open-Meteo metrics
    }

    res.json({
      location: {
        name: matchedPlace.name,
        region: matchedPlace.admin1 || '',
        country: matchedPlace.country || '',
        latitude: matchedPlace.latitude,
        longitude: matchedPlace.longitude,
      },
      source: 'Open-Meteo Live Meteorological API',
      current,
      forecast,
      farmingAdvice,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unable to fetch live weather data right now.';
    res.status(502).json({ error: msg });
  }
});

// 4. Crop Disease & Pest Image Analysis Endpoint
app.post('/api/analyze-disease', async (req, res) => {
  try {
    const { imageBase64, mimeType, cropName, notes, language } = req.body ?? {};

    if (typeof imageBase64 !== 'string' || imageBase64.length < 100) {
      res.status(400).json({ error: 'Please upload a clear crop or leaf photograph.' });
      return;
    }
    if (typeof mimeType !== 'string' || !ALLOWED_IMAGE_MIMES.has(mimeType.toLowerCase())) {
      res.status(400).json({ error: 'Unsupported image format. Please upload a JPEG, PNG, or WebP photograph.' });
      return;
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    if (cleanBase64.length > 8 * 1024 * 1024) {
      res.status(400).json({ error: 'Image is too large. Please upload a photo smaller than 5 MB.' });
      return;
    }

    const langLabel = getLanguageLabel(language);
    const cropContext = typeof cropName === 'string' && cropName.trim() ? cropName.trim().slice(0, 80) : 'Not specified';
    const farmerNotes = typeof notes === 'string' && notes.trim() ? notes.trim().slice(0, 400) : 'None provided';

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType.toLowerCase() === 'image/jpg' ? 'image/jpeg' : mimeType.toLowerCase(),
              data: cleanBase64,
            },
          },
          {
            text: `Analyze this uploaded photograph for crop disease or pest damage.
Farmer-reported crop name: ${cropContext}
Additional farmer notes: ${farmerNotes}

Respond in ${langLabel}.
Instructions:
1. First verify whether the photo actually shows a plant, crop, or leaf. If it is not a plant/leaf or is too blurry to tell, set isPlantOrLeaf to false and explain politely what is needed.
2. Describe the visible symptoms honestly without guessing details that are not visible.
3. Identify the most likely possible disease, nutrient deficiency, or pest damage (clearly noting it as an AI visual screening, not a confirmed laboratory test).
4. Suggest safe, step-by-step management and prevention methods suitable for Indian farming conditions (prioritizing field sanitation, cultural practices, organic/biocontrol options, and safe precautions before any chemical inputs).
5. Clearly indicate when expert advice from a local Agricultural Officer or Krishi Vigyan Kendra (KVK) is required, especially for severe infections or before applying chemical sprays.`,
          },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isPlantOrLeaf: { type: Type.BOOLEAN },
            identifiedCondition: { type: Type.STRING },
            severityLevel: { type: Type.STRING, description: 'One of: Healthy, Mild, Moderate, Severe, Unclear' },
            confidenceNote: { type: Type.STRING },
            visibleSymptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
            possibleCauses: { type: Type.ARRAY, items: { type: Type.STRING } },
            safeManagementSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            preventionMethods: { type: Type.ARRAY, items: { type: Type.STRING } },
            kvkExpertAdviceRequired: { type: Type.BOOLEAN },
            kvkGuidance: { type: Type.STRING },
          },
          required: [
            'isPlantOrLeaf',
            'identifiedCondition',
            'severityLevel',
            'confidenceNote',
            'visibleSymptoms',
            'possibleCauses',
            'safeManagementSteps',
            'preventionMethods',
            'kvkExpertAdviceRequired',
            'kvkGuidance',
          ],
        },
      },
    });

    const raw = response.text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Unable to analyze the image right now. Please try again.' });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (error) {
    const formatted = formatGeminiError(error);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Krishi Mitra server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
