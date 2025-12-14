import React from "react";
import Navbar from "../../components/Navbar";
import CardGrid from "../../components/CardGrid";
import "../Home.css";

export default function Other() {
  const handleOpenNotes = () => {
    console.log("Opening Notes...");
    alert("Opening Notes...");
  };

  return (
    <>
      <Navbar />
      <main className="container mx-auto p-6">
        <CardGrid onOpenNotes={handleOpenNotes} />
      </main>
    </>
  );
}
