import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Import your pages
// Note: Ensure these files exist in your src folder or adjust the paths
import LandingPage from './LandingPage';
import Login from './Login';
import SignUp from './SignUp';
import Dashboard from './Dashboard';

// Helper component to reset scroll position on page change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      {/* Resets scroll to top whenever the URL changes */}
      <ScrollToTop />
      
      <div className="app-container">
        <Routes>
          {/* Main Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Login Page - Where you integrate your Render API */}
          <Route path="/login" element={<Login />} />

          {/* SignUp Page */}
          <Route path="/signup" element={<SignUp />} />

          {/* Success Dashboard - Redirected here after login */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Fallback Route: Redirects any unknown URL back to Home */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;