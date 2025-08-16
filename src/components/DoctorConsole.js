import React, { useState } from 'react';
import { 
  Save, 
  User, 
  Clock, 
  FileText,
  Plus,
  Search,
  Heart,
  Activity,
  AlertCircle,
  Volume2
} from 'lucide-react';
import VoiceToText from './VoiceToText';

const DoctorConsole = () => {
  const [currentPatient, setCurrentPatient] = useState(null);
  const [consultationNotes, setConsultationNotes] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [prescription, setPrescription] = useState('');
  const [voiceTranscription, setVoiceTranscription] = useState('');

  // Dummy patient data
  const patients = [
    {
      id: 1,
      name: 'Tanmay Madavi',
      age: 45,
      gender: 'Male',
      phone: '+91 98765 43210',
      lastVisit: '2024-01-15',
      symptoms: 'Fever, cough, body ache',
      status: 'waiting',
      priority: 'medium'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
      phone: '+91 98765 43211',
      lastVisit: '2024-01-10',
      symptoms: 'Headache, dizziness',
      status: 'in-consultation',
      priority: 'high'
    },
    {
      id: 3,
      name: 'Amit Patel',
      age: 28,
      gender: 'Male',
      phone: '+91 98765 43212',
      lastVisit: '2024-01-12',
      symptoms: 'Stomach pain, nausea',
      status: 'completed',
      priority: 'low'
    }
  ];

  const startConsultation = (patient) => {
    setCurrentPatient(patient);
    setConsultationNotes('');
    setSymptoms(patient.symptoms);
    setPrescription('');
    setVoiceTranscription('');
  };

  const handleVoiceTranscription = (transcription) => {
    setVoiceTranscription(transcription);
    // Auto-fill consultation notes with voice transcription
    setConsultationNotes(transcription);
  };

  const saveConsultation = () => {
    // Simulate saving consultation
    alert('Consultation saved successfully!');
    setCurrentPatient(null);
    setConsultationNotes('');
    setSymptoms('');
    setPrescription('');
    setVoiceTranscription('');
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'waiting':
        return 'status-waiting';
      case 'in-consultation':
        return 'status-consultation';
      case 'completed':
        return 'status-completed';
      default:
        return 'status-waiting';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'medium':
        return <Activity className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <Heart className="w-4 h-4 text-green-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Doctor Console</h1>
        <p className="text-lg text-gray-600">Manage consultations and patient records</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Patient Queue */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-gray-900">Patient Queue</h2>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    className="input-field pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className={`card-hover cursor-pointer ${
                    currentPatient?.id === patient.id
                      ? 'ring-2 ring-primary-500 bg-gradient-to-r from-primary-50 to-primary-100'
                      : ''
                  }`}
                  onClick={() => startConsultation(patient)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{patient.name}</h3>
                        <p className="text-sm text-gray-500">
                          {patient.age} years • {patient.gender}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">{patient.symptoms}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getPriorityIcon(patient.priority)}
                      <span className={`status-badge ${getStatusClass(patient.status)}`}>
                        {patient.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Consultation Area */}
        <div className="lg:col-span-2">
          {currentPatient ? (
            <div className="space-y-6">
              {/* Patient Info */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-900">
                        Consultation - {currentPatient.name}
                      </h2>
                      <p className="text-gray-600">Patient ID: {currentPatient.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-500">Started at 2:30 PM</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <span className="font-semibold text-gray-700">Age:</span> {currentPatient.age} years
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <span className="font-semibold text-gray-700">Gender:</span> {currentPatient.gender}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <span className="font-semibold text-gray-700">Phone:</span> {currentPatient.phone}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <span className="font-semibold text-gray-700">Last Visit:</span> {currentPatient.lastVisit}
                  </div>
                </div>
              </div>

              {/* Voice-to-Text Module */}
              <div className="card">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Volume2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Voice-to-Text Notes</h3>
                </div>
                
                <VoiceToText
                  onTranscriptionComplete={handleVoiceTranscription}
                  initialText={voiceTranscription}
                  placeholder="Start speaking to transcribe your consultation notes..."
                  engineType="web-speech"
                />
              </div>

              {/* Consultation Notes */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Consultation Notes</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Symptoms
                    </label>
                    <textarea
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      className="input-field h-24"
                      placeholder="Enter patient symptoms..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Prescription
                    </label>
                    <textarea
                      value={prescription}
                      onChange={(e) => setPrescription(e.target.value)}
                      className="input-field h-32"
                      placeholder="Enter prescription details..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Additional Notes
                    </label>
                    <textarea
                      value={consultationNotes}
                      onChange={(e) => setConsultationNotes(e.target.value)}
                      className="input-field h-24"
                      placeholder="Enter additional consultation notes..."
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setCurrentPatient(null)}
                  className="btn-secondary"
                >
                  End Consultation
                </button>
                <div className="flex items-center space-x-4">
                  <button className="btn-secondary">
                    <FileText className="w-5 h-5 mr-2" />
                    View History
                  </button>
                  <button
                    onClick={saveConsultation}
                    className="btn-primary"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Save Consultation
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <User className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  No Active Consultation
                </h3>
                <p className="text-gray-500 mb-8 text-lg">
                  Select a patient from the queue to start a consultation
                </p>
                <button className="btn-primary">
                  <Plus className="w-5 h-5 mr-2" />
                  Add New Patient
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorConsole; 