// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// CBSE
import CBSENotes from './pages/cbse/CBSENotes';
import CBSEClassNotes from './pages/cbse/CBSEClassNotes';
import CBSENotesUpload from './pages/cbse/CBSENotesUpload';
import CBSEOptionalSubjects from './pages/cbse/CBSEOptionalSubjects';
import CBSEOptionalStreamSubjects from './pages/cbse/CBSEOptionalStreamSubjects';
import CBSEOptionalSubjectsUpload from './pages/cbse/CBSEOptionalSubjectsUpload';

// MPBoard
import MPBoardNotes from './pages/mpboard/MPBoardNotes';
import MPBoardClassNotes from './pages/mpboard/MPBoardClassNotes';
import MPBoardNotesUpload from './pages/mpboard/MPBoardNotesUpload';
import MPBoardOptionalSubjects from './pages/mpboard/MPBoardOptionalSubjects';
import MPBoardOptionalStreamSubjects from './pages/mpboard/MPBoardOptionalStreamSubjects';
import MPBoardOptionalSubjectsUpload from './pages/mpboard/MPBoardOptionalSubjectsUpload';

// College
import CollegeNotes from './pages/college/CollegeNotes';
import CollegeBranches from './pages/college/CollegeBranches';
import Semesters from './pages/college/Semesters';
import Subjects from './pages/college/Subjects';
import SubjectNotesUpload from './pages/college/SubjectNotesUpload';

// University
import UniversityList from "./pages/university/UniversityList";
import UniversityBranch from "./pages/university/UniversityBranch";
import UniversitySemester from "./pages/university/UniversitySemester";
import UniversitySubject from "./pages/university/UniversitySubject";
import UniversityNotesView from "./pages/university/SubjectNotesView";


// Alarm
import AlarmHome from "./pages/alarm/AlarmHome";

// Celendar
import CalendarPage from "./pages/calendar/CalendarPage";

// Time-Table
import TimetablePage from './pages/timetable/TimetablePage';

// Reminder
import ReminderPage from './pages/reminder/ReminderPage';

import BooksPage from "./pages/books/BooksPage";
import JokesPage from './pages/jokes/JokesPage';
import Coding from './pages/coding/Coding';
import MindMap from "./pages/mindmap/MindMap";
import MathSolver from "./pages/mathsolver/MathSolver";
import ChemistryLab from './pages/chemistrylab/ChemistryLab';
import Geography from './pages/geography/Geography';
import Writing from './pages/writing/Writing';

// Other Pages
import Home from './pages/Home';
import Notes from './pages/Notes';
import About from './pages/about/About';
import Vision from './pages/Vision';
import Contact from './pages/contact/Contact';
import SignUp from './pages/auth/SignUp';
import SignIn from './pages/auth/SignIn';
import Course from './pages/courses/Course';
import Progress from './pages/progress/Progress';
import Certificates from './pages/certificates/Certificates';
import Ideas from './pages/ideas/Ideas';
import Chatbot from "./pages/chatbot/Chatbot";
import Other from './pages/others/Other';
import CourseVideo from "./pages/courses/CourseVideo";


function App() {
  return (
    <Router>
      {/* Navbar stays across all pages */}

      <Routes>
        {/* Home & Static Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/about" element={<About />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />

        <Route path="/courses" element={<Course />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/other" element={<Other />} />
        <Route path="/courses/:courseId" element={<CourseVideo />} />

        {/*CBSE Routes*/}
        <Route path="/notes/cbse" element={<CBSENotes />} />
        <Route path="/notes/cbse/:classId" element={<CBSEClassNotes />} />
        <Route path="/notes/cbse/:classId/subject/:subjectName" element={<CBSENotesUpload />} />
        <Route path="/notes/cbse/:classId/optional" element={<CBSEOptionalSubjects />} />
        <Route path="/notes/cbse/:classId/optional/:stream" element={<CBSEOptionalStreamSubjects />} />
        <Route path="/notes/cbse/:classId/optional/:stream/:subjectName" element={<CBSEOptionalSubjectsUpload />} />

        {/* MPBoard */}
        <Route path="/notes/mpboard" element={<MPBoardNotes />} />
        <Route path="/notes/mpboard/:classId" element={<MPBoardClassNotes />} />
        <Route path="/notes/mpboard/:classId/subject/:subjectName" element={<MPBoardNotesUpload />} />
        <Route path="/notes/mpboard/:classId/optional" element={<MPBoardOptionalSubjects />} />
        <Route path="/notes/mpboard/:classId/optional/:stream" element={<MPBoardOptionalStreamSubjects />} />
        <Route path="/notes/mpboard/:classId/optional/:stream/:subjectName" element={<MPBoardOptionalSubjectsUpload />} />

        {/* College Notes */}
        <Route path="/notes/college" element={<CollegeNotes />} />
        <Route path="/notes/college/:collegeId" element={<CollegeBranches />} />
        <Route path="/notes/college/:collegeId/:branch" element={<Semesters />} />
        <Route path="/notes/college/:collegeId/:branch/:semester" element={<Subjects />} />
        <Route path="/notes/college/:collegeId/:branch/:semester/:subjectName" element={<SubjectNotesUpload />} />

        {/*University Notes */}
        <Route path="/notes/university" element={<UniversityList />} />
        <Route path="/notes/university/:universityName" element={<UniversityBranch />} />
        <Route path="/notes/university/:universityName/:branch/semesters" element={<UniversitySemester />} />
        <Route path="/notes/university/:universityName/:branch/:semester/subjects" element={<UniversitySubject />} />
        <Route path="/notes/university/:universityName/:branch/:semester/:subject/view" element={<UniversityNotesView />} />


        {/* Alarm */}
        <Route path="/alarm" element={<AlarmHome />} />

        {/* Celendar */}
        <Route path="/calendar" element={<CalendarPage />} />

        {/* TimeTable */}
        <Route path='/timetable' element={<TimetablePage />} />

        {/* Reminder */}
        <Route path='/reminder' element={<ReminderPage />} />

        <Route path="/books" element={<BooksPage />} />
        <Route path="/jokes" element={<JokesPage />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/mindmap" element={<MindMap />} />
        <Route path="/mathsolver" element={<MathSolver />} />
        <Route path="/chemistrylab" element={<ChemistryLab />} />
        <Route path="/geography" element={<Geography />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/ideas" element={<Ideas />} />

        {/* Fallback */}
        <Route path="*" element={<h2 style={{ textAlign: 'center' }}>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
