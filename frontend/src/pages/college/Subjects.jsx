import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import { FaFileAlt } from "react-icons/fa";

export default function Subjects() {
  const { collegeId, branch, semester } = useParams();
  const navigate = useNavigate();

  const subjects = [
    "Mathematics",
    "Physics",
    "Programming",
    "Electronics",
    "Engineering Drawing",
  ];

  const colors = ["bg-blue-400", "bg-green-400", "bg-yellow-400", "bg-purple-400", "bg-orange-400"];

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6">
        <h2 className="text-center text-2xl font-semibold mb-6">
          {branch} - {semester.replace("-", " ")} Subjects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {subjects.map((subject, i) => (
            <Card
              key={i}
              Icon={FaFileAlt}
              title={subject}
              desc="Click to open notes"
              color={colors[i % colors.length]}
              onClick={() =>
                navigate(`/notes/college/${collegeId}/${branch}/${semester}/${subject.toLowerCase().replace(/\s+/g, "-")}`)
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
