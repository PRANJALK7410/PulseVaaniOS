import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DoctorConsole from './components/DoctorConsole';
import ReceptionDashboard from './components/ReceptionDashboard';
import FinanceDashboard from './components/FinanceDashboard';
import AdminPanel from './components/AdminPanel';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<DoctorConsole />} />
            <Route path="/doctor" element={<DoctorConsole />} />
            <Route path="/reception" element={<ReceptionDashboard />} />
            <Route path="/finance" element={<FinanceDashboard />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; 