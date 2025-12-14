import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Progress.css";
import Navbar from "../../components/Navbar";

export default function Progress() {
  const userName = "Rohit";
  const navigate = useNavigate();

  // 🔹 Course → Video mapping (same as Course.jsx)
  const courseVideos = {
    "Cloud Computing": "https://www.youtube.com/embed/2LaAJq1lB1Q",
    "Full Stack Development": "https://www.youtube.com/embed/ZxKM3DCV2kE",
    "Data Science": "https://www.youtube.com/embed/X3paOmcrTjQ",
    "Python Programming": "https://www.youtube.com/embed/_uQrJ0TkZlc",
    "Machine Learning": "https://www.youtube.com/embed/GwIo3gDZCVQ",
    "Soft Skills & Interview Prep": "https://www.youtube.com/embed/2a7tQ9L9K8M",
    "Big Data Analytics": "https://www.youtube.com/embed/9s-vSeWej1U",
    "AI & ML in Finance": "https://www.youtube.com/embed/7eh4d6sabA0",
  };

  const defaultCourses = Object.keys(courseVideos);
  const [courses, setCourses] = useState([]);

  // 🔹 Load progress from localStorage
  useEffect(() => {
    const storedProgress =
      JSON.parse(localStorage.getItem("learningProgress")) || {};

    const updatedCourses = defaultCourses.map((course) => ({
      name: course,
      progress: storedProgress[course] || 0,
    }));

    setCourses(updatedCourses);
  }, []);

  const completed = courses.filter((c) => c.progress === 100).length;

  const averageProgress =
    courses.length > 0
      ? Math.round(
          courses.reduce((sum, c) => sum + c.progress, 0) / courses.length
        )
      : 0;

  // 🔥 CONTINUE LEARNING HANDLER
  const handleContinue = (courseName) => {
    navigate(`/courses/${courseName.replace(/\s+/g, "").toLowerCase()}`, {
      state: {
        name: courseName,
        video: courseVideos[courseName],
      },
    });
  };

  return (
    <>
      <section className="progress-section">
        <h1 className="progress-title">
          Hi {userName} 👋, Track Your Learning Journey
        </h1>

        {/* Summary */}
        <div className="progress-summary">
          <div className="summary-card">
            <h2>{courses.length}</h2>
            <p>Total Courses Enrolled</p>
          </div>
          <div className="summary-card">
            <h2>{completed}</h2>
            <p>Courses Completed</p>
          </div>
          <div className="summary-card">
            <h2>{averageProgress}%</h2>
            <p>Average Progress</p>
          </div>
        </div>

        {/* Progress Cards */}
        <div className="progress-grid">
          {courses.map((course, index) => (
            <div key={index} className="progress-card">
              <div className="progress-info">
                <h3>{course.name}</h3>
                <p>{course.progress}% completed</p>
              </div>

              <div className="progress-bar-container">
                <div
                  className="progress-bar"
                  style={{
                    width: `${course.progress}%`,
                    background:
                      course.progress === 100
                        ? "linear-gradient(90deg, #4ade80, #22c55e)"
                        : "linear-gradient(90deg, #38bdf8, #2563eb)",
                  }}
                ></div>
              </div>

              <button
                className="continue-btn"
                disabled={course.progress === 100}
                onClick={() => handleContinue(course.name)}
              >
                {course.progress === 100
                  ? "Completed ✅"
                  : "Continue Learning →"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
