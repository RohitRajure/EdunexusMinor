// src/pages/coding/Coding.jsx
import React, { useState, useEffect } from "react";
import "./Coding.css";
import { FaHtml5, FaCss3Alt, FaJs, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Coding() {
  const navigate = useNavigate();
  const [html, setHtml] = useState("<h1>Welcome To Edunexus!</h1>");
  const [css, setCss] = useState("h1 { color: #0e0f0fff; text-align: center; }");
  const [js, setJs] = useState("console.log('Welcome to the mini playground!');");
  const [srcDoc, setSrcDoc] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      const code = `
        <html>
          <style>${css}</style>
          <body>${html}</body>
          <script>${js}<\/script>
        </html>
      `;
      setSrcDoc(code);
    }, 300);
    return () => clearTimeout(timeout);
  }, [html, css, js]);

  return (
    <div className="coding-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <h1 className="title">💻 Coding Playground</h1>
      <p className="subtitle">Write your HTML, CSS, and JavaScript below 👇</p>

      <div className="editors">
        <div className="editor">
          <div className="editor-header html"><FaHtml5 /> HTML</div>
          <textarea value={html} onChange={(e) => setHtml(e.target.value)} />
        </div>

        <div className="editor">
          <div className="editor-header css"><FaCss3Alt /> CSS</div>
          <textarea value={css} onChange={(e) => setCss(e.target.value)} />
        </div>

        <div className="editor">
          <div className="editor-header js"><FaJs /> JS</div>
          <textarea value={js} onChange={(e) => setJs(e.target.value)} />
        </div>
      </div>

      <div className="output-container">
        <iframe
          srcDoc={srcDoc}
          title="output"
          sandbox="allow-scripts"
          frameBorder="0"
          className="output"
        />
      </div>
    </div>
  );
}
