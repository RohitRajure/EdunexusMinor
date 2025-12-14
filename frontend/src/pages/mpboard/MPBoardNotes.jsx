// src/pages/mpboard/MPBoardNotes.jsx
import React from 'react';
import Card from '../../components/Card';
import { useNavigate } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';
import Navbar from '../../components/Navbar';

export default function MPBoardNotes() {
  const navigate = useNavigate();

  const classes = Array.from({ length: 12 }, (_, i) => i + 1);
  const colors = [
    '#20c997', '#28a745', '#17a2b8', '#198754', '#6f42c1', '#007bff',
    '#6610f2', '#fd7e14', '#ffc107', '#6c757d', '#0dcaf0', '#d63384'
  ];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#198754' }}>
          MP Board - Choose Your Class
        </h2>
        <div className="grid">
          {classes.map((cls, index) => (
            <Card
              key={index}
              Icon={FaBook}
              title={`Class ${cls}`}
              desc="Click to view notes"
              color={colors[index % colors.length]}
              onClick={() => navigate(`/notes/mpboard/${cls}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
