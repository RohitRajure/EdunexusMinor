// src/components/CardGrid.jsx
import React from 'react';
import Card from './Card';
import { 
  FaBook, FaClock, FaCalendarAlt, FaClipboardList, FaBell, 
  FaChartLine, FaLaughBeam, FaGraduationCap, FaLaptopCode, FaBrain,
  FaFlask, FaCalculator, FaGlobe, FaPenFancy, FaLightbulb, FaHandsHelping
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function CardGrid({ onOpenNotes }) {
  const navigate = useNavigate();

  const cards = [
    { title: 'Notes', desc: 'NCERT, CBSE, MPBoard', Icon: FaBook, action: onOpenNotes, color: '#007bff' },
    { title: 'Alarm', desc: 'Study alarms & reminders', Icon: FaClock, color: '#ff6b6b', path: '/alarm' },
    { title: 'Calendar', desc: 'Academic calendar', Icon: FaCalendarAlt, color: '#6f42c1', path: '/calendar' },
    { title: 'Timetable', desc: 'Plan your week', Icon: FaClipboardList, color: '#20c997', path: '/timetable' },
    { title: 'Reminder', desc: 'Task reminders', Icon: FaBell, color: '#fd7e14' , path: '/reminder'},
    { title: 'Progress', desc: 'Track scores', Icon: FaChartLine, color: '#17a2b8' , path: '/progress'},
    { title: 'Books', desc: 'Comics & storybooks', Icon: FaGraduationCap, color: '#ffc107', path: '/books'},
    { title: 'Jokes', desc: 'Subject jokes', Icon: FaLaughBeam, color: '#e83e8c' , path: '/jokes'},
    { title: 'Coding', desc: 'Programming practice', Icon: FaLaptopCode, color: '#6610f2' , path: '/coding'},
    { title: 'Mind Map', desc: 'Improve memory & learning', Icon: FaBrain, color: '#fd7e14' , path: '/mindmap'},
    { title: 'Chemistry Lab', desc: 'Experiments & Fun', Icon: FaFlask, color: '#6c757d', path: '/chemistrylab'},
    { title: 'Math Solver', desc: 'Formulas & Tricks', Icon: FaCalculator, color: '#0dcaf0' , path: '/mathsolver'},
    { title: 'Geography', desc: 'Maps & Learning', Icon: FaGlobe, color: '#198754', path: '/geography' },
    { title: 'Writing', desc: 'Improve Writing Skills', Icon: FaPenFancy, color: '#dc3545' , path: '/writing'},
    { title: 'Ideas', desc: 'Creative Thinking & Tips', Icon: FaLightbulb, color: '#fd7e14', path: '/ideas' },
    { title: 'Help & Mentoring', desc: 'Get support & guidance', Icon: FaHandsHelping, color: '#6610f2' },
  ];

  return (
    <div className="w-full flex justify-center px-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 max-w-7xl">
        {cards.map((c, i) => (
          <div key={i} className="aspect-square flex justify-center items-center">
            <Card
              Icon={c.Icon}
              title={c.title}
              desc={c.desc}
              color={c.color}
              onClick={() => {
                if (c.path) navigate(c.path);
                else if (c.action) c.action();
                else alert(c.title + ' coming soon!');
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
