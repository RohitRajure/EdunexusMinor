import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CourseVideo.css";

export default function CourseVideo() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <h2>Video not found</h2>;
  }

  const { name, video } = state;
  const isYouTube = video.includes("youtube.com");

  // 🔥 Update progress in localStorage
  const updateProgress = (progress) => {
    const stored =
      JSON.parse(localStorage.getItem("learningProgress")) || {};

    stored[name] = progress;

    localStorage.setItem(
      "learningProgress",
      JSON.stringify(stored)
    );
  };

  // 🔥 When video finishes
  const handleVideoEnd = () => {
    updateProgress(100); // mark course as completed
  };

  return (
    <div className="video-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <h1>{name}</h1>

      <div className="video-container">
        {isYouTube ? (
          <iframe
            src={video}
            title={name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video controls onEnded={handleVideoEnd}>
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* Manual complete button for YouTube */}
      {isYouTube && (
        <button
          style={{
            marginTop: "20px",
            background: "#16a34a",
            color: "#fff",
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => updateProgress(100)}
        >
          Mark as Completed ✅
        </button>
      )}
    </div>
  );
}
