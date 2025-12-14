import React from "react";
import Navbar from "../components/Navbar";
import "./Vision.css";

export default function Vision() {
  return (
    <>
      <Navbar />

      <section className="vision-section">
        <h1 className="vision-title">Vision & Mission</h1>

        <div className="vision-grid">
          {/* Vision Card */}
          <div className="vision-card">
            <h2>Our Vision</h2>
            <p>
              To empower educational institutions with end-to-end solutions,
              anytime, anywhere.
            </p>
          </div>

          {/* Mission Card */}
          <div className="vision-card">
            <h2>Our Mission</h2>
            <p>
              Delivering innovative, sustainable, and custom-made academic &
              administrative services to improve institutional excellence.
            </p>
          </div>

          {/* Innovation Card */}
          <div className="vision-card">
            <h2>Innovation</h2>
            <p>
              We constantly innovate to provide the best educational solutions.
            </p>
          </div>

          {/* Collaboration Card */}
          <div className="vision-card">
            <h2>Collaboration</h2>
            <p>
              We work closely with institutions to understand their unique
              needs.
            </p>
          </div>

          {/* Excellence Card */}
          <div className="vision-card">
            <h2>Excellence</h2>
            <p>
              We strive for excellence in every service we provide.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
