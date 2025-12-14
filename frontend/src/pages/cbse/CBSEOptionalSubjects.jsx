import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Navbar from '../../components/Navbar';
import { FaBookOpen } from 'react-icons/fa';

export default function CBSEOptionalSubjects() {
  const { classId } = useParams();
  const navigate = useNavigate();

  const streams = [
    { name: 'Art', color: '#fd7e14' },
    { name: 'Bio', color: '#28a745' },
    { name: 'Math', color: '#007bff' },
    { name: 'Commerce', color: '#6610f2' },
  ];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>CBSE Class {classId} Optional Subjects</h2>
        <div className="grid">
          {streams.map((stream, idx) => (
            <Card
              key={idx}
              Icon={FaBookOpen}
              title={stream.name}
              desc={`View ${stream.name} subjects`}
              color={stream.color}
              onClick={() => navigate(`/notes/cbse/${classId}/optional/${stream.name.toLowerCase()}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
