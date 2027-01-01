import styles from "./Card.module.css";
import { Carousel } from "react-responsive-carousel";
import "./carousel.css";

const Card = () => {
  return (
    <div className={styles.main_div} id={styles.test}>
      <Carousel>
        <main className={styles.mainTitleText}>
          <div className={styles.pexelsCottonbroStudio508255}>
            <img
              className={styles.image7Icon}
              loading="eager"
              alt=""
              src="/image-7@2x.png"
            />
          </div>
          <p className={styles.aeneanCommodoLigula}>
            . Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et mus. Donec quam felis, ultricies nec, pellentesque eu,
            pretium quis, sem. Nulla consequat massa quis enim.
          </p>
        </main>

        <main className={styles.mainTitleText}>
          <div className={styles.pexelsCottonbroStudio508255}>
            <img
              className={styles.image7Icon}
              loading="eager"
              alt=""
              src="/image-7@2x.png"
            />
          </div>
          <p className={styles.aeneanCommodoLigula}>
            . Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et mus. Donec quam felis, ultricies nec, pellentesque eu,
            pretium quis, sem. Nulla consequat massa quis enim.
          </p>
        </main>

        <main className={styles.mainTitleText}>
          <div className={styles.pexelsCottonbroStudio508255}>
            <img
              className={styles.image7Icon}
              loading="eager"
              alt=""
              src="/image-7@2x.png"
            />
          </div>
          <p className={styles.aeneanCommodoLigula}>
            . Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et mus. Donec quam felis, ultricies nec, pellentesque eu,
            pretium quis, sem. Nulla consequat massa quis enim.
          </p>
        </main>
      </Carousel>
    </div>
  );
};

export default Card;
