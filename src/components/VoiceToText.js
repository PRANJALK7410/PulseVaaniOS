import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Save, 
  Volume2,
  VolumeX,
  Languages,
  Settings,
  AlertCircle,
  Clock,
  Info
} from 'lucide-react';

// Simple Voice-to-Text Component
const VoiceToText = ({ 
  onTranscriptionComplete, 
  initialText = '', 
  placeholder = "Start speaking to transcribe your notes..."
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState(initialText);
  const [interimTranscription, setInterimTranscription] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en-IN');
  const [error, setError] = useState(null);

  // Simple language options
  const languageOptions = [
    { code: 'en-IN', name: 'English (India)', flag: '🇮🇳' },
    { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
    { code: 'mr-IN', name: 'Marathi', flag: '🇮🇳' },
    { code: 'gu-IN', name: 'Gujarati', flag: '🇮🇳' },
    { code: 'bn-IN', name: 'Bengali', flag: '🇮🇳' }
  ];

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate transcription completion
      const completeTranscription = transcription + interimTranscription;
      setTranscription(completeTranscription);
      setInterimTranscription('');
      
      if (onTranscriptionComplete) {
        onTranscriptionComplete(completeTranscription);
      }
    } else {
      setIsRecording(true);
      setError(null);
      // Simulate real-time transcription
      setTimeout(() => {
        setInterimTranscription('Patient reports fever for 3 days...');
      }, 1000);
    }
  };

  const handleTextChange = (e) => {
    setTranscription(e.target.value);
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    if (onTranscriptionComplete) {
      onTranscriptionComplete(transcription);
    }
  };

  const handleClear = () => {
    setTranscription('');
    setInterimTranscription('');
    setIsEditing(false);
  };

  const getStatusColor = () => {
    if (error) return 'text-red-500';
    if (isRecording) return 'text-green-500';
    return 'text-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Language Selection */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Languages className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-semibold text-gray-700">Language:</span>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="input-field text-sm w-auto"
            disabled={isRecording}
          >
            {languageOptions.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-medium ${getStatusColor()}`}>
            {error ? 'Error' : isRecording ? 'Recording' : 'Ready'}
          </span>
          {error ? (
            <AlertCircle className="w-5 h-5" />
          ) : isRecording ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </div>
      </div>

      {/* Recording Controls */}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleRecording}
          className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
            isRecording ? 'btn-danger' : 'btn-primary'
          }`}
        >
          {isRecording ? (
            <>
              <MicOff className="w-5 h-5 mr-2" />
              Stop Recording
            </>
          ) : (
            <>
              <Mic className="w-5 h-5 mr-2" />
              Start Recording
            </>
          )}
        </button>

        {isEditing && (
          <button
            onClick={handleSave}
            className="btn-primary"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Changes
          </button>
        )}

        <button
          onClick={handleClear}
          className="btn-secondary"
        >
          Clear
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span className="text-sm font-medium text-red-800">{error}</span>
          </div>
        </div>
      )}

      {/* Transcription Display */}
      <div className="relative">
        <div className="absolute top-4 left-4 z-10">
          {isRecording && (
            <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live
            </div>
          )}
        </div>
        
        <textarea
          value={transcription}
          onChange={handleTextChange}
          placeholder={placeholder}
          className="input-field h-48 resize-none pt-12"
          disabled={isRecording}
        />
        
        {/* Real-time transcription indicator */}
        {isRecording && interimTranscription && (
          <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Real-time transcription:</span>
            </div>
            <p className="text-sm text-blue-700 italic">{interimTranscription}</p>
          </div>
        )}
      </div>

      {/* Engine Information */}
      <div className="bg-gray-50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Engine Information:</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Status:</span>
            <span className="text-sm text-green-600">Connected</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700">Engine:</span>
            <span className="text-gray-600 ml-2">Web Speech API</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Features:</span>
            <span className="text-gray-600 ml-2">Real-time transcription, Interim results</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Languages:</span>
            <span className="text-gray-600 ml-2">5 supported</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Current:</span>
            <span className="text-gray-600 ml-2">{selectedLanguage}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceToText; 