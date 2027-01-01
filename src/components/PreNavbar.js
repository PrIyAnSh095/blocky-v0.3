import { useState, useCallback } from "react";
import SignIn from "./SignIn";
import PortalPopup from "./PortalPopup";
import { useNavigate } from "react-router-dom";
import styles from "./PreNavbar.module.css";

const PreNavbar = () => {
  const [isSignInOpen, setSignInOpen] = useState(false);
  const navigate = useNavigate();

  const onHomeTextClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onUploadDocumentTextClick = useCallback(() => {
    navigate("/projects");
  }, [navigate]);

  const openSignIn = useCallback(() => {
    setSignInOpen(true);
  }, []);

  const closeSignIn = useCallback(() => {
    setSignInOpen(false);
  }, []);

  const onHomeText1Click = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onProjectTextClick = useCallback(() => {
    navigate("/projects");
  }, [navigate]);

  return (
    <>
      <header className={styles.preNavbar}>
        <nav className={styles.frameHome}>
          <img
            className={styles.layerX00201Icon}
            loading="eager"
            alt=""
            src="/layer-x0020-1.svg"
          />
          <div className={styles.frameUploadDoc}>
            <div className={styles.hamurger}>
              <img className={styles.fullIcon} alt="" src="/full.svg" />
              <img className={styles.crossIcon} alt="" src="/cross.svg" />
            </div>
            <div className={styles.frameConnect}>
              <div className={styles.homeUploadDocument}>
                <div className={styles.home} onClick={onHomeTextClick}>
                  Home
                </div>
              </div>
              <div className={styles.homeUploadDocument1}>
                <div
                  className={styles.uploadDocument}
                  onClick={onUploadDocumentTextClick}
                >
                  Project
                </div>
              </div>
            </div>
          </div>
          <button className={styles.frameConnectText}>
            <div className={styles.connect} onClick={openSignIn}>
              Connect
            </div>
          </button>
        </nav>
        <div className={styles.preNavbarInner}>
          <div className={styles.homeParent}>
            <div className={styles.home1} onClick={onHomeText1Click}>
              Home
            </div>
            <div className={styles.project} onClick={onProjectTextClick}>
              Project
            </div>
          </div>
        </div>
      </header>
      {isSignInOpen && (
        <PortalPopup
          overlayColor="rgba(0, 0, 0, 0.85)"
          placement="Centered"
          onOutsideClick={closeSignIn}
        >
          {/* <SignIn onClose={closeSignIn} /> */}
          <SignIn />
        </PortalPopup>
      )}
    </>
  );
};

export default PreNavbar;
