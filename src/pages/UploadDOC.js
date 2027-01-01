import PostNavbar from "../components/PostNavbar";
import GroupFrame from "../components/DragAndDrop";
import styles from "./UploadDOC.module.css";

const UploadDOC = () => {
  return (
    <div className={styles.uploadDoc}>
      <PostNavbar />
      <main className={styles.main}>
        <section className={styles.profile}>
          <h1 className={styles.hiName}>{`Hi, Name `}</h1>
          <img
            className={styles.profileChild}
            loading="eager"
            alt=""
            src="/frame-25.svg"
          />
        </section>
        <GroupFrame />
      </main>
    </div>
  );
};

export default UploadDOC;
