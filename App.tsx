
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { GalleryPage } from './pages/Gallery';
import { ShopPage } from './pages/Shop';
import { JournalPage } from './pages/Journal';
import { BookingPage } from './pages/Booking';
import { InquiryPage } from './pages/Inquiry';
import { JournalPost } from './pages/JournalPost';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { ServicesPage } from './pages/Services';
import { ContactPage } from './pages/Contact';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#FAFAFA]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/inquiry" element={<InquiryPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/journal/:id" element={<JournalPost />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
