import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Navbar from '../../components/Navbar';
import { FaBookOpen, FaFolderOpen } from 'react-icons/fa';

export default function CBSEClassNotes() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const classNum = parseInt(classId);

  let subjects = [];
  let showOptional = false;

  if (classNum <= 5) {
    subjects = [
      { name: 'Mathematics', color: '#007bff' },
      { name: 'English', color: '#17a2b8' },
      { name: 'Hindi', color: '#fd7e14' },
      { name: 'EVS', color: '#28a745' },
    ];
  } else if (classNum <= 10) {
    subjects = [
      { name: 'Mathematics', color: '#007bff' },
      { name: 'Science', color: '#28a745' },
      { name: 'English', color: '#17a2b8' },
      { name: 'Social Science', color: '#fd7e14' },
      { name: 'Hindi', color: '#dc3545' },
      { name: 'Sanskrit', color: '#6f42c1' },
    ];
  } else {
    subjects = [
      { name: 'Hindi', color: '#fd7e14' },
      { name: 'English', color: '#6610f2' },
    ];
    showOptional = true;
  }

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>CBSE Class {classId} Subjects</h2>
        <div className="grid">
          {subjects.map((subject, idx) => (
            <Card
              key={idx}
              Icon={FaBookOpen}
              title={subject.name}
              desc={`View ${subject.name} notes`}
              color={subject.color}
              onClick={() => navigate(`/notes/cbse/${classId}/subject/${subject.name.toLowerCase()}`)}
            />
          ))}
          {showOptional && (
            <Card
              Icon={FaFolderOpen}
              title="Optional Subjects"
              desc="Art, Bio, Math, Commerce"
              color="#ffc107"
              onClick={() => navigate(`/notes/cbse/${classId}/optional`)}
            />
          )}
        </div>
      </main>
    </>
  );
}
