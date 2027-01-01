import { useCallback } from "react";
import PreNavbar from "../components/PreNavbar";
import { useNavigate } from "react-router-dom";
import styles from "./LandingPage.module.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const onUploadDocumentText1Click = useCallback(() => {
    navigate("/upload-doc");
  }, [navigate]);

  return (
    <div className={styles.landingPage}>
      <PreNavbar />
      <main className={styles.uploadDocumentLabel}>
        <div className={styles.secondaryFrames}>
          <h1
            className={styles.uploadDocument}
            onClick={onUploadDocumentText1Click}
          >
            Upload Document
          </h1>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
