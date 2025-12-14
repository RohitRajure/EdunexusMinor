import React, { useState } from "react";
import "./JokesPage.css";
import { FaLaughBeam } from "react-icons/fa";

export default function JokesPage() {
  const jokes = [
    "Why did the math book look sad? Because it had too many problems!",
    "Computer science students have too many bugs in their love life!",
    "Why was the equal sign so humble? Because he knew he wasn’t less than or greater than anyone else.",
    "Why did the physics teacher break up with the biology teacher? There was no chemistry!",
    "What’s a computer’s favorite snack? Microchips!",
    "Why did the student eat his homework? Because the teacher said it was a piece of cake!",
    "Why don’t programmers like nature? It has too many bugs!",
    "Why do chemistry teachers love jokes? Because they get a reaction!",
    "Parallel lines have so much in common… it’s a shame they’ll never meet!",
    "Why did the history book go to therapy? It couldn’t stop living in the past.",
    "I told my wife she should embrace her mistakes — she hugged me.",
    "Why don’t skeletons fight each other? They don’t have the guts.",
    "I tried to catch fog yesterday… Mist!",
    "I’m reading a book about anti-gravity — it’s impossible to put down!",
  ];

  const [joke, setJoke] = useState(jokes[0]);

  const getRandomJoke = () => {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    setJoke(jokes[randomIndex]);
  };

  return (
    <div className="jokes-container">
      <button className="back-btn" onClick={() => window.history.back()}>
        ⬅ Back
      </button>

      <h1 className="jokes-title">
        <FaLaughBeam className="joke-icon" /> Fun & Learning Jokes
      </h1>

      <div className="joke-card">
        <p className="joke-text">{joke}</p>
        <button className="joke-btn" onClick={getRandomJoke}>
          😂 Tell Me Another!
        </button>
      </div>
    </div>
  );
}
