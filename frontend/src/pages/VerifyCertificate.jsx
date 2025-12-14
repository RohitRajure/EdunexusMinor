import React, { useState } from "react";

export default function VerifyCertificate() {
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null);

  const verify = () => {
    const data =
      JSON.parse(localStorage.getItem("issuedCertificates")) || [];

    const found = data.find((c) => c.id === certId);
    setResult(found || "invalid");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Verify Certificate</h2>

      <input
        placeholder="Enter Certificate ID"
        value={certId}
        onChange={(e) => setCertId(e.target.value)}
      />

      <button onClick={verify}>Verify</button>

      {result === "invalid" && <p>❌ Invalid Certificate</p>}

      {result && result !== "invalid" && (
        <div>
          <p>✅ Valid Certificate</p>
          <p>Name: {result.user}</p>
          <p>Course: {result.course}</p>
        </div>
      )}
    </div>
  );
}
