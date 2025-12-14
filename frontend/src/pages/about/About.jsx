import React from "react";
import Navbar from "../../components/Navbar";
import vinayakImg from "../../assets/vinayak.jpg";
import rohitImg from "../../assets/RohitRajure.jpg";
import samarthImg from "../../assets/Samarth.jpg";
import triptiImg from "../../assets/tripti.jpg";
import "./About.css";

const teamMembers = [
  { name: "Vinayak Singh Ranawat", role: "AI Specialist", skills: ["Machine Learning", "Deep Learning", "NLP","Integration"], image: vinayakImg },
  { name: "Rohit Rajure", role: "Frontend Developer", skills: ["React","Vite", "JavaScript", "CSS", "HTML"], image: rohitImg },
  { name: "Samarth Kapdi", role: "Backend Lead", skills: ["MongoDB", "API Design","Java","Springboot"], image: samarthImg },
  { name: "Tripti Tiwari", role: "QA Engineer", skills: ["Manual Testing", "Automation Testing", "Selenium","Documention"], image: triptiImg },
];

const About = () => {
  return (
    <>
      <Navbar />

      {/* ===== About Section ===== */}
      <section className="about-hero">
        <h1 className="about-heading">About <span>Edunexus</span></h1>
        <p className="about-intro">
          We are committed to revolutionizing education by integrating technology,
          innovation, and passion for learning.
        </p>
      </section>

      {/* ===== Company Info Section ===== */}
      <section className="about-info">
        <div className="info-card">
          <div className="info-icon">
            <i className="fa-solid fa-graduation-cap"></i>
          </div>
          <h3>Empowering Institutions</h3>
          <p>
            Edunexus helps schools and colleges adopt smart digital systems that make
            teaching and administration effortless.
          </p>
        </div>

        <div className="info-card">
          <div className="info-icon">
            <i className="fa-solid fa-bullseye"></i>
          </div>
          <h3>Our Mission</h3>
          <p>
            Deliver innovative and customized academic & administrative solutions that
            enhance institutional performance and student outcomes.
          </p>
        </div>

        <div className="info-card">
          <div className="info-icon">
            <i className="fa-solid fa-lightbulb"></i>
          </div>
          <h3>Our Vision</h3>
          <p>
            To empower educational institutions with end-to-end solutions — anywhere,
            anytime — for a smarter learning ecosystem.
          </p>
        </div>
      </section>

      {/* ===== Team Section ===== */}
      <section className="team-section">
        <h2 className="team-heading">Meet Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="member-card">
              <img src={member.image} alt={member.name} className="member-img" />
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <div className="skills">
                  {member.skills.map((skill, i) => (
                    <span key={i}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;
