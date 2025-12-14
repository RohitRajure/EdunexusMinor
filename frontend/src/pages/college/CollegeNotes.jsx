import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import { FaUniversity } from "react-icons/fa";

export default function CollegeNotes() {
  const navigate = useNavigate();

  const colleges = [
    { name: "IIT Bombay", color: "bg-blue-500" },
    { name: "NIT Trichy", color: "bg-green-500" },
    { name: "VIT Vellore", color: "bg-purple-500" },
    { name: "SRM University", color: "bg-orange-500" },
    { name: "Pune University", color: "bg-pink-500" },
  ];

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6">
        <h2 className="text-center text-3xl font-bold mb-6">College Notes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {colleges.map((college, i) => (
            <Card
              key={i}
              Icon={FaUniversity}
              title={college.name}
              desc="Click to view branches"
              color={college.color}
              onClick={() => navigate(`/notes/college/${college.name.replace(/\s+/g, "-").toLowerCase()}`)}
            />
          ))}
        </div>
      </main>
    </>
  );
}
