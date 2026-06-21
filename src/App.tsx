import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import MenuSection from './components/MenuSection';
import OrderSection from './components/OrderSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <StorySection />
        <MenuSection />
        <OrderSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
