import jsPDF from "jspdf";
import signature from "../assets/signature.png"; // same image, no edit needed

export const generateCertificatePDF = (
  userName,
  courseName,
  certId
) => {
  const pdf = new jsPDF("landscape", "pt", "a4");

  const w = pdf.internal.pageSize.getWidth();
  const h = pdf.internal.pageSize.getHeight();

  /* =========================
     BORDER
  ========================== */
  pdf.setLineWidth(1.5);
  pdf.rect(40, 40, w - 80, h - 80);

  /* =========================
     HEADER
  ========================== */
  pdf.setFont("times", "bold");
  pdf.setFontSize(18);
  pdf.text("EDUNEXUS LEARNING PLATFORM", w / 2, 90, { align: "center" });

  pdf.setFontSize(30);
  pdf.text("Certificate of Completion", w / 2, 150, { align: "center" });

  /* =========================
     CONTENT
  ========================== */
  pdf.setFont("times", "normal");
  pdf.setFontSize(16);
  pdf.text("This is to certify that", w / 2, 200, { align: "center" });

  pdf.setFont("times", "bold");
  pdf.setFontSize(26);
  pdf.text(userName, w / 2, 245, { align: "center" });

  pdf.setFont("times", "normal");
  pdf.setFontSize(16);
  pdf.text("has successfully completed the course", w / 2, 285, {
    align: "center",
  });

  pdf.setFont("times", "bold");
  pdf.setFontSize(22);
  pdf.text(courseName, w / 2, 325, { align: "center" });

  pdf.setFont("times", "normal");
  pdf.setFontSize(14);
  pdf.text(
    "Mode: Online   |   Duration: 8 Weeks   |   Level: Beginner to Advanced",
    w / 2,
    360,
    { align: "center" }
  );

  /* =========================
     SIGNATURE LINES
  ========================== */
  pdf.line(120, h - 190, 300, h - 190);
  pdf.line(w - 300, h - 190, w - 120, h - 190);

  /* =========================
     WHITE BACKGROUND FOR SIGN
  ========================== */
  pdf.setFillColor(255, 255, 255);

  // Instructor background
  pdf.rect(145, h - 255, 130, 55, "F");

  // Director background
  pdf.rect(w - 275, h - 255, 130, 55, "F");

  /* =========================
     SIGNATURE IMAGES (STRAIGHT)
  ========================== */
  pdf.addImage(signature, "PNG", 150, h - 220, 120, 45, undefined, "FAST");
  pdf.addImage(signature, "PNG", w - 270, h - 220, 120, 45, undefined, "FAST");

  /* =========================
     SIGNATURE TEXT
  ========================== */
  pdf.setFontSize(14);
  pdf.text("Course Instructor", 210, h - 165, { align: "center" });
  pdf.text("Program Director", w - 210, h - 165, { align: "center" });

  /* =========================
     FOOTER
  ========================== */
  pdf.setFontSize(12);
  pdf.text(`Certificate ID: ${certId}`, 80, h - 120);

  pdf.text(
    `Issued on: ${new Date().toDateString()}`,
    w - 260,
    h - 120
  );

  pdf.setFontSize(11);
  pdf.text(
    "This certificate can be verified at www.edunexus.com/verify",
    w / 2,
    h - 90,
    { align: "center" }
  );

  return pdf;
};
