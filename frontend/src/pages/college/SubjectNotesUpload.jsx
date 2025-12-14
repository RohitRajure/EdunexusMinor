import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function SubjectNotesUpload() {
  const { collegeId, branch, semester, subjectName } = useParams();

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4 text-blue-600">
          {subjectName.replace("-", " ")} Notes
        </h2>
        <p className="text-gray-700">
          Notes for {subjectName.replace("-", " ")} ({branch}, {semester.replace("-", " ")}) at {collegeId.replace("-", " ")}.
        </p>
        <div className="mt-8 text-gray-500">
          🚧 Notes uploading feature coming soon!
        </div>
      </main>
    </>
  );
}
