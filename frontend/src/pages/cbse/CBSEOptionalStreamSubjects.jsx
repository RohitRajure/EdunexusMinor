import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Navbar from '../../components/Navbar';
import { FaBookOpen } from 'react-icons/fa';

export default function CBSEOptionalStreamSubjects() {
  const { classId, stream } = useParams();
  const navigate = useNavigate();

  const subjectsMap = {
    art: ['History', 'Geography', 'Political Science', 'English', 'Art & Drawing'],
    bio: ['Biology', 'Physics', 'Chemistry'],
    math: ['Mathematics', 'Physics', 'Computer Science'],
    commerce: ['Accountancy', 'Business Studies', 'Economics'],
  };

  const subjects = subjectsMap[stream] || [];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
          CBSE Class {classId} - {stream.charAt(0).toUpperCase() + stream.slice(1)} Subjects
        </h2>
        <div className="grid">
          {subjects.map((subj, idx) => (
            <Card
              key={idx}
              Icon={FaBookOpen}
              title={subj}
              desc={`View ${subj} notes`}
              color={`hsl(${(idx * 60) % 360}, 70%, 50%)`}
              onClick={() => navigate(`/notes/cbse/${classId}/subject/${subj.toLowerCase()}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
