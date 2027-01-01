import styles from "./Card1.module.css";

const Card1 = () => {
  return (
    <main className={styles.navLinks}>
      <div className={styles.productInfoFrame}>
        <div className={styles.product}>
          <img
            className={styles.image8Icon}
            loading="eager"
            alt=""
            src="/image-8@2x.png"
          />
        </div>
        <div className={styles.pricing}>
          <h2 className={styles.features}>Features</h2>
          <p className={styles.aeneanCommodoLigula}>
            . Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et mus. Donec quam felis, ultricies nec, pellentesque eu,
            pretium quis, sem. Nulla consequat massa quis enim.
          </p>
        </div>
      </div>
      <div className={styles.productInfoFrame1}>
        <div className={styles.contact}>
          <h3 className={styles.features1}>Features</h3>
          <p className={styles.aeneanCommodoLigula1}>
            . Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et mus. Donec quam felis, ultricies nec, pellentesque eu,
            pretium quis, sem. Nulla consequat massa quis enim.
          </p>
        </div>
        <div className={styles.imageFrame}>
          <img
            className={styles.image9Icon}
            loading="eager"
            alt=""
            src="/image-9@2x.png"
          />
        </div>
      </div>
    </main>
  );
};

export default Card1;
