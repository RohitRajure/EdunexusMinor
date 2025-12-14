import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UniversityCard.css'; 
import Navbar from '../../components/Navbar';

export default function UniversityList() {
  const navigate = useNavigate();

  const universities = [
    'Rajiv Gandhi Prodhyogiky Vishwavidhyalay',
    'Devi Ahilya Vishwavidyalaya',
    'Indira Gandhi National Tribal University',
    'Awadhesh Pratap Singh University',
    'Barkatullah University',
    'Dr. Hari Singh Gour Vishwavidyalaya',
    'Jawaharlal Nehru Krishi Vishwavidyalaya',
    'Amity Online',
    'Avantika University',
    'ITM University Gwalior',
    'AKS University',
    'Dr. A.P.J. Abdul Kalam University',
    'Jiwaji University',
    'Madhya Pradesh Bhoj Open University',
    'Atal Bihari Vajpayee Hindi Vishwavidyalaya',
    'Indian Institute of Science Education and Research Bhopal (IISERB)',
    'Indian Institute of Technology Indore',
    'Jaypee University of Engineering and Technology',
    'Vikram University',
    'Atal Bihari Vajpayee Indian Institute of Information Technology and Management Gwalior',
    'Jagran Lakecity University',
    'LNCT University',
    'Mahatma Gandhi Chitrakoot Gramoday University',
    'Mansarovar Global University',
    'National Law Institute University'
  ];

  return (
    <>
      <Navbar />
      <div className="university-container">
        <h2 className="uni-heading">🏛️ Universities in Madhya Pradesh</h2>
        <p className="uni-subtext">Select a university to view its branches and notes.</p>

        <div className="uni-grid">
          {universities.map((u, i) => (
            <div
              key={i}
              className="uni-card"
              onClick={() => navigate(`/notes/university/${encodeURIComponent(u)}`)}
            >
              <h3 className="uni-title">{u}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
