import { useState } from "react";
import Footer from "../../components/Footer/Footer";
import InterestedItem from "../../components/InterestedItem/InterestedItem";
import NavBar from "../../components/NavBar/NavBar";
import WishlistContainer from "../../components/WishlistContainer/WishlistContainer";
import styles from "./wishlist.module.scss";
import ShopNowToogle from "../../components/ShopNowToogle/ShopNowToogle";
import ExploreToogle from "../../components/ExploreToggle/ExploreToogle";

function Wishlist() {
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
        <>
            <NavBar
                toggleCategories={toggleCategories}
                toggleExplore={toggleExplore}
            />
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
            <WishlistContainer />
            <InterestedItem />
            <Footer />
        </>
    );
}

export default Wishlist;
