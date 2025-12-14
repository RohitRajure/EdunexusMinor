import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Navbar from '../../components/Navbar';
import { FaBook } from 'react-icons/fa';

export default function CBSENotes() {
  const navigate = useNavigate();

  const classes = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>CBSE Notes</h2>
        <div className="grid">
          {classes.map((cls) => (
            <Card
              key={cls}
              Icon={FaBook}
              title={`Class ${cls}`}
              desc={`View notes for Class ${cls}`}
              color={`hsl(${cls * 30}, 70%, 50%)`}
              onClick={() => navigate(`/notes/cbse/${cls}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
