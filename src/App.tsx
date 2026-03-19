/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import About from './components/About';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Navbar from './components/Navbar';
import Reviews from './components/Reviews';
import Services from './components/Services';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="font-sans text-gray-100 bg-dark min-h-screen selection:bg-secondary selection:text-dark">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Services />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
