# Voice-to-Text Module Documentation

## Overview

The Voice-to-Text module is a comprehensive speech recognition solution designed specifically for Indian healthcare providers. It supports multiple vernacular languages and uses a plug-in architecture for easy integration with different speech engines.

## Features

### 🎤 **Real-time Speech Recognition**
- Live transcription with interim results
- Continuous recording capability
- Real-time feedback with visual indicators

### 🌍 **Multi-language Support**
- **English (India)** - Primary language
- **Hindi** - Most widely spoken Indian language
- **Marathi** - Maharashtra region
- **Gujarati** - Gujarat region
- **Bengali** - West Bengal region
- **Tamil** - Tamil Nadu region
- **Telugu** - Andhra Pradesh & Telangana
- **Kannada** - Karnataka region
- **Malayalam** - Kerala region
- **Punjabi** - Punjab region

### 🔧 **Plug-in Architecture**
- **Web Speech API** - Browser-native (current)
- **Sarvam AI** - Low-resource language models (future)
- **Google Cloud Speech** - Enterprise-grade (future)

### 🏥 **Healthcare Optimized**
- Medical terminology support
- Auto-language detection
- Tablet-friendly interface
- Offline capability (with Sarvam AI)

## Architecture

### Speech Engine Interface
```javascript
class SpeechEngineInterface {
  async initialize()
  async startRecording()
  async stopRecording()
  async setLanguage(language)
}
```

### Current Implementations

#### 1. Web Speech API Engine
- **Pros**: Browser-native, no API keys, free
- **Cons**: Limited vernacular support, browser dependency
- **Languages**: 10 Indian languages
- **Features**: Real-time, interim results, continuous recording

#### 2. Sarvam AI Engine (Future)
- **Pros**: Advanced vernacular support, offline capability, medical optimization
- **Cons**: Requires API integration, network dependency
- **Languages**: 12+ Indian languages including Sanskrit
- **Features**: Accent recognition, custom domain training

## Usage

### Basic Implementation
```javascript
import VoiceToText from './VoiceToText';

<VoiceToText
  onTranscriptionComplete={(text) => console.log(text)}
  initialText=""
  placeholder="Start speaking..."
  engineType="web-speech"
/>
```

### Advanced Configuration
```javascript
<VoiceToText
  onTranscriptionComplete={handleTranscription}
  initialText={existingNotes}
  placeholder="Dictate your consultation notes..."
  engineType="sarvam-ai" // When available
/>
```

## Configuration

### Speech Engines (`src/config/speechEngines.js`)

```javascript
export const SPEECH_ENGINES = {
  'web-speech': {
    name: 'Web Speech API',
    supported: true,
    languages: [...],
    features: [...],
    limitations: [...]
  },
  'sarvam-ai': {
    name: 'Sarvam AI',
    supported: false, // Will be true when integrated
    languages: [...],
    features: [...],
    limitations: [...]
  }
};
```

### Language Detection
```javascript
export const detectLanguage = (text) => {
  // Detects Indian vernacular languages based on character sets
  const devanagariPattern = /[\u0900-\u097F]/;
  // ... other patterns
};
```

## Integration with Doctor Console

The Voice-to-Text module is seamlessly integrated into the Doctor Console:

1. **Auto-fill Consultation Notes**: Transcribed text automatically populates the consultation notes
2. **Language Auto-detection**: Detects language from existing text
3. **Real-time Feedback**: Shows live transcription status
4. **Manual Editing**: Allows doctors to edit transcribed text

## Future Enhancements

### Sarvam AI Integration
```javascript
// Future implementation
class SarvamAIEngine extends SpeechEngineInterface {
  async initialize() {
    // Initialize Sarvam AI client
    this.client = new SarvamAIClient({
      apiKey: process.env.SARVAM_AI_KEY,
      model: 'medical-vernacular-v1'
    });
  }

  async startRecording() {
    // Start streaming audio to Sarvam AI
    this.stream = await this.client.startStreaming({
      language: this.currentLanguage,
      medicalDomain: true
    });
  }
}
```

### Medical Terminology Support
```javascript
export const MEDICAL_TERMS = {
  'hi-IN': {
    'fever': 'बुखार',
    'cough': 'खांसी',
    'headache': 'सिरदर्द',
    // ... more terms
  },
  'mr-IN': {
    'fever': 'ताप',
    'cough': 'खोकला',
    // ... more terms
  }
};
```

## Browser Compatibility

### Web Speech API Support
- ✅ Chrome/Chromium (v25+)
- ✅ Edge (v79+)
- ✅ Safari (v14.1+)
- ❌ Firefox (limited support)

### Fallback Strategy
1. Try Web Speech API
2. If not supported, show error message
3. Provide manual text input option
4. Future: Fallback to Sarvam AI

## Performance Optimization

### Memory Management
- Clean up speech recognition instances
- Dispose of audio streams properly
- Clear interim results when stopping

### Network Optimization
- Cache language models (future)
- Compress audio streams (future)
- Implement retry logic for network failures

## Security Considerations

### Privacy
- Audio processing happens locally (Web Speech API)
- No audio data stored permanently
- Optional encryption for Sarvam AI integration

### Permissions
- Microphone access required
- HTTPS required for Web Speech API
- User consent for audio recording

## Testing

### Manual Testing
1. Test with different Indian accents
2. Verify language switching
3. Test offline scenarios
4. Validate medical terminology

### Automated Testing
```javascript
describe('VoiceToText', () => {
  it('should initialize Web Speech API', async () => {
    // Test initialization
  });

  it('should handle language switching', async () => {
    // Test language changes
  });

  it('should transcribe speech correctly', async () => {
    // Test transcription accuracy
  });
});
```

## Troubleshooting

### Common Issues

1. **"Speech recognition not supported"**
   - Use HTTPS
   - Check browser compatibility
   - Enable microphone permissions

2. **"Failed to start recording"**
   - Check microphone access
   - Verify browser permissions
   - Try refreshing the page

3. **Poor transcription accuracy**
   - Speak clearly and slowly
   - Reduce background noise
   - Check language selection

### Debug Mode
```javascript
// Enable debug logging
const DEBUG_MODE = process.env.NODE_ENV === 'development';

if (DEBUG_MODE) {
  console.log('Speech engine:', currentEngine);
  console.log('Language:', selectedLanguage);
  console.log('Transcription:', transcription);
}
```

## Deployment Considerations

### Production Setup
1. Enable HTTPS (required for Web Speech API)
2. Configure CORS for Sarvam AI integration
3. Set up environment variables
4. Implement error monitoring

### Environment Variables
```bash
# For Sarvam AI integration (future)
SARVAM_AI_KEY=your_api_key
SARVAM_AI_ENDPOINT=https://api.sarvam.ai
SARVAM_AI_MODEL=medical-vernacular-v1
```

## Contributing

### Adding New Speech Engines
1. Extend `SpeechEngineInterface`
2. Implement required methods
3. Add configuration to `speechEngines.js`
4. Update documentation

### Adding New Languages
1. Add language code to engine configuration
2. Include flag emoji and display name
3. Test with native speakers
4. Update medical terminology mapping

---

**Built for Indian healthcare providers with ❤️** 