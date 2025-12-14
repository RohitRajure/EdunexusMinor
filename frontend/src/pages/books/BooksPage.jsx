import React from "react";
import "./BooksPage.css";
import { FaBookOpen, FaAtom, FaBrain, FaLaptopCode, FaGlobeAsia, FaFlask, FaCalculator, FaFeatherAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function BooksPage() {
  const navigate = useNavigate();

  const books = [
    {
      title: "Science Explorer",
      desc: "Discover the wonders of physics, chemistry & biology.",
      icon: <FaAtom />,
      color: "#06b6d4",
    },
    {
      title: "Mind Mastery",
      desc: "Learn how the human brain works and improves learning.",
      icon: <FaBrain />,
      color: "#a855f7",
    },
    {
      title: "Coding Basics",
      desc: "Step into programming world with fun examples.",
      icon: <FaLaptopCode />,
      color: "#3b82f6",
    },
    {
      title: "World Atlas",
      desc: "Explore continents, oceans & global cultures.",
      icon: <FaGlobeAsia />,
      color: "#22c55e",
    },
    {
      title: "Chemistry Lab",
      desc: "Uncover amazing chemical reactions and facts.",
      icon: <FaFlask />,
      color: "#ef4444",
    },
    {
      title: "Math Magic",
      desc: "Tricks, puzzles, and fun ways to solve problems.",
      icon: <FaCalculator />,
      color: "#facc15",
    },
    {
      title: "Creative Writing",
      desc: "Develop writing skills & storytelling techniques.",
      icon: <FaFeatherAlt />,
      color: "#ec4899",
    },
    {
      title: "Open Library",
      desc: "Read from a wide range of academic resources.",
      icon: <FaBookOpen />,
      color: "#0ea5e9",
    },
  ];

  return (
    <div className="books-container">
      <button className="back-btn" onClick={() => window.history.back()}>
        ⬅ Back
      </button>

      <h1 className="books-title">📚 Explore Books</h1>

      <div className="books-grid">
        {books.map((book, index) => (
          <div
            key={index}
            className="book-card"
            style={{
              "--clr": book.color,
            }}
            onClick={() => alert(`${book.title} coming soon!`)}
          >
            <div className="icon">{book.icon}</div>
            <h3>{book.title}</h3>
            <p>{book.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
