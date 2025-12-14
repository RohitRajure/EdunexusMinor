// src/pages/mpboard/NotesUpload.jsx
import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function MPBoardNotesUpload() {
  const { classId, subjectName } = useParams();

  const formattedSubject =
    subjectName.charAt(0).toUpperCase() + subjectName.slice(1);

  // -------------------------------
  // MP BOARD SEPARATE PDF LINKS
  // KEYS START WITH "mpclass"
  // -------------------------------
const pdfLinks = {
  // =============================
  // CLASS 1
  // =============================
  mpclass1_mathematics: "https://drive.google.com/file/d/1er-rlRtNRMQW0cswUoy-OSraONxkJkui/preview",
  mpclass1_english: "",
  mpclass1_hindi: "",
  mpclass1_evs: "",

  // =============================
  // CLASS 2
  // =============================
  mpclass2_mathematics: "",
  mpclass2_english: "",
  mpclass2_hindi: "",
  mpclass2_evs: "",

  // =============================
  // CLASS 3
  // =============================
  mpclass3_mathematics: "",
  mpclass3_english: "",
  mpclass3_hindi: "",
  mpclass3_evs: "",

  // =============================
  // CLASS 4
  // =============================
  mpclass4_mathematics: "",
  mpclass4_english: "",
  mpclass4_hindi: "",
  mpclass4_evs: "",

  // =============================
  // CLASS 5
  // =============================
  mpclass5_mathematics: "",
  mpclass5_english: "",
  mpclass5_hindi: "",
  mpclass5_evs: "",

  // =============================
  // CLASS 6
  // =============================
  mpclass6_mathematics: "https://drive.google.com/file/d/1wqeDlvKJ1t1EfF56ItOMGtwFc0maDREC/preview",
  mpclass6_science: "",
  mpclass6_english: "",
  mpclass6_social_science: "",
  mpclass6_hindi: "",
  mpclass6_sanskrit: "",

  // =============================
  // CLASS 7
  // =============================
  mpclass7_mathematics: "https://drive.google.com/file/d/1hPnUkujQqHYfMU25f0QtToA77JSYn5cI/preview",
  mpclass7_science: "https://drive.google.com/file/d/1FtSSqdMuzstWeFahWrTzd8W-zWCfPT9d/preview",
  mpclass7_english: "https://drive.google.com/file/d/1v5igEAbHW5dwlDtkJ4ht0WFYlSm9FM9c/preview",
  mpclass7_social_science: "https://drive.google.com/file/d/13fwifvNiTDs10RTquQywguxIi89l3a3Z/preview",
  mpclass7_hindi: "https://drive.googl/preview1AHz7V_jKLLzJlEMtICyzrkja8e9qZzyv/preview",
  mpclass7_sanskrit: "",

  // =============================
  // CLASS 8
  // =============================
  mpclass8_mathematics: "https://drive.google.com/open?id=1ipkIKwYcY-s1rCCX98vCv7nb4GWwna6T/preview",
  mpclass8_science: "https://drive.google.com/open?id=16FH_rjV_vbxA3Ij0OMYZ8s0-Z-U5jcdR/preview",
  mpclass8_english: "https://drive.google.com/file/d/1SKLWGjWACBBU3pzp6zAsPxwgl_1eWYn1/preview",
  mpclass8_social_science: "https://drive.google.com/open?id=1D5RIpK58AH2Z92MPhQrHYAEqjqn28bDB/preview",
  mpclass8_hindi: "",
  mpclass8_sanskrit: "",

  // =============================
  // CLASS 9
  // =============================
  mpclass9_mathematics: "https://drive.google.com/file/d/1Wz451BZ9pndc6tUa97lsgJE_rdkJjzmI/preview",
  mpclass9_science: "https://drive.google.com/file/d/1KSS5QVLbQhUaZ2Fzmx2phpYfrd_IQz7D/preview",
  mpclass9_english: "https://drive.google.com/file/d/11Jox7MvFN3Jg31vegrcwfV3GXmSa8k8h/preview",
  mpclass9_social_science: "https://drive.google.com/file/d/1ikix8n7GSrQAK9Y4KovMCRbvWGnRVxi3/preview",
  mpclass9_hindi: "",
  mpclass9_sanskrit: "",

  // =============================
  // CLASS 10
  // =============================
  mpclass10_mathematics: "https://drive.google.com/file/d/1IFULB1lKHAuwXSTGUsTRJrHfOmotqcdb/preview",
  mpclass10_science: "https://drive.google.com/file/d/1Be2itotcSj4oILvzoeNcF5p8010DxcDl/preview",
  mpclass10_english: "https://drive.google.com/file/d/1ehv2xCOtmnJA5NiPB0BVxnAdY5_ocIms/preview",
  mpclass10_social_science: "https://drive.google.com/file/d/1ocJ_nyoqwFVTvqfENTf000IJH5rPkADs/preview",
  mpclass10_hindi: "",
  mpclass10_sanskrit: "",

  // =============================
  // CLASS 11
  // =============================
  mpclass11_hindi: "",
  mpclass11_english: "https://drive.google.com/file/d/1ViLOIxrklFLaLasHaogkEYZCouP3fyJA/preview",

  mpclass11_history: "https://drive.google.com/file/d/1zttw5-C_MFrADtPZwpUDSxgD_MNlyZ16/preview",
  mpclass11_geography: "https://drive.google.com/file/d/1sSipu-jc-UMpmu0rCVVfN86nwsCxabx_/preview",
  mpclass11_political_science: "https://drive.google.com/file/d/1TL39MzIYjiGtCtknkSWVJ1nk-fBdDUxv/preview",
  mpclass11_art_and_drawing: "",

  mpclass11_biology: "",
  mpclass11_physics: "https://drive.google.com/file/d/12MQ25oqZS4ENNqThVBjY4soIciOIRj9b/preview",
  mpclass11_chemistry: "https://drive.google.com/file/d/1HImWFVmhN3mvGmcJTgb9PBv9sBLXXw9K/preview",

  mpclass11_mathematics: "https://drive.google.com/file/d/1nnJob5bI8kVWOE9lFs-WoChaDugcrveF/preview",
  mpclass11_computer_science: "https://drive.google.com/file/d/1BJD4YPuogEaWrTn0-d3Hj0XmsWcnhI6h/preview",

  mpclass11_accountancy: "https://drive.google.com/file/d/1pwoQe8V0_-l3sABZSK7QikLNwug3uHCl/preview",
  mpclass11_business_studies: "https://drive.google.com/file/d/1Sus1kBceDHgQuz-n_ZrNRr0f9zypbXmu/preview",
  mpclass11_economics: "https://drive.google.com/file/d/1Cprwp3URq5EIkeYXW3PDhwyh47-rW54l/preview",

  // =============================
  // CLASS 12
  // =============================
  mpclass12_hindi: "",
  mpclass12_english: "https://drive.google.com/file/d/1GLwrqR9nyRflnXAdlFTEBrtsND4iBA-K/preview",

  mpclass12_history: "https://drive.google.com/file/d/1P1Ag7at23Rbw9akmFk9-s5gXvSPnCz-w/preview",
  mpclass12_geography: "https://drive.google.com/file/d/18j3Fuosj2gaRlGCnp3t4vi-hea1cDj8_/preview",
  mpclass12_political_science: "https://drive.google.com/file/d/1GU6z4pfzEdaPCVKNGdz71UTphIgfVlZU/preview",
  mpclass12_art_and_drawing: "https://drive.google.com/file/d/1P7kCspqv3EFTZHn5Bwp5w7a-hbfTCRzI/preview",

  mpclass12_biology: "https://drive.google.com/file/d/1J4oymi392zhGbMdLUYHEKew39ApiKItg/preview",
  mpclass12_physics: "https://drive.google.com/file/d/1bfd5laMsXTWDCD8joeAU9DhJWD1Kkchi/preview",
  mpclass12_chemistry: "https://drive.google.com/file/d/1KYna2pA-_l2dyka8KrY3iWPr2MlFAHlu/preview",

  mpclass12_mathematics: "https://drive.google.com/file/d/1GJvX10S6uDA6Y14paIt2m6kBL6P4_T0B/preview",
  mpclass12_computer_science: "https://drive.google.com/file/d/14rkJrhB_Xk9yP_ZkgZTMvC-tIKgt-mOv/preview",

  mpclass12_accountancy: "https://drive.google.com/file/d/1KB8ksk0qxuoN8Zwdzbgz8_wfZVjPD1b9/preview",
  mpclass12_business_studies: "https://drive.google.com/file/d/1j9ijMUwrIYH_j4HZkWvuyWwvfTewPB9b/preview",
  mpclass12_economics: "",
};



  // 🔑 KEY BUILDER → "mpclass10_science"
  const normalizedKey = `mpclass${classId}_${subjectName
    .toLowerCase()
    .replace(/\s+/g, "_")
    .replace(/&/g, "and")}`;

  const pdfUrl = pdfLinks[normalizedKey];

  // Convert Google Drive → direct download
  const getDownloadLink = (url) => {
    if (!url) return null;

    const match = url.match(/\/d\/(.*?)\//);
    if (match) return `https://drive.google.com/uc?export=download&id=${match[1]}`;

    return null;
  };

  const downloadUrl = getDownloadLink(pdfUrl);

  return (
    <>
      <Navbar />

      <main className="container">
        <h2
          style={{
            textAlign: "center",
            marginTop: "30px",
            marginBottom: "20px",
            color: "#198754",
          }}
        >
          MP Board Class {classId} – {formattedSubject} Notes
        </h2>

        {/* Download button */}
        {downloadUrl && (
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn"
            >
              Download PDF
            </a>
          </div>
        )}

        {/* PDF Viewer */}
        {pdfUrl ? (
          <iframe
            src={pdfUrl}
            title="PDF Viewer"
            style={{
              width: "100%",
              height: "600px",
              border: "1px solid #ccc",
              borderRadius: "10px",
            }}
          ></iframe>
        ) : (
          <div
            style={{
              width: "100%",
              height: "300px",
              border: "2px dashed #aaa",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              color: "#777",
              marginTop: "20px",
            }}
          >
            📄 Notes for {formattedSubject} will be uploaded soon.
          </div>
        )}
      </main>
    </>
  );
}
