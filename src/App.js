import React, { useEffect, useState } from 'react';
import AOS from 'aos';

// Import components (will be created in subsequent tasks)
import Preloader from './components/Preloader';
import Header from './components/Header';
import LoginModal from './components/LoginModal';
import MainBanner from './components/MainBanner';
import Services from './components/Services';
import About from './components/About';
import Clients from './components/Clients';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
      duration: 1000,
      offset: 50,
      once: true
    });

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="App">
      {isLoading && <Preloader />}
      
      <Header onOpenModal={openModal} />
      
      <LoginModal isOpen={isModalOpen} onClose={closeModal} />
      
      <MainBanner />
      
      <Services />
      
      <About />
      
      <Clients />
      
      <Pricing />
      
      <Footer />
    </div>
  );
}

export default App;
