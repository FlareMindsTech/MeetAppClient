import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SignUp from './views/pages/Signup';
import AdminDashboard from './views/dashboard/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route shows AdminDashboard */}
        <Route path="/" element={<AdminDashboard />} />

        {/* Signup route */}
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
