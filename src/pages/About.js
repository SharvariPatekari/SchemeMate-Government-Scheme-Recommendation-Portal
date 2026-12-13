import React from "react";
import Navbar from "../components/Navbar";
import "../styles/style.css";
import aboutImg from "../assets/images/about.jpg";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="about-page">

        {/* Hero Section */}
        <section className="about-hero">

          <h1>About SchemeMate</h1>

          <p>
            Helping citizens discover Central and Maharashtra Government
            Schemes quickly, easily, and in one place.
          </p>

        </section>

        {/* About Section */}

        <section className="about-section">

          <div className="about-text">

            <h2>🏛 About SchemeMate</h2>

            <p>
              SchemeMate is a user-friendly web application that helps people
              find government schemes based on their eligibility.
            </p>

            <p>
              Instead of visiting multiple government websites, users can
              search, filter, and explore schemes from one platform.
            </p>

            <p>
              Our goal is to make information simple, accessible,
              and useful for every citizen.
            </p>

          </div>

          <div className="about-image">

            <img
                src={aboutImg}
                alt="About SchemeMate"
                />

          </div>

        </section>

        {/* Mission */}

        <section className="mission-section">

          <h2>🎯 Our Mission</h2>

          <div className="mission-grid">

            <div className="mission-card">
              <h3>Save Time</h3>
              <p>
                Find schemes without visiting multiple websites.
              </p>
            </div>

            <div className="mission-card">
              <h3>Easy Access</h3>
              <p>
                Provide simple and user-friendly access for everyone.
              </p>
            </div>

            <div className="mission-card">
              <h3>Reliable Information</h3>
              <p>
                Display trusted government scheme details.
              </p>
            </div>

          </div>

        </section>
                {/* Vision */}

        <section className="vision-section">

          <h2>🌍 Our Vision</h2>

          <div className="vision-card">

            <p>
              Our vision is to make government schemes easily accessible
              to every citizen through a simple, transparent, and
              technology-driven platform.
            </p>

          </div>

        </section>

        {/* Why Choose SchemeMate */}

        <section className="why-section">

          <h2>⭐ Why Choose SchemeMate?</h2>

          <div className="why-grid">

            <div className="why-card">

              <h3>🔍 Smart Search</h3>

              <p>
                Easily search government schemes using keywords and filters.
              </p>

            </div>

            <div className="why-card">

              <h3>🎯 Eligibility Check</h3>

              <p>
                Find schemes based on your age, gender, caste, and beneficiary.
              </p>

            </div>

            <div className="why-card">

              <h3>⚡ Easy to Use</h3>

              <p>
                Clean and simple interface that anyone can use.
              </p>

            </div>

            <div className="why-card">

              <h3>🛡 Trusted Information</h3>

              <p>
                View government scheme information in one place.
              </p>

            </div>

          </div>

        </section>

        {/* Our Impact */}

        <section className="impact-section">

          <h2>📊 Our Impact</h2>

          <div className="impact-grid">

            <div className="impact-card">

              <h1>50+</h1>

              <p>Government Schemes</p>

            </div>

            <div className="impact-card">

              <h1>10+</h1>

              <p>Categories</p>

            </div>

            <div className="impact-card">

              <h1>24×7</h1>

              <p>Accessibility</p>

            </div>

            <div className="impact-card">

              <h1>100%</h1>

              <p>Free Service</p>

            </div>

          </div>

        </section>

        {/* How It Works */}

        <section className="about-work">

          <h2>🚀 How SchemeMate Works</h2>

          <div className="work-flow">

            <div className="flow-box">

              <span>1</span>

              <h4>Fill Details</h4>

              <p>
                Enter your basic information.
              </p>

            </div>

            <div className="flow-arrow">➜</div>

            <div className="flow-box">

              <span>2</span>

              <h4>Check Eligibility</h4>

              <p>
                We find schemes matching your profile.
              </p>

            </div>

            <div className="flow-arrow">➜</div>

            <div className="flow-box">

              <span>3</span>

              <h4>Explore Schemes</h4>

              <p>
                Browse detailed scheme information.
              </p>

            </div>

            <div className="flow-arrow">➜</div>

            <div className="flow-box">

              <span>4</span>

              <h4>Apply Easily</h4>

              <p>
                Visit the official portal to apply.
              </p>

            </div>

          </div>

        </section>

        {/* Footer Quote */}

        <section className="about-footer">

          <h2>
            In Empowering Citizens Through Technology
          </h2>

          <p>
            "Making Government Schemes Simple, Accessible and Easy for Everyone."
          </p>

        </section>

      </div>

    </>

  );
}