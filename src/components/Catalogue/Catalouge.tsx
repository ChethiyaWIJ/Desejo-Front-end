import styles from "./catalouge.module.scss";
import Image from "../../assets/Images/catalogue-img.jpeg";
import Logo from "../../assets/Logo/main-logo.png";

const Catalouge = () => {
    return (
        <div className={styles.mainContainer}>
            <p className={styles.topText}>
                Sit back and relax while browsing through our catalogues filled
                with modern luxury furniture and beautifully designed fittings.
            </p>
            <div className={styles.middleContainer}>
                <img src={Image} alt="image" />
                <div className={styles.onImageContainer}>
                    <div className={styles.logoContainer}>
                        <img src={Logo} alt="logo" />
                        <p>FURNITURE COLLECTION</p>
                    </div>
                    <button>VIEW CATALOGUE</button>
                </div>
                <div className={styles.middleTextContainer}>
                    <p className={styles.middleTextTitle}>
                        CONNECTING PERSONAL TOUCH AND MODERN DESIGN WITH BOLD
                        FURNITURE
                    </p>
                    <p className={styles.middleTextDescription}>
                        Nothing tells your story better than the pieces of
                        furniture you select to define your home, your office,
                        restaurant or hotel interiors. From a striking table to
                        a sculpted couch and chair. Our selection of dining
                        tables, cabinets and sofas will make a perfect addition
                        to your interior design.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Catalouge;
