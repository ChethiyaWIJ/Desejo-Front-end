import { useState } from "react";
import ImageSlider from "../ImageSlider/ImageSlider";
import styles from "./whyBuyFrom.module.scss";
import Image3 from "../../assets/Images/landing-img-3.jpeg";
import Image4 from "../../assets/Images/landing-img-4.jpeg";
import Image5 from "../../assets/Images/landing-img-5.jpeg";
import NavBar from "../NavBar/NavBar";
import ShopNowToogle from "../ShopNowToogle/ShopNowToogle";
import ExploreToogle from "../ExploreToggle/ExploreToogle";


const WhyBuyFromCover: React.FC = () => {
    const images = [Image3, Image4, Image5];
    const [showCategories, setShowCategories] = useState(false);
    const [showExplore, setShowExplore] = useState(false);

    const toggleCategories = () => {
        setShowCategories(!showCategories);
        setShowExplore(false); // Close ExploreToogle when opening ShopNowToogle
    };

    const toggleExplore = () => {
        setShowExplore(!showExplore);
        setShowCategories(false); // Close ShopNowToogle when opening ExploreToogle
    };

    return (
        <div
            className={`${styles.mainContainer} ${
                showCategories ? styles.blur : ""
            }`}
        >
            <div className={styles.navbar}>
                <NavBar
                    backgroundColor="transparent"
                    toggleCategories={toggleCategories}
                    toggleExplore={toggleExplore}
                />
            </div>
            {showCategories && (
                <div className={styles.categoriesContainer}>
                    {<ShopNowToogle />}
                </div>
            )}
            {showExplore && (
                <div className={styles.exploreContainer}>
                    {<ExploreToogle />}
                </div>
            )}
            <div
                className={`imageSliderContainer ${
                    showCategories ? "blur" : ""
                }`}
            >
                <ImageSlider images={images} />
                <div
                    className={`${styles.middleContainer} ${
                        showCategories ? "blur" : ""
                    }`}
                >
                    <p className={styles.mainText}>WHy BUY FROM DESEJO</p>
                    <p className={styles.subText}>
                        Tell your story with timeless pieces of extraordinary
                        design
                    </p>
                </div>
            </div>

            <div className={styles.wrapper}>
                <div className={styles.contianer}>
                    <p className={styles.description}>
                        Desejo grew out of successful architectural,
                        design-driven home building business Home Factor. In
                        seeing the pleasure brought by beautiful homes, our
                        founders Priyanka and Rohit decided to launch a
                        complementary business that deepened the impact
                        beautiful spaces have upon us, by making the most
                        desirable and beautiful homewares available also. We
                        understand the pleasure and comfort that unique
                        furnishings, daringly original lighting and boldly
                        imagined door furniture bring. How they transform a
                        room. How they allow us to reflect our tastes and
                        personal stories through what we choose.
                        <br />
                        <br />
                        When you order from Desejo, you put your trust in the
                        care of a passionate team who will ensure your precious
                        items are securely, safely shipped from their source
                        wherever that may be, to your home, office, hotel or
                        whichever space you are seeking to enhance.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyBuyFromCover;
