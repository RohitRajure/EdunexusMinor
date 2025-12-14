import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './UniversityCard.css';
import Navbar from '../../components/Navbar';

export default function UniversitySubject() {
  const { universityName, branch, semester } = useParams();
  const navigate = useNavigate();

  // 🔥 Convert "1" → "SEMESTER 1"
  const formattedSemester =
    semester.toUpperCase().includes("SEMESTER")
      ? semester.toUpperCase()
      : `SEMESTER ${semester}`;

  // 🎓 Semester–wise Subjects
  const semesterSubjects = {
    "SEMESTER 1": [
      "Mathematics  I",
      "Engineering Chemistry",
      "Basic Electrical Engineering",
      "Engineering Graphics",
      "English for Communication",
    ],
    "SEMESTER 2": [
      "Mathematics  II",
      "Engineering Physics",
      "Basic Mechanical Engineering",
      "Basic Civil Engineering",
      "Basic Computer Engineering",
    ],
    "SEMESTER 3": [
      "Discrete Mathematics",
      "Data Structures and Algorithms",
      "Digital System",
      "EEE",
      "Object Oriented Programming and Methodology",
    ],
    "SEMESTER 4": [
      "Mathematics  III",
      "Operating Systems",
      "Computer Organization and Architechture",
      "Software Engineering",
      "Analysis of Algorithim Design",
    ],
    "SEMESTER 5": [
      "Theory of Computation",
      "Data Base Management System",
      "Data Analytics",
      "Internet and Web Technology",
      "Machine Learning Basics",
      "Cyber Security",
    ],
    "SEMESTER 6": [
      "Machine Learning Core",
      "Computer Networks",
      "Compiler Design",
      "Project Management",
    ],
    "SEMESTER 7": [
      "Wireless And Mobile Computing",
      "Software Architecture",
      "Cryptography And Information Security",
      "Big Data",
      "Data Mining",
    ],
    "SEMESTER 8": [
      "Internet of Things",
      "Cloud Computing",
      "Image Processing",
    ]
  };

  const subjects = semesterSubjects[formattedSemester] || [];

  return (
    <>
      <Navbar />
      <div className="university-container">
        <h2 className="uni-heading">{formattedSemester} – Subjects</h2>

        <div className="uni-grid">
          {subjects.length === 0 && (
            <p style={{ color: "red", fontSize: "18px", marginTop: "20px" }}>
              No subjects found — semester key mismatch
            </p>
          )}

          {subjects.map((sub, index) => (
            <div
              key={index}
              className="uni-card subject"
              onClick={() =>
                navigate(
                  `/notes/university/${universityName}/${branch}/${formattedSemester}/${sub}/view`
                )
              }
            >
              <h3>{sub}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
