import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import { FaLaptopCode, FaCogs, FaBuilding, FaMicrochip, FaFlask } from "react-icons/fa";

export default function CollegeBranches() {
  const { collegeId } = useParams();
  const navigate = useNavigate();

  const branches = [
    { name: "Computer Science", Icon: FaLaptopCode, color: "bg-blue-500" },
    { name: "Mechanical", Icon: FaCogs, color: "bg-green-500" },
    { name: "Civil", Icon: FaBuilding, color: "bg-orange-500" },
    { name: "Electronics", Icon: FaMicrochip, color: "bg-purple-500" },
    { name: "Chemical", Icon: FaFlask, color: "bg-pink-500" },
  ];

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6">
        <h2 className="text-center text-2xl font-semibold mb-6">
          Branches in {collegeId.replace("-", " ")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {branches.map((branch, i) => (
            <Card
              key={i}
              Icon={branch.Icon}
              title={branch.name}
              desc="View semesters"
              color={branch.color}
              onClick={() =>
                navigate(`/notes/college/${collegeId}/${branch.name.toLowerCase()}`)
              }
            />
          ))}
        </div>
      </main>
    </>
  );
}
