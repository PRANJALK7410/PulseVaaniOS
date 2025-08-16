import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  PieChart
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const FinanceDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  // Dummy data for charts
  const weeklyData = [
    { day: 'Mon', revenue: 4500, patients: 12 },
    { day: 'Tue', revenue: 5200, patients: 15 },
    { day: 'Wed', revenue: 3800, patients: 10 },
    { day: 'Thu', revenue: 6100, patients: 18 },
    { day: 'Fri', revenue: 4800, patients: 14 },
    { day: 'Sat', revenue: 3500, patients: 9 },
    { day: 'Sun', revenue: 2800, patients: 7 }
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 125000, patients: 320 },
    { month: 'Feb', revenue: 118000, patients: 295 },
    { month: 'Mar', revenue: 132000, patients: 345 },
    { month: 'Apr', revenue: 145000, patients: 380 },
    { month: 'May', revenue: 138000, patients: 365 },
    { month: 'Jun', revenue: 152000, patients: 395 }
  ];

  // Dummy billing data
  const bills = [
    {
      id: 1,
      patientName: 'Tanmay Madavi',
      date: '2024-01-15',
      time: '10:30 AM',
      amount: 500,
      status: 'paid',
      paymentMethod: 'Cash',
      consultationType: 'General'
    },
    {
      id: 2,
      patientName: 'Priya Sharma',
      date: '2024-01-15',
      time: '11:15 AM',
      amount: 750,
      status: 'pending',
      paymentMethod: 'Card',
      consultationType: 'Specialist'
    },
    {
      id: 3,
      patientName: 'Amit Patel',
      date: '2024-01-15',
      time: '12:00 PM',
      amount: 300,
      status: 'paid',
      paymentMethod: 'Cash',
      consultationType: 'Follow-up'
    },
    {
      id: 4,
      patientName: 'Sunita Devi',
      date: '2024-01-15',
      time: '02:30 PM',
      amount: 600,
      status: 'pending',
      paymentMethod: 'UPI',
      consultationType: 'General'
    },
    {
      id: 5,
      patientName: 'Ramesh Singh',
      date: '2024-01-15',
      time: '03:45 PM',
      amount: 450,
      status: 'paid',
      paymentMethod: 'Cash',
      consultationType: 'General'
    }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'paid':
        return 'status-paid';
      case 'pending':
        return 'status-pending';
      case 'overdue':
        return 'status-overdue';
      default:
        return 'status-pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5" />;
      case 'pending':
        return <Clock className="w-5 h-5" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const totalRevenue = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const paidAmount = bills.filter(bill => bill.status === 'paid').reduce((sum, bill) => sum + bill.amount, 0);
  const pendingAmount = bills.filter(bill => bill.status === 'pending').reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Finance Dashboard</h1>
        <p className="text-lg text-gray-600">Track revenue, payments, and financial reports</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900">₹{totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Paid Amount</p>
              <p className="text-3xl font-bold text-gray-900">₹{paidAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Amount</p>
              <p className="text-3xl font-bold text-gray-900">₹{pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Today's Patients</p>
              <p className="text-3xl font-bold text-gray-900">{bills.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Revenue Chart */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Weekly Revenue</h3>
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-gray-400" />
              <select 
                value={selectedPeriod} 
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="input-field text-sm"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => [`₹${value}`, 'Revenue']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="revenue" fill="url(#primaryGradient)" radius={[4, 4, 0, 0]} />
              <defs>
                <linearGradient id="primaryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#16a34a" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend Chart */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Monthly Trend</h3>
            <button className="btn-secondary text-sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: '#22c55e', strokeWidth: 2, fill: '#ffffff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Bills Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">Daily Bills</h2>
          <div className="flex items-center space-x-4">
            <button className="btn-secondary">
              <Filter className="w-5 h-5 mr-2" />
              Filter
            </button>
            <button className="btn-primary">
              <Download className="w-5 h-5 mr-2" />
              Export Report
            </button>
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
                  Date & Time
                </th>
                <th className="table-header">
                  Type
                </th>
                <th className="table-header">
                  Amount
                </th>
                <th className="table-header">
                  Payment Method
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
              {bills.map((bill) => (
                <tr key={bill.id} className="table-row">
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="text-lg font-semibold text-gray-900">
                      {bill.patientName}
                    </div>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{bill.date}</div>
                    <div className="text-sm text-gray-500">{bill.time}</div>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300">
                      {bill.consultationType}
                    </span>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-lg font-semibold text-gray-900">
                    ₹{bill.amount}
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-sm text-gray-900">
                    {bill.paymentMethod}
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(bill.status)}
                      <span className={`ml-2 status-badge ${getStatusClass(bill.status)}`}>
                        {bill.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <button className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                        <Download className="w-5 h-5" />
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
  );
};

export default FinanceDashboard; 