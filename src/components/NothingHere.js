import styles from "./NothingHere.module.css";

const NothingHere = () => {
  return (
    <section className={styles.oopsYouDoNotHaveUploadeParent}>
      <h1 className={styles.oopsYouContainer}>
        <p className={styles.oopsYou}>Oops ! You Do Not Have Uploaded</p>
        <p className={styles.anyDocumentYet}> Any Document Yet !!</p>
      </h1>
      <div className={styles.ellipseDecoratorWrapper}>
        <div className={styles.ellipseDecorator}>
          <img
            className={styles.ellipseDecoratorChild}
            loading="eager"
            alt=""
            src="/ellipse-5.svg"
          />
          <img
            className={styles.ellipseDecoratorItem}
            loading="eager"
            alt=""
            src="/ellipse-5.svg"
          />
          <img
            className={styles.ellipseDecoratorInner}
            loading="eager"
            alt=""
            src="/ellipse-7.svg"
          />
        </div>
      </div>
    </section>
  );
};

export default NothingHere;
