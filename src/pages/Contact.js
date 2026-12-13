import React, { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/style.css";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      alert("Please fill all fields.");
      return;
    }

    alert("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
      <Navbar />

      <div className="contact-page">

        {/* HERO */}

        <section className="contact-hero">

          <h1>Contact Us</h1>

          <p>
            Have questions about government schemes?
            We'd love to help you.
          </p>

        </section>

        {/* CONTACT INFO */}

        <section className="contact-info">
          

          <div className="contact-card">

            <h3>📧 Email</h3>

            <p>schememate.project@gmail.com</p>

          </div>

          
          
          <div className="contact-card">

            <h3>🕒 Working Hours</h3>

            <p>Mon - Sat<br />9:00 AM - 6:00 PM</p>

          </div>
          
        </section>

        {/* CONTACT FORM */}

        <section className="contact-form-section">

          <h2>Send us a Message</h2>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </section>
                {/* FAQ SECTION */}

        <section className="faq-section">

          <h2>Frequently Asked Questions</h2>

          <div className="faq-container">

            <div className="faq-item">

              <h3>❓ Is SchemeMate free to use?</h3>

              <p>
                Yes. SchemeMate is completely free and helps users
                discover government schemes without any charges.
              </p>

            </div>

            <div className="faq-item">

              <h3>❓ Can I apply for schemes through SchemeMate?</h3>

              <p>
                No. SchemeMate helps you find eligible schemes and
                redirects you to the official government website to
                complete the application.
              </p>

            </div>

            <div className="faq-item">

              <h3>❓ How are schemes recommended?</h3>

              <p>
                Recommendations are based on the details you provide,
                such as age, gender, caste, state, and beneficiary type.
              </p>

            </div>

          </div>

        </section>

        {/* THANK YOU */}

        <section className="contact-footer">

          <h2>Thank You for Visiting SchemeMate </h2>

          <p>
            We are committed to helping every citizen discover the right
            government schemes quickly and easily.
          </p>

        </section>

      </div>

    </>

  );
}