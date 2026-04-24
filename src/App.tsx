import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Accommodation from './components/Accommodation';
import Activities from './components/Activities';
import Gazebos from './components/Gazebos';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Accommodation />
      <Activities />
      <Gazebos />
      <Gallery />
      <Pricing />
      <Contacts />
      <Footer />

      {/* Floating WhatsApp / Call button */}
      <a
        href="tel:+375295999622"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-900/30 hover:scale-110 transition-all"
        aria-label="Позвонить"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </a>
    </div>
  );
}
