import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './UniversityBranch.css';
import Navbar from '../../components/Navbar';

export default function UniversityBranch() {
  const { universityName } = useParams();
  const navigate = useNavigate();

  const branches = [
    'Computer Science Engineering',
    'Information Technology',
    'Electronics and Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Artificial Intelligence & Data Science',
    'Chemical Engineering',
    'Biotechnology',
  ];

  return (
    <>
      <Navbar />
      <div className="branch-container">
        <h2 className="branch-heading">Branches in {universityName}</h2>

        <div className="branch-grid">
          {branches.map((branch, i) => (
            <div
              key={i}
              className="branch-card"
              onClick={() =>
                navigate(`/notes/university/${universityName}/${branch}/semesters`)
              }
            >
              <div className="branch-card-inner">
                <h3 className="branch-title">{branch}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
