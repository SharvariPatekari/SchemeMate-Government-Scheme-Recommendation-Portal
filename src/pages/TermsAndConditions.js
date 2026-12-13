import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/style.css";

export default function TermsAndConditions() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="terms-page">
        <div className="terms-container">

          <h1>Terms & Conditions</h1>

          <p className="terms-intro">
            Welcome to SchemeMate! Please read these Terms and
            Conditions carefully before using our platform.
          </p>

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By registering for or using SchemeMate, you agree
              to follow these Terms and Conditions. If you do not
              agree, please do not use the platform.
            </p>
          </section>

          <section>
            <h2>2. About SchemeMate</h2>
            <p>
              SchemeMate helps users discover government schemes
              based on their personal details and eligibility.
              Our goal is to make information about government
              schemes easier to access.
            </p>
          </section>

          <section>
            <h2>3. Eligibility and Information</h2>
            <p>
              Users should provide accurate and complete
              information while registering and searching for
              government schemes. Incorrect information may
              result in inaccurate recommendations.
            </p>
          </section>

          <section>
            <h2>4. Government Scheme Applications</h2>
            <p>
              SchemeMate provides information about government
              schemes. Users may be redirected to official
              government websites to complete their applications.
              SchemeMate does not guarantee approval or benefits.
            </p>
          </section>

          <section>
            <h2>5. User Account</h2>
            <p>
              Users are responsible for maintaining the
              confidentiality of their login credentials and
              for the activities performed through their accounts.
            </p>
          </section>

          <section>
            <h2>6. Privacy</h2>
            <p>
              Users should review our applicable privacy
              information to understand how personal information
              is collected, used, and protected.
            </p>
          </section>

          <section>
            <h2>7. Accuracy of Information</h2>
            <p>
              Scheme details, eligibility requirements, and
              application deadlines may change. Users should
              verify the latest information on the relevant
              official government website before applying.
            </p>
          </section>


          <section>
            <h2>8. Contact Us</h2>
            <p>
              If you have questions about SchemeMate, please
              contact us at schememate.project@gmail.com.
            </p>
          </section>

          <button
            className="terms-back-btn"
            onClick={() => navigate(-1)}
          >
            Back to Registration
          </button>

        </div>
      </div>
    </>
  );
}