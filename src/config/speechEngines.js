// Speech Engine Configuration
export const SPEECH_ENGINES = {
  'web-speech': {
    name: 'Web Speech API',
    description: 'Browser-native speech recognition',
    supported: true,
    languages: [
      { code: 'en-IN', name: 'English (India)', flag: '🇮🇳' },
      { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
      { code: 'mr-IN', name: 'Marathi', flag: '🇮🇳' },
      { code: 'gu-IN', name: 'Gujarati', flag: '🇮🇳' },
      { code: 'bn-IN', name: 'Bengali', flag: '🇮🇳' },
      { code: 'ta-IN', name: 'Tamil', flag: '🇮🇳' },
      { code: 'te-IN', name: 'Telugu', flag: '🇮🇳' },
      { code: 'kn-IN', name: 'Kannada', flag: '🇮🇳' },
      { code: 'ml-IN', name: 'Malayalam', flag: '🇮🇳' },
      { code: 'pa-IN', name: 'Punjabi', flag: '🇮🇳' }
    ],
    features: ['Real-time transcription', 'Interim results', 'Continuous recording'],
    limitations: ['Limited vernacular language support', 'Browser dependency']
  },
  'sarvam-ai': {
    name: 'Sarvam AI',
    description: 'Low-resource language models for Indian languages',
    supported: false, // Will be true when integrated
    languages: [
      { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
      { code: 'mr-IN', name: 'Marathi', flag: '🇮🇳' },
      { code: 'gu-IN', name: 'Gujarati', flag: '🇮🇳' },
      { code: 'bn-IN', name: 'Bengali', flag: '🇮🇳' },
      { code: 'ta-IN', name: 'Tamil', flag: '🇮🇳' },
      { code: 'te-IN', name: 'Telugu', flag: '🇮🇳' },
      { code: 'kn-IN', name: 'Kannada', flag: '🇮🇳' },
      { code: 'ml-IN', name: 'Malayalam', flag: '🇮🇳' },
      { code: 'pa-IN', name: 'Punjabi', flag: '🇮🇳' },
      { code: 'or-IN', name: 'Odia', flag: '🇮🇳' },
      { code: 'as-IN', name: 'Assamese', flag: '🇮🇳' },
      { code: 'sa-IN', name: 'Sanskrit', flag: '🇮🇳' }
    ],
    features: [
      'Advanced vernacular language support',
      'Accent recognition',
      'Medical terminology optimization',
      'Offline capability',
      'Custom domain training'
    ],
    limitations: ['Requires API integration', 'Network dependency']
  },
  'google-cloud': {
    name: 'Google Cloud Speech-to-Text',
    description: 'Enterprise-grade speech recognition',
    supported: false,
    languages: [
      { code: 'en-IN', name: 'English (India)', flag: '🇮🇳' },
      { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
      { code: 'bn-IN', name: 'Bengali', flag: '🇮🇳' },
      { code: 'ta-IN', name: 'Tamil', flag: '🇮🇳' },
      { code: 'te-IN', name: 'Telugu', flag: '🇮🇳' }
    ],
    features: ['High accuracy', 'Medical domain models', 'Real-time streaming'],
    limitations: ['Paid service', 'Internet required', 'Limited vernacular support']
  }
};

// Default engine configuration
export const DEFAULT_ENGINE = 'web-speech';

// Engine selection based on environment
export const getRecommendedEngine = () => {
  // In production, prioritize Sarvam AI for better vernacular support
  if (process.env.NODE_ENV === 'production' && SPEECH_ENGINES['sarvam-ai'].supported) {
    return 'sarvam-ai';
  }
  return DEFAULT_ENGINE;
};

// Language detection for Indian vernacular languages
export const detectLanguage = (text) => {
  // Simple language detection based on character sets
  const devanagariPattern = /[\u0900-\u097F]/;
  const tamilPattern = /[\u0B80-\u0BFF]/;
  const teluguPattern = /[\u0C00-\u0C7F]/;
  const bengaliPattern = /[\u0980-\u09FF]/;
  const gujaratiPattern = /[\u0A80-\u0AFF]/;
  const kannadaPattern = /[\u0C80-\u0CFF]/;
  const malayalamPattern = /[\u0D00-\u0D7F]/;
  const punjabiPattern = /[\u0A00-\u0A7F]/;

  if (devanagariPattern.test(text)) {
    // Could be Hindi, Marathi, Sanskrit, etc.
    return 'hi-IN';
  } else if (tamilPattern.test(text)) {
    return 'ta-IN';
  } else if (teluguPattern.test(text)) {
    return 'te-IN';
  } else if (bengaliPattern.test(text)) {
    return 'bn-IN';
  } else if (gujaratiPattern.test(text)) {
    return 'gu-IN';
  } else if (kannadaPattern.test(text)) {
    return 'kn-IN';
  } else if (malayalamPattern.test(text)) {
    return 'ml-IN';
  } else if (punjabiPattern.test(text)) {
    return 'pa-IN';
  }
  
  return 'en-IN'; // Default to English
};

// Medical terminology mapping for different languages
export const MEDICAL_TERMS = {
  'en-IN': {
    'fever': 'fever',
    'cough': 'cough',
    'headache': 'headache',
    'pain': 'pain',
    'medicine': 'medicine',
    'tablet': 'tablet',
    'dose': 'dose'
  },
  'hi-IN': {
    'fever': 'बुखार',
    'cough': 'खांसी',
    'headache': 'सिरदर्द',
    'pain': 'दर्द',
    'medicine': 'दवा',
    'tablet': 'गोली',
    'dose': 'खुराक'
  },
  'mr-IN': {
    'fever': 'ताप',
    'cough': 'खोकला',
    'headache': 'डोकेदुखी',
    'pain': 'वेदना',
    'medicine': 'औषध',
    'tablet': 'गोळी',
    'dose': 'डोस'
  }
}; 