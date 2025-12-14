import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './UniversityCard.css';
import Navbar from '../../components/Navbar';

export default function UniversitySemester() {
  const { universityName, branch } = useParams();
  const navigate = useNavigate();

  const semesters = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);

  return (
    <>
      <Navbar />
      <div className="university-container">
        <h2 className="uni-heading">{branch} - Select Semester</h2>
        <div className="uni-grid">
          {semesters.map((s, i) => (
            <div
              key={i}
              className="uni-card semester"
              onClick={() => navigate(`/notes/university/${universityName}/${branch}/${s}/subjects`)}
            >
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
