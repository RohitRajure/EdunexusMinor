import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function CBSENotesUpload() {
  const { classId, subjectName } = useParams();

  const formattedSubject =
    subjectName.charAt(0).toUpperCase() + subjectName.slice(1);

  // -----------------------------------------
  // 1️⃣ CBSE PDF LINKS (UNIQUE PREFIX: cbseclass)
  // -----------------------------------------
  const pdfLinks = {
    // =============================
    // CLASS 1
    // =============================
    cbseclass1_mathematics: "https://drive.google.com/file/d/1er-rlRtNRMQW0cswUoy-OSraONxkJkui/preview",
    cbseclass1_english: "",
    cbseclass1_hindi: "",
    cbseclass1_evs: "",

    // =============================
    // CLASS 2
    // =============================
    cbseclass2_mathematics: "",
    cbseclass2_english: "",
    cbseclass2_hindi: "",
    cbseclass2_evs: "",

    // =============================
    // CLASS 3
    // =============================
    cbseclass3_mathematics: "",
    cbseclass3_english: "",
    cbseclass3_hindi: "",
    cbseclass3_evs: "",

    // =============================
    // CLASS 4
    // =============================
    cbseclass4_mathematics: "",
    cbseclass4_english: "",
    cbseclass4_hindi: "",
    cbseclass4_evs: "",

    // =============================
    // CLASS 5
    // =============================
    cbseclass5_mathematics: "",
    cbseclass5_english: "",
    cbseclass5_hindi: "",
    cbseclass5_evs: "",

    // =============================
    // CLASS 6
    // =============================
    cbseclass6_mathematics: "https://drive.google.com/file/d/1wqeDlvKJ1t1EfF56ItOMGtwFc0maDREC/preview",
    cbseclass6_science: "",
    cbseclass6_english: "",
    cbseclass6_social_science: "",
    cbseclass6_hindi: "",
    cbseclass6_sanskrit: "",

    // =============================
    // CLASS 7
    // =============================
    cbseclass7_mathematics: "https://drive.google.com/file/d/1hPnUkujQqHYfMU25f0QtToA77JSYn5cI/preview",
    cbseclass7_science: "https://drive.google.com/file/d/1FtSSqdMuzstWeFahWrTzd8W-zWCfPT9d/preview",
    cbseclass7_english: "https://drive.google.com/file/d/1v5igEAbHW5dwlDtkJ4ht0WFYlSm9FM9c/preview",
    cbseclass7_social_science: "https://drive.google.com/file/d/13fwifvNiTDs10RTquQywguxIi89l3a3Z/preview",
    cbseclass7_hindi: "https://drive.googl/preview1AHz7V_jKLLzJlEMtICyzrkja8e9qZzyv/preview",
    cbseclass7_sanskrit: "",

    // =============================
    // CLASS 8
    // =============================
    cbseclass8_mathematics: "https://drive.google.com/open?id=1ipkIKwYcY-s1rCCX98vCv7nb4GWwna6T/preview",
    cbseclass8_science: "https://drive.google.com/open?id=16FH_rjV_vbxA3Ij0OMYZ8s0-Z-U5jcdR/preview",
    cbseclass8_english: "https://drive.google.com/file/d/1SKLWGjWACBBU3pzp6zAsPxwgl_1eWYn1/preview",
    cbseclass8_social_science: "https://drive.google.com/open?id=1D5RIpK58AH2Z92MPhQrHYAEqjqn28bDB/preview",
    cbseclass8_hindi: "",
    cbseclass8_sanskrit: "",

    // =============================
    // CLASS 9
    // =============================
    cbseclass9_mathematics: "https://drive.google.com/file/d/1Wz451BZ9pndc6tUa97lsgJE_rdkJjzmI/preview",
    cbseclass9_science: "https://drive.google.com/file/d/1KSS5QVLbQhUaZ2Fzmx2phpYfrd_IQz7D/preview",
    cbseclass9_english: "https://drive.google.com/file/d/11Jox7MvFN3Jg31vegrcwfV3GXmSa8k8h/preview",
    cbseclass9_social_science: "https://drive.google.com/file/d/1ikix8n7GSrQAK9Y4KovMCRbvWGnRVxi3/preview",
    cbseclass9_hindi: "",
    cbseclass9_sanskrit: "",

    // =============================
    // CLASS 10
    // =============================
    cbseclass10_mathematics: "https://drive.google.com/file/d/1IFULB1lKHAuwXSTGUsTRJrHfOmotqcdb/preview",
    cbseclass10_science: "https://drive.google.com/file/d/1Be2itotcSj4oILvzoeNcF5p8010DxcDl/preview",
    cbseclass10_english: "https://drive.google.com/file/d/1ehv2xCOtmnJA5NiPB0BVxnAdY5_ocIms/preview",
    cbseclass10_social_science: "https://drive.google.com/file/d/1ocJ_nyoqwFVTvqfENTf000IJH5rPkADs/preview",
    cbseclass10_hindi: "",
    cbseclass10_sanskrit: "",

    // =============================
    // CLASS 11 (Core + Optional)
    // =============================
    cbseclass11_hindi: "",
    cbseclass11_english: "https://drive.google.com/file/d/1ViLOIxrklFLaLasHaogkEYZCouP3fyJA/preview",

    // ART STREAM
    cbseclass11_history: "https://drive.google.com/file/d/1zttw5-C_MFrADtPZwpUDSxgD_MNlyZ16/preview",
    cbseclass11_geography: "https://drive.google.com/file/d/1sSipu-jc-UMpmu0rCVVfN86nwsCxabx_/preview",
    cbseclass11_political_science: "https://drive.google.com/file/d/1TL39MzIYjiGtCtknkSWVJ1nk-fBdDUxv/preview",
    cbseclass11_art_and_drawing: "",

    // BIO STREAM
    cbseclass11_biology: "",
    cbseclass11_physics: "https://drive.google.com/file/d/12MQ25oqZS4ENNqThVBjY4soIciOIRj9b/preview",
    cbseclass11_chemistry: "https://drive.google.com/file/d/1HImWFVmhN3mvGmcJTgb9PBv9sBLXXw9K/preview",

    // MATH STREAM
    cbseclass11_mathematics: "https://drive.google.com/file/d/1nnJob5bI8kVWOE9lFs-WoChaDugcrveF/preview",
    cbseclass11_computer_science: "https://drive.google.com/file/d/1BJD4YPuogEaWrTn0-d3Hj0XmsWcnhI6h/preview",

    // COMMERCE STREAM
    cbseclass11_accountancy: "https://drive.google.com/file/d/1pwoQe8V0_-l3sABZSK7QikLNwug3uHCl/preview",
    cbseclass11_business_studies: "https://drive.google.com/file/d/1Sus1kBceDHgQuz-n_ZrNRr0f9zypbXmu/preview",
    cbseclass11_economics: "https://drive.google.com/file/d/1Cprwp3URq5EIkeYXW3PDhwyh47-rW54l/preview",

    // =============================
    // CLASS 12 (Core + Optional)
    // =============================
    cbseclass12_hindi: "",
    cbseclass12_english: "https://drive.google.com/file/d/1GLwrqR9nyRflnXAdlFTEBrtsND4iBA-K/preview",

    cbseclass12_history: "https://drive.google.com/file/d/1P1Ag7at23Rbw9akmFk9-s5gXvSPnCz-w/preview",
    cbseclass12_geography: "https://drive.google.com/file/d/18j3Fuosj2gaRlGCnp3t4vi-hea1cDj8_/preview",
    cbseclass12_political_science: "https://drive.google.com/file/d/1GU6z4pfzEdaPCVKNGdz71UTphIgfVlZU/preview",
    cbseclass12_art_and_drawing: "https://drive.google.com/file/d/1P7kCspqv3EFTZHn5Bwp5w7a-hbfTCRzI/preview",

    cbseclass12_biology: "https://drive.google.com/file/d/1J4oymi392zhGbMdLUYHEKew39ApiKItg/preview",
    cbseclass12_physics: "https://drive.google.com/file/d/1bfd5laMsXTWDCD8joeAU9DhJWD1Kkchi/preview",
    cbseclass12_chemistry: "https://drive.google.com/file/d/1KYna2pA-_l2dyka8KrY3iWPr2MlFAHlu/preview",

    cbseclass12_mathematics: "https://drive.google.com/file/d/1GJvX10S6uDA6Y14paIt2m6kBL6P4_T0B/preview",
    cbseclass12_computer_science: "https://drive.google.com/file/d/14rkJrhB_Xk9yP_ZkgZTMvC-tIKgt-mOv/preview",

    cbseclass12_accountancy: "https://drive.google.com/file/d/1KB8ksk0qxuoN8Zwdzbgz8_wfZVjPD1b9/preview",
    cbseclass12_business_studies: "https://drive.google.com/file/d/1j9ijMUwrIYH_j4HZkWvuyWwvfTewPB9b/preview",
    cbseclass12_economics: "",
  };

  // BUILDING UNIQUE CBSE KEY
  const key =
    `cbseclass${classId}_` +
    subjectName.toLowerCase().replace(/\s+/g, "_").replace(/&/g, "and");

  const pdfUrl = pdfLinks[key];

  // ----------------------------------------------------
  // CONVERT PREVIEW LINK → DIRECT DOWNLOAD
  // ----------------------------------------------------
  const getDownloadLink = (url) => {
    if (!url) return null;

    const match = url.match(/\/d\/(.*?)\//);
    if (match) {
      return `https://drive.google.com/uc?export=download&id=${match[1]}`;
    }

    return null;
  };

  const downloadUrl = getDownloadLink(pdfUrl);

  return (
    <>
      <Navbar />

      <main className="container">
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          CBSE Class {classId} <br /> {formattedSubject} Notes
        </h2>

        {/* DOWNLOAD BUTTON */}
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

        {/* PDF VIEWER */}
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
            }}
          >
            📄 No PDF uploaded for {formattedSubject}
          </div>
        )}
      </main>
    </>
  );
}
