import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [menuOpen , setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className={`loader-container ${darkMode ? "dark-mode" : ""}`}>
        <motion.div
          className="loader-logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1>NovaTech</h1>
          <p>Innovate. Build. Grow.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`App ${darkMode ? "dark-mode" : ""}`}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">NovaTech</div>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>
        {/* Hamburger Icon */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Innovate. Build. Grow.</h1>
          <p>
            NovaTech empowers businesses through innovation, creativity, and
            smart technology solutions.
          </p>
          <a href="#contact" className="cta-btn">Let’s Work Together</a>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <motion.div
          className="about-text"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="about-title">About Us</h2>
          <p>
            We are a forward-thinking digital solutions company that helps
            organizations achieve excellence through technology, branding, and
            data-driven strategies.
          </p>
        </motion.div>
        <motion.div
          className="about-img"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Our team"
          />
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          {["Web Development", "Brand Strategy", "UI/UX Design", "App Development"].map(
            (service, i) => (
              <motion.div
                key={i}
                className="service-card"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 1 }}
              >
                <h3>{service}</h3>
                <p>
                  {service === "Web Development"
                    ? "We build responsive, powerful, and scalable web solutions."
                    : service === "Brand Strategy"
                    ? "Helping brands define their voice and connect with customers."
                    : service === "UI/UX Design"
                    ? "Intuitive, user-focused designs that elevate digital experiences."
                    : "Custom mobile applications built to perform and engage users."}
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Clients Say</h2>
        <motion.div
          className="testimonial-list"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="testimonial">
            <p>“NovaTech transformed our brand and online presence.”</p>
            <h4>- Alicia, CEO of DreamCorp</h4>
          </div>
          <div className="testimonial">
            <p>“Their creativity and professionalism are unmatched.”</p>
            <h4>- Daniel, Product Manager at SkyLabs</h4>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Get in Touch</h2>
        <p>Let’s discuss how we can bring your ideas to life.</p>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} NovaTech <br/><br/>
        All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
