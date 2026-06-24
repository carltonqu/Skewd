import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Crispy. Delicious.
          <span className="highlight"> Skewered to Perfection.</span>
        </h1>
        <p className="hero-subtitle">
          Experience the ultimate deep-fried skewers that will tantalize your taste buds. 
          Fresh ingredients, bold flavors, unforgettable taste.
        </p>
        <div className="hero-buttons">
          <a href="#menu" className="btn btn-primary">
            View Menu
          </a>
          <a href="#contact" className="btn btn-secondary">
            Order Now
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll Down</span>
        <div className="scroll-indicator"></div>
      </div>
    </section>
  );
}

export default Hero;