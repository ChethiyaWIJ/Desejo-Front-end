import { Link } from "react-router-dom";
import styles from "./exploreToogle.module.scss";

const ExploreToogle = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.subContainer}>
                <p className={styles.title}>ABOUT US</p>
                <hr />
                <div className={styles.listContainer}>
                    <Link to={"/aboutUs"}>
                        <p>Our Story</p>
                    </Link>
                    <Link to={"/whybuyfromUs"}>
                        <p> Why Buy From Desejo ?</p>
                    </Link>
                    <Link to={"/partnerBrands"}>
                        <p>Our Partner Brands</p>
                    </Link>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>INSPIRATIONS</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Moodboards</p>
                    <p>Ebooks</p>
                    <p>CONNECT</p>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>Support</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Ebooks</p>
                    <p>Instagram</p>
                    <p>Linkedin</p>
                </div>
            </div>
        </div>
    );
};

export default ExploreToogle;
