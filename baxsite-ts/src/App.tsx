import './index.css';

// وارد کردن کامپوننت‌ها
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Seo from './components/Seo';
import Marketing from './components/Marketing';
import Works from './components/Works';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Services />
        <Seo />
        <Marketing />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;