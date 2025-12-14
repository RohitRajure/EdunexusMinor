// src/pages/mpboard/MPBoardClassNotes.jsx
import React from 'react';
import Card from '../../components/Card';
import { useParams, useNavigate } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';
import Navbar from '../../components/Navbar';

export default function MPBoardClassNotes() {
  const { classId } = useParams();
  const navigate = useNavigate();

  const subjects1to5 = ['Hindi', 'English', 'Mathematics', 'EVS'];
  const subjects6to10 = ['Hindi', 'English', 'Maths', 'Science', 'Social Science'];
  const subjects11to12 = ['Hindi', 'English', 'Optional Subject'];

  let subjects = [];
  if (classId <= 5) subjects = subjects1to5;
  else if (classId <= 10) subjects = subjects6to10;
  else subjects = subjects11to12;

  const colors = ['#28a745', '#20c997', '#17a2b8', '#198754', '#0dcaf0', '#6f42c1'];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#198754' }}>
          Class {classId} - Subjects
        </h2>
        <div className="grid">
          {subjects.map((subject, idx) => (
            <Card
              key={idx}
              Icon={FaBook}
              title={subject}
              desc="Click to open notes"
              color={colors[idx % colors.length]}
              onClick={() =>
                subject === 'Optional Subject'
                  ? navigate(`/notes/mpboard/${classId}/optional`)
                  : navigate(`/notes/mpboard/${classId}/subject/${subject.toLowerCase()}`)
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
