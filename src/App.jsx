
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Benefits from './sections/Benefits';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Testimonials />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
