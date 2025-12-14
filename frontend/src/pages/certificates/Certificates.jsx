import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { generateCertificatePDF } from "../../utils/generateCertificate";
import "./Certificates.css";

export default function Certificates() {
  const user = "Rohit";
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const progress =
      JSON.parse(localStorage.getItem("learningProgress")) || {};

    const completed = Object.keys(progress).filter(
      (c) => progress[c] === 100
    );

    const generated = completed.map((course, i) => ({
      id: `EDU-${Date.now()}-${i}`,
      course,
      date: new Date().toDateString(),
    }));

    setCerts(generated);
  }, []);

  const download = (c) => {
    const pdf = generateCertificatePDF(user, c.course, c.id);
    pdf.save(`${c.course}.pdf`);
  };

  return (
    <>
      <Navbar />
      <section className="cert-page">
        <h1 className="cert-heading">🎓 Your Certificates</h1>

        {certs.length === 0 ? (
          <p className="no-cert">No certificates earned yet.</p>
        ) : (
          <div className="cert-grid">
            {certs.map((c) => (
              <div key={c.id} className="cert-card">
                <div className="cert-left">
                  <div className="cert-icon">📜</div>
                </div>

                <div className="cert-right">
                  <h3>{c.course}</h3>
                  <p className="cert-date">Issued on {c.date}</p>

                  <button onClick={() => download(c)}>
                    ⬇ Download Certificate
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );

}
