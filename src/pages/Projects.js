import PreNavbar from "../components/PreNavbar";
import Card1 from "../components/Card1";
import Card from "../components/Card";
import styles from "./Projects.module.css";

const Projects = () => {
  return (
    <div className={styles.projects}>
      <PreNavbar />
      <section className={styles.header}>
        <h1 className={styles.features}>Features</h1>
        <Card1 />
      </section>
      <section className={styles.reasonFrame}>
        <h1 className={styles.whyUseOur}>Why use our website??</h1>
        <section className={styles.subtitleText}>
          <Card />
        </section>
        <div className={styles.ellipseGroup}>
          <div className={styles.takeASpin} />
          <div className={styles.circlePlaceholder} />
          <div className={styles.circlePlaceholder1} />
        </div>
      </section>
    </div>
  );
};

export default Projects;
