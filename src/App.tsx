import React from 'react';
import MarqueeBanner from './components/MarqueeBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Resources from './components/Resources';
import Donation from './components/Donation';
import Podcast from './components/Podcast';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <MarqueeBanner />
      <Header />
      <Hero />
      <Mission />
      <Resources />
      <Donation />
      <Podcast />
      <Footer />
    </div>
  );
}

export default App;