// src/pages/mpboard/OptionalStreamSubjects.jsx
import React from 'react';
import Card from '../../components/Card';
import { useParams, useNavigate } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';
import Navbar from '../../components/Navbar';

export default function MPBoardOptionalStreamSubjects() {
  const { classId, stream } = useParams();
  const navigate = useNavigate();

  const subjectsByStream = {
    arts: ['History', 'Political Science', 'Geography', 'Sociology', 'Economics'],
    maths: ['Maths', 'Physics', 'Chemistry'],
    biology: ['Biology', 'Physics', 'Chemistry'],
    commerce: ['Accountancy', 'Business Studies', 'Economics'],
  };

  const subjects = subjectsByStream[stream.toLowerCase()] || [];
  const colors = ['#198754', '#20c997', '#28a745', '#17a2b8', '#6f42c1'];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#198754' }}>
          Class {classId} - {stream.charAt(0).toUpperCase() + stream.slice(1)} Subjects
        </h2>
        <div className="grid">
          {subjects.map((subj, idx) => (
            <Card
              key={idx}
              Icon={FaBook}
              title={subj}
              desc="Click to view notes"
              color={colors[idx % colors.length]}
              onClick={() =>
                navigate(`/notes/mpboard/${classId}/optional/${stream}/${subj.toLowerCase()}`)
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
