import React, { useState } from 'react';
import { 
  Plus, 
  Clock, 
  User, 
  Phone, 
  Calendar, 
  Search,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Users,
  TrendingUp,
  Activity
} from 'lucide-react';

const ReceptionDashboard = () => {
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    address: '',
    appointmentType: 'walk-in'
  });

  // Dummy data
  const patients = [
    {
      id: 1,
      name: 'Tanmay Madavi',
      age: 45,
      gender: 'Male',
      phone: '+91 98765 43210',
      appointmentType: 'walk-in',
      checkInTime: '09:30 AM',
      estimatedWait: '15 min',
      status: 'waiting'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
      phone: '+91 98765 43211',
      appointmentType: 'reserved',
      checkInTime: '10:00 AM',
      estimatedWait: '5 min',
      status: 'in-consultation'
    },
    {
      id: 3,
      name: 'Amit Patel',
      age: 28,
      gender: 'Male',
      phone: '+91 98765 43212',
      appointmentType: 'walk-in',
      checkInTime: '10:15 AM',
      estimatedWait: '25 min',
      status: 'waiting'
    },
    {
      id: 4,
      name: 'Sunita Devi',
      age: 55,
      gender: 'Female',
      phone: '+91 98765 43213',
      appointmentType: 'reserved',
      checkInTime: '11:00 AM',
      estimatedWait: '45 min',
      status: 'scheduled'
    }
  ];

  const handleAddPatient = (e) => {
    e.preventDefault();
    // Simulate adding patient
    alert('Patient added successfully!');
    setShowAddPatient(false);
    setNewPatient({
      name: '',
      age: '',
      gender: '',
      phone: '',
      address: '',
      appointmentType: 'walk-in'
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'waiting':
        return 'status-waiting';
      case 'in-consultation':
        return 'status-consultation';
      case 'completed':
        return 'status-completed';
      case 'scheduled':
        return 'status-pending';
      default:
        return 'status-waiting';
    }
  };

  const getAppointmentTypeClass = (type) => {
    return type === 'walk-in' 
      ? 'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 border border-orange-300' 
      : 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Reception Dashboard</h1>
        <p className="text-lg text-gray-600">Manage patient check-ins and appointments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-3xl font-bold text-gray-900">{patients.length}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Waiting</p>
              <p className="text-3xl font-bold text-gray-900">
                {patients.filter(p => p.status === 'waiting').length}
              </p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Consultation</p>
              <p className="text-3xl font-bold text-gray-900">
                {patients.filter(p => p.status === 'in-consultation').length}
              </p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
              <p className="text-3xl font-bold text-gray-900">18 min</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Patient Button */}
      <div className="mb-8">
        <button
          onClick={() => setShowAddPatient(true)}
          className="btn-primary"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Patient
        </button>
      </div>

      {/* Patient List */}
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

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">
                  Patient
                </th>
                <th className="table-header">
                  Type
                </th>
                <th className="table-header">
                  Check-in
                </th>
                <th className="table-header">
                  Wait Time
                </th>
                <th className="table-header">
                  Status
                </th>
                <th className="table-header">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {patients.map((patient) => (
                <tr key={patient.id} className="table-row">
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <div className="text-lg font-semibold text-gray-900">
                          {patient.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {patient.age} years • {patient.gender}
                        </div>
                        <div className="text-sm text-gray-500">
                          {patient.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getAppointmentTypeClass(patient.appointmentType)}`}>
                      {patient.appointmentType}
                    </span>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-sm text-gray-900">
                    {patient.checkInTime}
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-sm text-gray-900">
                    {patient.estimatedWait}
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <span className={`status-badge ${getStatusClass(patient.status)}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <button className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 transition-colors duration-200">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Patient Modal */}
      {showAddPatient && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="mt-3">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Add New Patient</h3>
              <form onSubmit={handleAddPatient} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={newPatient.age}
                      onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Gender
                    </label>
                    <select
                      value={newPatient.gender}
                      onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
                      className="input-field"
                      required
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    value={newPatient.address}
                    onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                    className="input-field h-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Appointment Type
                  </label>
                  <select
                    value={newPatient.appointmentType}
                    onChange={(e) => setNewPatient({...newPatient, appointmentType: e.target.value})}
                    className="input-field"
                    required
                  >
                    <option value="walk-in">Walk-in</option>
                    <option value="reserved">Reserved</option>
                  </select>
                </div>

                <div className="flex items-center justify-end space-x-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowAddPatient(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                  >
                    Add Patient
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceptionDashboard; 