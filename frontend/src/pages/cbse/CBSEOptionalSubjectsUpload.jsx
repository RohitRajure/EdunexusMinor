import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Navbar from '../../components/Navbar';
import { FaFileAlt } from 'react-icons/fa';

export default function CBSEOptionalSubjectsUpload() {
  const { classId, stream } = useParams();
  const navigate = useNavigate();

  const notesMap = {
    art: ['History', 'Geography', 'Political Science', 'English', 'Art & Drawing'],
    bio: ['Biology', 'Physics', 'Chemistry'],
    math: ['Mathematics', 'Physics', 'Computer Science'],
    commerce: ['Accountancy', 'Business Studies', 'Economics'],
  };

  const notes = notesMap[stream] || [];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
          Class {classId} - {stream.charAt(0).toUpperCase() + stream.slice(1)} Subjects
        </h2>
        <div className="grid">
          {notes.map((note, idx) => (
            <Card
              key={idx}
              Icon={FaFileAlt}
              title={note}
              desc={`View ${note} notes`}
              color={`hsl(${(idx * 60) % 360}, 70%, 50%)`}
              onClick={() => navigate(`/notes/cbse/${classId}/subject/${note.toLowerCase()}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
