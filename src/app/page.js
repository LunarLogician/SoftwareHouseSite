import Header from '@/components/Header';
import HeroSlider from '@/components/HeroSlider';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
      <main className="min-h-screen bg-black w-full">
        <Header />
        <HeroSlider />
        <About />
        <TechStack />
        <Portfolio />
        <Process />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
  );
}
