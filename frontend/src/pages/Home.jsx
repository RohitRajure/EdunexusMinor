import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CardGrid from "../components/CardGrid";
import "./Home.css";
import Progress from "./progress/Progress";
import Course from "./courses/Course";

export default function Home() {
  const navigate = useNavigate();

  const handleOpenNotes = () => {
    navigate("/notes");
  };

  return (
    <>
      <Navbar />

      {/* 🌄 Fullscreen Hero Section */}
      <section className="hero-section">
        {/* Background Image */}
        <img
          src="/assets/edu1.jpg"
          alt="Background"
          className="hero-bg"
        />

        {/* 🌟 Hero Content */}
        <div className="hero-content fade-in">
          <h1 className="hero-welcome">
            Welcome to <span className="brand-text">Edunexus</span>
          </h1>
          <h2 className="hero-subtitle">
            Empowering Education Through Technology
          </h2>
          <p className="hero-text">
            Your trusted partner for comprehensive educational solutions —<br />
            providing academic and administrative excellence for schools and colleges.
          </p>
        </div>
      </section>
      <Progress />
      <Course />
    </>
  );
}
