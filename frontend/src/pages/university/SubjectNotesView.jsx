import React from "react";
import { useParams } from "react-router-dom";
import "./UniversityCard.css";
import Navbar from "../../components/Navbar";

export default function UniversityNotesView() {
  const { universityName, branch, semester, subject } = useParams();

  const normalize = (str) => str.replace(/\s+/g, "");

  const finalKey = `${normalize(universityName)}_${normalize(
    branch
  )}_${normalize(semester)}_${normalize(subject)}`;
  console.log(finalKey);

  const pdfLinks = {
    //Semester 1
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER1_MathematicsI:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21741&authkey=APAKsnhVcbqdNCY&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER1_EngineeringChemistry:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21728&authkey=ANmmlULSxLLyRao&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER1_EnglishforCommunication:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21745&authkey=AA-JypEi0HrsoNM&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER1_BasicElectricalEngineering:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21746&authkey=AK7JRZSVOgaKSYA&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER1_EngineeringGraphics:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21756&authkey=ADDgfJEVfEPFCCc&em=2",

    //Semester 2
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER2_MathematicsII:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21762&authkey=AB_iti0KQsA4hsE&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER2_EngineeringPhysics:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21756&authkey=ADDgfJEVfEPFCCc&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER2_BasicComputerEngineering:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21778&authkey=AEh8RTRxViLpYpU&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER2_BasicMechanicalEngineering:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21766&authkey=AE_VVJt7Rn1C9k0&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER2_BasicCivilEngineering:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21769&authkey=AMfbCBG416TyDvU&em=2",

    //Semester 3
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER3_DiscreteMathematics:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21856&authkey=AKkUw9qaYDnsZ4s&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER3_DataStructuresandAlgorithms:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21859&authkey=ACSx1qZiyjFnysE&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER3_DigitalSystem:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21865&authkey=AOKtN0UaADFOlEQ&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER3_EEE:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21861&authkey=AIe41nhKgFuz1MY&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER3_ObjectOrientedProgrammingandMethodology:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21871&authkey=ANETwy0cLy9s2ks&em=2",

    //Semester 4
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER4_MathematicsIII:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%21952&authkey=AMB8pgk5K3DkrHw&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER4_ComputerOrganizationandArchitechture:
      "https://drive.google.com/file/d/1Rosb3ugaenZGaTt1evxxuvCYfDfm0D9K/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER4_OperatingSystems:
      "https://drive.google.com/file/d/1h0PPVP3zf_d4Pl5g4p3jkcQebmVMMgk0/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER4_SoftwareEngineering:
      "https://drive.google.com/file/d/1GRMFpsEoq1n9wfj0bk4TuwF9Fye6gRcR/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER4_AnalysisofAlgorithimDesign:
      "https://drive.google.com/file/d/1j1E9I2GKLnXwbxvfUkh0ag3T_bImk-ri/preview",

    //Semester 5
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER5_TheoryofComputation:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211044&authkey=ACwx68AgxUTw4Pg&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER5_DataBaseManagementSystem:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211047&authkey=AELpjciajJN2pGg&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER5_DataAnalytics:
      "https://drive.google.com/file/d/1ZKfna9fFiepnkBXZ1bSJxN-ZE5g1OpEN/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER5_InternetandWebTechnology:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211057&authkey=APV7BseYWfQiyxU&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER5_CyberSecurity:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211055&authkey=AB0cDz21dw4hdlg&em=2",

    //Semester 6
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER6_MachineLearningCore:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211125&authkey=AM4o-DiBK5TS2mA&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER6_ComputerNetworks:
      "https://onedrive.live.com/embed?cid=9F0200C1153A2AA1&resid=9F0200C1153A2AA1%211134&authkey=AH62qGudkhyBhnE&em=2",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER6_CompilerDesign:
      "https://drive.google.com/file/d/1tpkEdRmem51v7ngZ2e3TbxIOyKdGLEYV/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER6_ProjectManagement:
      "https://drive.google.com/file/d/1h7uLjvVDqRhJHsmV0YbiCNKm-PYQmf8a/preview",

    //Semester 7
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER7_WirelessAndMobileComputing:
      "https://drive.google.com/file/d/1OSoOSD8bmL_3lweHSIU8WDFzWvtBi329/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER7_SoftwareArchitecture:
      "https://drive.google.com/file/d/1UGg8gdI0NLYNcOkYBnJBCGdRwQwJso6i/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER7_CryptographyAndInformationSecurity:
      "https://drive.google.com/file/d/1WGloiiTjEq0Id170k9eQeLQZKwrPvu48/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER7_BigData:
      "https://drive.google.com/file/d/1o37T15LPPFylURm7Zk_S0p7yGtEopuJd/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER7_DataMining:
      "https://drive.google.com/file/d/1Et24eV23Xq2WlT8J9H8BLBDqG9aNnLIU/preview",

    //Semester 8
    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER8_CloudComputing:
      "https://drive.google.com/file/d/1_krBqVPMMxznAM9p4J491VY7P65oGPLJ/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER8_InternetofThings:
      "https://drive.google.com/file/d/1TgPIEmDuEh9H5xkmOUyeUMj9gGLbiD3U/preview",

    RajivGandhiProdhyogikyVishwavidhyalay_ComputerScienceEngineering_SEMESTER8_ImageProcessing:
      "https://drive.google.com/file/d/1er-rlRtNRMQW0cswUoy-OSraONxkJkui/preview",
  };

  const pdfUrl = pdfLinks[finalKey];

  // UNIVERSAL DOWNLOAD LINK HANDLER (Google + OneDrive)
  const getDownloadLink = (url) => {
    if (!url) return null;

    // Google Drive /d/.../preview links
    const match1 = url.match(/\/d\/(.*?)\//);
    if (match1) {
      const fileId = match1[1];
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }

    // Google Drive open?id= links
    const match2 = url.match(/open\?id=(.*?)(&|$)/);
    if (match2) {
      const fileId = match2[1];
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }

    // OneDrive embed → download
    if (url.includes("onedrive.live.com/embed")) {
      return url.replace("embed", "download");
    }

    // Generic OneDrive link
    if (url.includes("onedrive.live.com")) {
      return url + "&download=1";
    }

    return null;
  };

  const downloadUrl = getDownloadLink(pdfUrl);

  return (
    <>
      <Navbar />

      <div className="notes-view-container">
        <div className="pdf-container">
          <div className="notes-info">
            <h2 className="uni-heading">{subject} Notes</h2>

            <strong>University:</strong> {universityName} <br />
            <strong>Branch:</strong> {branch} <br />
            <strong>Semester:</strong> {semester} <br />
            <br />

            {downloadUrl ? (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="download-btn"
              >
                Download PDF
              </a>
            ) : (
              <p style={{ color: "red" }}>Download not available</p>
            )}
          </div>

          {pdfUrl ? (
            <iframe className="pdf-frame" src={pdfUrl} allow="autoplay"></iframe>
          ) : (
            <p style={{ color: "red", fontSize: "20px" }}>
              📕 No notes available for "{subject}"
            </p>
          )}
        </div>
      </div>
    </>
  );
}
