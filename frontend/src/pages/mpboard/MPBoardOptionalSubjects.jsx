// src/pages/mpboard/OptionalSubjects.jsx
import React from 'react';
import Card from '../../components/Card';
import { useParams, useNavigate } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';
import Navbar from '../../components/Navbar';

export default function MPBoardOptionalSubjects() {
  const { classId } = useParams();
  const navigate = useNavigate();

  const streams = ['Arts', 'Commerce', 'Maths', 'Biology'];
  const colors = ['#20c997', '#28a745', '#17a2b8', '#198754'];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#198754' }}>
          Class {classId} - Optional Streams
        </h2>
        <div className="grid">
          {streams.map((stream, idx) => (
            <Card
              key={idx}
              Icon={FaBook}
              title={stream}
              desc="Click to view subjects"
              color={colors[idx % colors.length]}
              onClick={() => navigate(`/notes/mpboard/${classId}/optional/${stream.toLowerCase()}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
