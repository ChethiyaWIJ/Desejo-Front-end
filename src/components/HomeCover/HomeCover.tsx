import React, { useState } from "react";
import ImageSlider from "../ImageSlider/ImageSlider";
import styles from "./homeCover.module.scss";
import Image1 from "../../assets/Images/landing-img-1.jpeg";
import Image2 from "../../assets/Images/landing-img-2.jpeg";
import Image3 from "../../assets/Images/landing-img-3.jpeg";
import Image4 from "../../assets/Images/landing-img-4.jpeg";
import Image5 from "../../assets/Images/landing-img-5.jpeg";
import NavBar from "../NavBar/NavBar";
import ShopNowToogle from "../ShopNowToogle/ShopNowToogle";
import ExploreToogle from "../ExploreToggle/ExploreToogle";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from "react-router-dom";

const HomeCover: React.FC = () => {
    const images = [Image1, Image2, Image3, Image4, Image5];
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
             {showExplore && <div className={styles.exploreContainer}>{<ExploreToogle />}</div>}
            <div
                className={`imageSliderContainer ${
                    showCategories ? "blur" : ""
                }`}
            >
                <ImageSlider images={images} />
                <div className={`${styles.middleContainer} ${showCategories ? "blur" : ""}`}>
                    <p className={styles.mainText}>
                        Luxury FURNITURE AND FITTINGS
                    </p>
                    <p className={styles.subText}>
                        Tell your story with timeless pieces of extraordinary
                        design
                    </p>
                    <div className={styles.buttonContainer}>
                        <Link to={"/allProducts"}><button className={styles.button1}>SHOP NOW</button></Link>
                        <button className={styles.button2}>
                            BOOK A DESIGNER <ArrowForwardIcon />
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.bottomContainer}>
                <p className={styles.title}>
                    WHAT WE CHOOSE REVEALS SOMETHING DEEPER
                </p>
                <p className={styles.description}>
                    At Desejo, we search the world for modern luxury furniture
                    and designer fittings. We select products of extraordinary
                    imagination and craft, created to last by master designers
                    and craftsmen. From sofas and tables, to door hardware,
                    beautiful lighting and mirrors, each piece is inspired by
                    nature, the world around us and has its own unique story.
                    Perfect for your home, fine hotel, museum, gallery, bespoke
                    workplace, or perhaps on your yacht, our stunning pieces
                    will provide you with a distinctive design you'll love
                    forever.
                </p>
                <p className={styles.bottomText}>Tell your story with Desejo</p>
            </div>
        </div>
    );
};

export default HomeCover;
