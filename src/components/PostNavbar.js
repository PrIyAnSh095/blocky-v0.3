import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./PostNavbar.module.css";

const PostNavbar = () => {
  const navigate = useNavigate();

  const onHomeTextClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onUploadDocumentTextClick = useCallback(() => {
    navigate("/upload-doc");
  }, [navigate]);

  const onViewDocumentTextClick = useCallback(() => {
    navigate("/view-doc");
  }, [navigate]);

  const onHomeText1Click = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onUploadDocumentText1Click = useCallback(() => {
    navigate("/upload-doc");
  }, [navigate]);

  const onViewDocumentText1Click = useCallback(() => {
    navigate("/view-doc");
  }, [navigate]);

  return (
    <header className={styles.postNavbar}>
      <nav className={styles.layerX00201Parent}>
        <img
          className={styles.layerX00201Icon}
          loading="eager"
          alt=""
          src="/layer-x0020-1.svg"
        />
        <div className={styles.hamurgerParent}>
          <div className={styles.hamurger}>
            <img className={styles.fullIcon} alt="" src="/full.svg" />
            <img className={styles.crossIcon} alt="" src="/cross.svg" />
          </div>
          <div className={styles.homeUploadDocViewDoc}>
            <div className={styles.home} onClick={onHomeTextClick}>
              Home
            </div>
            <div
              className={styles.uploadDocument}
              onClick={onUploadDocumentTextClick}
            >
              Upload Document
            </div>
            <div
              className={styles.viewDocument}
              onClick={onViewDocumentTextClick}
            >
              View Document
            </div>
          </div>
        </div>
        <button className={styles.signOut}>
          <div className={styles.signOut1}>Sign Out</div>
        </button>
      </nav>
      <div className={styles.postNavbarInner}>
        <div className={styles.homeParent}>
          <div className={styles.home1} onClick={onHomeText1Click}>
            Home
          </div>
          <div
            className={styles.uploadDocument1}
            onClick={onUploadDocumentText1Click}
          >
            Upload Document
          </div>
          <div
            className={styles.viewDocument1}
            onClick={onViewDocumentText1Click}
          >
            View Document
          </div>
        </div>
      </div>
    </header>
  );
};

export default PostNavbar;
