import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/login';
import Signup from './components/signup';
import Volunteer from './components/Volunteer'; 
import LostFound from './components/LostFound';
import Complaints from './components/Complaints'; 
// 👇 Ab ye path bilkul sahi hai kyunki file folder ke andar aa gayi hai
import AdminPanel from './components/AdminPanel';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/lost-found" element={<LostFound />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}

export default App;