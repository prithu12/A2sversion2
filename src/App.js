import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import ContactModal from './components/ContactModal';
import './App.css';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'about':
        return <About />;
      case 'services':
        return <ServicesPage />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <ThemeProvider>
      <div className="App">
        <Header 
          onContactClick={openContactModal} 
          currentPage={currentPage}
          onNavigate={handleNavigation}
        />
        <main>
          {renderPage()}
        </main>
        <Footer onContactClick={openContactModal} />
        <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
      </div>
    </ThemeProvider>
  );
}

export default App;
