import { useState } from "react";
import styles from "./cart.module.scss";
import NavBar from "../../components/NavBar/NavBar";
import ShopNowToogle from "../../components/ShopNowToogle/ShopNowToogle";
import ExploreToogle from "../../components/ExploreToggle/ExploreToogle";
import CartContainer from "../../components/CartContainer/CartContainer";
import InterestedItem from "../../components/InterestedItem/InterestedItem";
import Footer from "../../components/Footer/Footer";

const Cart = () => {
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
            <CartContainer />
            <InterestedItem />
            <Footer />
        </>
    );
};

export default Cart;
