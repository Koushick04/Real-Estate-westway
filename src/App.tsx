import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AIChatbot from './components/AIChatbot';
import ComparisonDrawer from './components/ComparisonDrawer';
import NotificationCenter from './components/NotificationCenter';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import SellProperty from './pages/SellProperty';
import BuyProperty from './pages/BuyProperty';
import Agents from './pages/Agents';
import Dashboard from './pages/Dashboard';
import Blogs from './pages/Blogs';
import Other from './pages/Other';

// Style overrides
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        {/* Luxury Micro Interactions Shell */}
        <CustomCursor />
        <NotificationCenter />
        
        <div className="flex flex-col min-h-screen">
          {/* Header Sticky Navigation */}
          <Navbar />
          
          {/* Transition Page Viewport */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              
              {/* Properties Pages mapping */}
              <Route path="/properties" element={<Properties />} />
              <Route path="/land" element={<Properties />} />
              <Route path="/commercial" element={<Properties />} />
              <Route path="/rentals" element={<Properties />} />
              <Route path="/properties/:id" element={<PropertyDetails />} />
              
              {/* Service Hub Pages */}
              <Route path="/sell" element={<SellProperty />} />
              <Route path="/buy" element={<BuyProperty />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/blog" element={<Blogs />} />
              
              {/* Multipurpose Pages */}
              <Route path="/loans" element={<Other page="loans" />} />
              <Route path="/legal" element={<Other page="legal" />} />
              <Route path="/faq" element={<Other page="faq" />} />
              <Route path="/gallery" element={<Other page="gallery" />} />
              <Route path="/careers" element={<Other page="careers" />} />
              <Route path="/contact" element={<Other page="contact" />} />
              <Route path="/privacy" element={<Other page="privacy" />} />
              <Route path="/terms" element={<Other page="terms" />} />
              <Route path="*" element={<Other page="404" />} />
            </Routes>
          </main>
          
          {/* Floating UI Triggers */}
          <ComparisonDrawer />
          <AIChatbot />
          
          {/* Persistent Footer */}
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
