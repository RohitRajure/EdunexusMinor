import React from 'react';
import Card from '../components/Card';
import { FaBook, FaSchool, FaFileAlt, FaLaptop, FaUniversity } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Notes() {
  const navigate = useNavigate();

  const noteCategories = [
    { title: 'CBSE Notes', desc: 'Board exam notes & summaries', Icon: FaSchool, color: '#6f42c1', path: '/notes/cbse'},
    { title: 'MPBoard Notes', desc: 'State board notes & solutions', Icon: FaFileAlt, color: '#20c997', path: '/notes/mpboard' },
    { title: 'College Notes', desc: 'Engineering & degree notes', Icon: FaLaptop, color: '#fd7e14', path: '/notes/college' },
    { title: 'University Notes', desc: 'Masters & professional notes', Icon: FaUniversity, color: '#17a2b8', path: '/notes/university' },
  ];

  return (
    <>
      <Navbar />
      <main className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Notes Categories</h2>
        <div className="grid">
          {noteCategories.map((note, index) => (
            <Card
              key={index}
              Icon={note.Icon}
              title={note.title}
              desc={note.desc}
              color={note.color}
              onClick={() => {
                if (note.path) navigate(note.path);
                else alert(note.title + ' coming soon!');
              }}
            />
          ))}
        </div>
      </main>
    </>

  );
}
