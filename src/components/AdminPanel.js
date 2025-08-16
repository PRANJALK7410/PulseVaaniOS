import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Calendar, 
  DollarSign, 
  Download, 
  Plus,
  Edit,
  Trash2,
  Clock,
  Users,
  FileText,
  BarChart3
} from 'lucide-react';

const AdminPanel = () => {
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [selectedTab, setSelectedTab] = useState('doctors');

  // Dummy data
  const doctors = [
    {
      id: 1,
      name: 'Dr. Tanmay Madavi',
      specialization: 'General Medicine',
      phone: '+91 98765 43210',
      email: 'dr.rajesh@clinic.com',
      experience: '15 years',
      status: 'active',
      consultationFee: 500
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      specialization: 'Cardiology',
      phone: '+91 98765 43211',
      email: 'dr.priya@clinic.com',
      experience: '12 years',
      status: 'active',
      consultationFee: 750
    },
    {
      id: 3,
      name: 'Dr. Amit Patel',
      specialization: 'Pediatrics',
      phone: '+91 98765 43212',
      email: 'dr.amit@clinic.com',
      experience: '8 years',
      status: 'inactive',
      consultationFee: 600
    }
  ];

  const schedules = [
    {
      id: 1,
      doctorName: 'Dr. Tanmay Madavi',
      day: 'Monday',
      startTime: '09:00 AM',
      endTime: '05:00 PM',
      maxPatients: 20,
      status: 'active'
    },
    {
      id: 2,
      doctorName: 'Dr. Priya Sharma',
      day: 'Tuesday',
      startTime: '10:00 AM',
      endTime: '06:00 PM',
      maxPatients: 15,
      status: 'active'
    },
    {
      id: 3,
      doctorName: 'Dr. Amit Patel',
      day: 'Wednesday',
      startTime: '09:30 AM',
      endTime: '04:30 PM',
      maxPatients: 18,
      status: 'inactive'
    }
  ];

  const consultationTypes = [
    {
      id: 1,
      type: 'General Consultation',
      price: 500,
      duration: '15 min',
      description: 'Basic health checkup and consultation'
    },
    {
      id: 2,
      type: 'Specialist Consultation',
      price: 750,
      duration: '30 min',
      description: 'Specialized medical consultation'
    },
    {
      id: 3,
      type: 'Follow-up Consultation',
      price: 300,
      duration: '10 min',
      description: 'Follow-up visits and prescription renewal'
    },
    {
      id: 4,
      type: 'Emergency Consultation',
      price: 1000,
      duration: '45 min',
      description: 'Urgent medical attention'
    }
  ];

  const tabs = [
    { id: 'doctors', label: 'Doctors', icon: User },
    { id: 'schedules', label: 'Schedules', icon: Calendar },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage doctors, schedules, pricing, and reports</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Doctors Tab */}
      {selectedTab === 'doctors' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Manage Doctors</h2>
            <button
              onClick={() => setShowAddDoctor(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Doctor
            </button>
          </div>

          <div className="card">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Doctor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Specialization
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {doctors.map((doctor) => (
                    <tr key={doctor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <User className="w-8 h-8 text-primary-600" />
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {doctor.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {doctor.experience} experience
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {doctor.specialization}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{doctor.phone}</div>
                        <div className="text-sm text-gray-500">{doctor.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ₹{doctor.consultationFee}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(doctor.status)}`}>
                          {doctor.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-primary-600 hover:text-primary-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Schedules Tab */}
      {selectedTab === 'schedules' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Doctor Schedules</h2>
            <button
              onClick={() => setShowAddSchedule(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Schedule
            </button>
          </div>

          <div className="card">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Doctor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Day
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Max Patients
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {schedules.map((schedule) => (
                    <tr key={schedule.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <User className="w-8 h-8 text-primary-600" />
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {schedule.doctorName}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {schedule.day}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {schedule.startTime} - {schedule.endTime}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {schedule.maxPatients}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(schedule.status)}`}>
                          {schedule.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-primary-600 hover:text-primary-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Tab */}
      {selectedTab === 'pricing' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Consultation Pricing</h2>
            <button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add Pricing
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationTypes.map((type) => (
              <div key={type.id} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{type.type}</h3>
                  <button className="text-primary-600 hover:text-primary-900">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Price:</span>
                    <span className="text-lg font-bold text-gray-900">₹{type.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Duration:</span>
                    <span className="text-sm text-gray-900">{type.duration}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {selectedTab === 'reports' && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Reports & Analytics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card">
              <div className="flex items-center mb-4">
                <BarChart3 className="w-8 h-8 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900 ml-3">Revenue Report</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Generate detailed revenue reports for any time period
              </p>
              <button className="btn-primary w-full">
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </button>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900 ml-3">Patient Report</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                View patient statistics and consultation summaries
              </p>
              <button className="btn-primary w-full">
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </button>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900 ml-3">Schedule Report</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Analyze doctor schedules and appointment patterns
              </p>
              <button className="btn-primary w-full">
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showAddDoctor && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Doctor</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input type="text" className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Specialization
                  </label>
                  <input type="text" className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="tel" className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input type="email" className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Consultation Fee
                  </label>
                  <input type="number" className="input-field" required />
                </div>
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddDoctor(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Add Doctor
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Schedule Modal */}
      {showAddSchedule && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Doctor Schedule</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Doctor
                  </label>
                  <select className="input-field" required>
                    <option value="">Select Doctor</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Day
                  </label>
                  <select className="input-field" required>
                    <option value="">Select Day</option>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Time
                    </label>
                    <input type="time" className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Time
                    </label>
                    <input type="time" className="input-field" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Patients
                  </label>
                  <input type="number" className="input-field" required />
                </div>
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddSchedule(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Add Schedule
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

export default AdminPanel; 