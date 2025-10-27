import styles from "./brands.module.scss";
import BrandLogo1 from "../../assets/BrandImages/brand-logo-1.png";
import BrandLogo2 from "../../assets/BrandImages/brand-logo-2.png";
import BrandLogo3 from "../../assets/BrandImages/brand-logo-3.png";
import BrandLogo4 from "../../assets/BrandImages/brand-logo-4.png";

const Brands = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>OUR BRANDS</p>
                <hr />
                <p className={styles.description}>
                    From Europe to New Zealand. Bringing luxury furniture and
                    designer fittings to New Zealand homes, hotels, galleries,
                    offices and yachts.
                </p>
            </div>
            <div className={styles.logoContainer}>
                <img src={BrandLogo1} alt="brand-logo-1" />
                <img src={BrandLogo2} alt="brand-logo-2" />
                <img
                    className={styles.img3}
                    src={BrandLogo3}
                    alt="brand-logo-3"
                />
                <img src={BrandLogo4} alt="brand-logo-4" />
            </div>
            <button className={styles.button}>SHOP BY BRANDS</button>
        </div>
    );
};

export default Brands;
