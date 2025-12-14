import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import { FaBook } from "react-icons/fa";

export default function Semesters() {
  const { collegeId, branch } = useParams();
  const navigate = useNavigate();

  const semesters = Array.from({ length: 8 }, (_, i) => ({
    name: `Semester ${i + 1}`,
    color: ["bg-blue-400", "bg-green-400", "bg-purple-400", "bg-orange-400"][i % 4],
  }));

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6">
        <h2 className="text-center text-2xl font-semibold mb-6">
          {branch} - Semesters
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {semesters.map((sem, i) => (
            <Card
              key={i}
              Icon={FaBook}
              title={sem.name}
              desc="View subjects"
              color={sem.color}
              onClick={() =>
                navigate(`/notes/college/${collegeId}/${branch}/${sem.name.toLowerCase().replace(" ", "-")}`)
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
