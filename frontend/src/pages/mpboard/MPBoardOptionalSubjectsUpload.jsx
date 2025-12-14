// src/pages/mpboard/OptionalSubjectsUpload.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import { FaFileAlt } from "react-icons/fa";

export default function MPBoardOptionalSubjectsUpload() {
  const { classId, stream } = useParams();
  const navigate = useNavigate();

  // SUBJECT MAPPING FOR MP BOARD OPTIONAL STREAMS
  const optionalSubjects = {
    art: ["History", "Geography", "Political Science", "Art & Drawing"],
    bio: ["Biology", "Physics", "Chemistry"],
    math: ["Mathematics", "Physics", "Computer Science"],
    commerce: ["Accountancy", "Business Studies", "Economics"],
  };

  const subjects = optionalSubjects[stream] || [];

  return (
    <>
      <Navbar />

      <main className="container">
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#198754",
          }}
        >
          MP Board Class {classId} – {stream.toUpperCase()} Subjects
        </h2>

        <div className="grid">
          {subjects.map((sub, i) => (
            <Card
              key={i}
              Icon={FaFileAlt}
              title={sub}
              desc={`View ${sub} notes`}
              color={`hsl(${(i * 55) % 360}, 65%, 45%)`}
              onClick={() =>
                navigate(
                  `/notes/mpboard/${classId}/subject/${sub
                    .toLowerCase()
                    .replace(/\s+/g, "_")}`
                )
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
