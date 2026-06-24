import { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: 'DEEP, FRIED',
      subtitle: 'SKEWERS',
      description: 'Juicy meats and fresh veggies skewered and deep-fried for the perfect street food experience.'
    },
    {
      title: 'CRISPY, GOLDEN',
      subtitle: 'PERFECTION',
      description: 'Every skewer is hand-crafted with premium ingredients and fried to crispy perfection.'
    },
    {
      title: 'AUTHENTIC, STREET',
      subtitle: 'FLAVORS',
      description: 'Bringing the authentic taste of street food straight to your neighborhood.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <img 
          src="/images/hero-skewers.jpg" 
          alt="Delicious deep fried skewers" 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="hero-title-line">{slides[currentSlide].title}</span>
            <span className="hero-title-main">{slides[currentSlide].subtitle}</span>
          </h1>
          <p className="hero-description">
            {slides[currentSlide].description}
          </p>
          <a href="#contact" className="hero-cta">
            Reach Out Now
          </a>
        </div>
      </div>

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;