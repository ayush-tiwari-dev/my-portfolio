function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="intro">Hello, I'm</p>

        <h1>Ayush Tiwari</h1>

        <h2>Full Stack Python Developer</h2>

        <p className="hero-text">
          I build modern and responsive web applications using
          Python, Django, React, JavaScript and MySQL.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View Projects
          </a>

          <a
            href="https://github.com/ayush-tiwari-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary-btn"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;