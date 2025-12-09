import React from "react";
import "./Home.css";
import hero from "../assets/hero.svg"
function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MyApp</h1>
          <p>
            A powerful platform built with a clean design and a beautiful dark theme.
          </p>
          <a href="/signup" className="hero-btn">Get Started</a>
        </div>

        <div className="hero-image">
          <img src={hero} alt="Hero" />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2 className="section-title">Why Choose Us?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Fast & Secure</h3>
            <p>Your data stays protected with modern security standards.</p>
          </div>

          <div className="feature-card">
            <h3>User Friendly</h3>
            <p>Smooth UI crafted for intuitive usage.</p>
          </div>

          <div className="feature-card">
            <h3>24/7 Support</h3>
            <p>We are here to assist you anytime.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Get Started?</h2>
        <a href="/signup" className="cta-btn">Join Now</a>
      </section>

    </div>
  );
}

export default Home;
