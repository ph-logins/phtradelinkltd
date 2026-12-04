
import React, { useState } from "react";
import {
  FiArrowRight,
  FiMenu,
  FiX,
  FiMonitor,
  FiGlobe,
  FiCode,
  FiSettings,
  FiBriefcase,
  FiCheck,
  FiShield,
  FiAward,
  FiHeadphones,
  FiZap,
  FiUsers,
  FiLayers,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="ph-page">

      {/* NAVIGATION */}

      <header className="ph-navbar">
        <div className="ph-nav-container">

          <a href="#home" className="ph-logo" onClick={closeMenu}>
            <div className="logo-mark">P.H</div>
            <div className="logo-text">
              <strong>TRADELINK</strong>
              <small>LIMITED</small>
            </div>
          </a>

          <nav className={`ph-nav ${menuOpen ? "open" : ""}`}>

            <button className="mobile-close" onClick={closeMenu}>
              <FiX />
            </button>

            <a href="#home" className="active" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#why-us" onClick={closeMenu}>Why Choose Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>

            <a href="#contact" className="mobile-cta" onClick={closeMenu}>
              Get In Touch <FiArrowRight />
            </a>

          </nav>

          <a href="#contact" className="nav-cta">
            Get In Touch <FiArrowRight />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <FiMenu />
          </button>

        </div>
      </header>

      {menuOpen && (
        <div className="mobile-overlay" onClick={closeMenu}></div>
      )}

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <div className="hero-container">

            <div className="hero-content">

              <span className="section-label">
                P.H TRADELINK LIMITED
              </span>

              <h1>
                Building Your Future Through
                <span> Digital Innovation.</span>
              </h1>

              <p>
                We deliver professional information technology
                services, innovative software solutions and
                modern digital experiences designed to help
                businesses grow and succeed.
              </p>

              <div className="hero-buttons">

                <a href="#services" className="primary-btn">
                  Explore Our Services <FiArrowRight />
                </a>

                <a href="#about" className="secondary-btn">
                  About Our Company
                </a>

              </div>

              <div className="hero-caption">
                <span></span>
                Technology. Innovation. Business Growth.
              </div>

            </div>

            {/* TECHNOLOGY ILLUSTRATION */}

            <div className="hero-visual">

              <div className="hero-glow"></div>

              <div className="hero-floating-card floating-one">
                <FiCode />
                <span>Software Development</span>
              </div>

              <div className="hero-floating-card floating-two">
                <FiGlobe />
                <span>Digital Solutions</span>
              </div>

              <div className="tech-display">

                <div className="tech-window">

                  <div className="window-top">
                    <span></span>
                    <span></span>
                    <span></span>
                    <small>PH DIGITAL STUDIO</small>
                  </div>

                  <div className="window-body">

                    <div className="window-sidebar">
                      <div></div>
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>

                    <div className="window-content">

                      <div className="window-heading">
                        <span></span>
                        <span></span>
                      </div>

                      <div className="code-illustration">
                        <div className="code-line long"></div>
                        <div className="code-line medium"></div>
                        <div className="code-line short"></div>
                        <div className="code-line long"></div>
                        <div className="code-line medium"></div>
                        <div className="code-line short"></div>
                      </div>

                      <div className="window-blocks">
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>

                    </div>

                  </div>

                </div>

                <div className="tech-phone">
                  <div className="phone-top"></div>
                  <div className="phone-screen">
                    <FiCode />
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                </div>

                <div className="tech-orbit orbit-one"></div>
                <div className="tech-orbit orbit-two"></div>

                <div className="tech-badge">
                  <FiZap />
                </div>

              </div>

              <div className="hero-note">
                <strong>Ideas into Reality.</strong>
                <span>Technology that moves you forward.</span>
              </div>

            </div>

          </div>

        </section>

        {/* TRUST BAR */}

        <section className="trust-bar">

          <div className="trust-container">

            <div className="trust-item">
              <div className="trust-icon"><FiShield /></div>
              <div>
                <strong>Reliable Solutions</strong>
                <span>Technology you can depend on</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-icon"><FiAward /></div>
              <div>
                <strong>Professional Services</strong>
                <span>Quality in every delivery</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-icon"><FiZap /></div>
              <div>
                <strong>Innovative Technology</strong>
                <span>Modern digital solutions</span>
              </div>
            </div>

            <div className="trust-item">
              <div className="trust-icon"><FiHeadphones /></div>
              <div>
                <strong>Dedicated Support</strong>
                <span>Focused on your requirements</span>
              </div>
            </div>

          </div>

        </section>

        {/* SERVICES */}

        <section className="services-section" id="services">

          <div className="section-container">

            <div className="offers-heading">
              <span className="section-label">WHAT WE DO</span>

              <h2>Our Services & Solutions</h2>

              <p>
                We provide a range of information technology
                and digital services to support businesses,
                organizations and individuals.
              </p>
            </div>

            <div className="offers-grid">

              {/* SOFTWARE AND WEB DEVELOPMENT */}

              <div className="offer-card software-card">

                <div className="offer-content">

                  <div className="offer-icon">
                    <FiCode />
                  </div>

                  <h3>Software & Web Development</h3>

                  <p>
                    Building modern digital platforms and
                    customized technology solutions.
                  </p>

                  <ul>
                    <li><FiCheck /> Website Design & Development</li>
                    <li><FiCheck /> Custom Software Development</li>
                    <li><FiCheck /> Web Application Development</li>
                    <li><FiCheck /> Responsive Digital Platforms</li>
                  </ul>

                  <a href="#contact" className="offer-link">
                    Discuss Your Project <FiArrowRight />
                  </a>

                </div>

                <div className="software-visual">

                  <div className="visual-monitor">
                    <div className="monitor-screen">
                      <div className="monitor-header">
                        <span></span><span></span><span></span>
                      </div>
                      <div className="monitor-code">
                        <i></i><i></i><i></i><i></i><i></i>
                      </div>
                    </div>
                    <div className="monitor-stand"></div>
                  </div>

                  <div className="visual-code-icon">
                    <FiCode />
                  </div>

                  <div className="visual-globe">
                    <FiGlobe />
                  </div>

                </div>

              </div>

              {/* IT SERVICES */}

              <div className="offer-card it-card">

                <div className="offer-content">

                  <div className="offer-icon it-icon">
                    <FiMonitor />
                  </div>

                  <h3>IT Services & Consultancy</h3>

                  <p>
                    Professional technology services and
                    strategic guidance for modern businesses.
                  </p>

                  <ul>
                    <li><FiCheck /> Information Technology Services</li>
                    <li><FiCheck /> IT Consultancy & Advisory</li>
                    <li><FiCheck /> Technology Solutions</li>
                    <li><FiCheck /> Related Digital Services</li>
                  </ul>

                  <a href="#contact" className="offer-link it-link">
                    Explore IT Solutions <FiArrowRight />
                  </a>

                </div>

                <div className="it-visual">

                  <div className="it-circle circle-one"></div>
                  <div className="it-circle circle-two"></div>

                  <div className="it-center">
                    <FiMonitor />
                  </div>

                  <div className="it-small-icon icon-one">
                    <FiShield />
                  </div>

                  <div className="it-small-icon icon-two">
                    <FiSettings />
                  </div>

                  <div className="it-small-icon icon-three">
                    <FiLayers />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="about-section" id="about">

          <div className="section-container about-container">

            <div className="about-visual">

              <div className="about-blue-card">
                <FiBriefcase />
                <h3>Technology for Business Growth</h3>
                <p>
                  Creating digital opportunities through
                  innovation and professional services.
                </p>
              </div>

              <div className="about-small-card">
                <FiZap />
                <span>Digital Innovation</span>
              </div>

            </div>

            <div className="about-content">

              <span className="section-label">ABOUT OUR COMPANY</span>

              <h2>
                Technology Solutions That Make a Difference.
              </h2>

              <p>
                P.H TRADELINK LIMITED is a technology-focused
                company engaged in providing information
                technology services, website design and
                development, software development, web
                application development, IT consultancy and
                other related digital technology services.
              </p>

              <p>
                We focus on delivering practical, innovative
                and reliable digital solutions that help
                businesses and organizations adapt to
                changing technological needs.
              </p>

              <a href="#contact" className="primary-btn">
                Learn More <FiArrowRight />
              </a>

            </div>

          </div>

        </section>

        {/* WHY CHOOSE US */}

        <section className="why-section" id="why-us">

          <div className="section-container">

            <div className="about-heading">
              <span className="section-label">WHY WORK WITH US</span>
              <h2>Committed to Excellence</h2>
              <p>
                We believe in providing dependable technology
                services built around quality, innovation
                and customer satisfaction.
              </p>
            </div>

            <div className="benefits-grid">

              <div className="benefit">
                <div className="benefit-icon"><FiAward /></div>
                <h3>Quality Delivery</h3>
                <p>
                  We focus on delivering professional
                  solutions that meet defined requirements.
                </p>
              </div>

              <div className="benefit">
                <div className="benefit-icon"><FiZap /></div>
                <h3>Innovation</h3>
                <p>
                  We embrace modern technologies and
                  creative approaches to digital challenges.
                </p>
              </div>

              <div className="benefit">
                <div className="benefit-icon"><FiUsers /></div>
                <h3>Client Focus</h3>
                <p>
                  We put client requirements at the centre
                  of our service delivery.
                </p>
              </div>

              <div className="benefit">
                <div className="benefit-icon"><FiLayers /></div>
                <h3>Tailored Solutions</h3>
                <p>
                  We provide technology solutions designed
                  around individual business needs.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CONTACT CTA */}

        <section className="cta-section" id="contact">

          <div className="cta-container">

            <div className="cta-content">
              <span>LET'S BUILD SOMETHING GREAT</span>

              <h2>
                Ready to Move Your Business Forward?
              </h2>

              <p>
                Get in touch with P.H TRADELINK LIMITED
                to discuss your technology needs,
                projects and business enquiries.
              </p>
            </div>

            <a href="mailto:YOUR_EMAIL@example.com" className="cta-button">
              Contact Us <FiArrowRight />
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">

            <a href="#home" className="ph-logo footer-logo">

              <div className="logo-mark">P.H</div>

              <div className="logo-text">
                <strong>TRADELINK</strong>
                <small>LIMITED</small>
              </div>

            </a>

            <p>
              Providing information technology and
              digital solutions that support innovation,
              business growth and digital transformation.
            </p>

          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Our Services</h4>
            <a href="#services">IT Services</a>
            <a href="#services">Website Development</a>
            <a href="#services">Software Development</a>
            <a href="#services">Web Applications</a>
            <a href="#services">IT Consultancy</a>
          </div>

          <div className="footer-contact">
            <h4>Contact Information</h4>

            <p><FiMail /> phtradelink0@gmail.com</p>
            <p><FiPhone /> 08103405111</p>
            <p><FiMapPin /> No 7 Road 5 Olorunsogo Estate, Isawo, Ikorodu Lagos</p>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} P.H TRADELINK LIMITED.
            All Rights Reserved.
          </span>

          <span>
            Technology. Innovation. Business Growth.
          </span>
        </div>

      </footer>

    </div>
  );
}

export default App;
