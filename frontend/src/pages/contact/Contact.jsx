import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent successfully!");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      agree: false,
    });
  };

  return (
    <>
      <Navbar />

      <section className="contact-section">
        <div className="contact-container">
          {/* Left Side - Contact Info */}
          <div className="contact-info">
            <h1 className="contact-heading">Get In Touch</h1>
            <p className="contact-description">
              Have questions or want to learn more about our services? Reach out
              to us through any of the following channels, and our team will be
              happy to assist you.
            </p>

            <div className="contact-card">
              <h2>📍 Our Location</h2>
              <p>
                Plot No. 22, Road No. 3A, Ayyappa Society,<br />
                Vijay Nagar 78, Indore - 452001
              </p>
            </div>

            <div className="contact-card">
              <h2>📞 Call Us</h2>
              <p>+91-9303997998<br />+91-7723811943</p>
            </div>

            <div className="contact-card">
              <h2>📧 Email Us</h2>
              <p>Education@edunexus.co.in</p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact-form-container">
            <h2 className="form-heading">Send a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <label>
                Full Name *
                <input
                  type="text"
                  name="fullName"
                  placeholder="Your name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Email Address *
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </label>

              <label>
                Subject *
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Message *
                <textarea
                  name="message"
                  placeholder="Your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </label>

              <div className="form-checkbox">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  required
                />
                <span>I agree to the terms and conditions</span>
              </div>

              <button type="submit" className="send-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
