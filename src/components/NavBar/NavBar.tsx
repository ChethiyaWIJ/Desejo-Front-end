import React from "react";
import styles from "./navbar.module.scss";
import DownArrowIcon from "../../assets/Icons/arrow-down-s-line.svg";
import Logo from "../../assets/Logo/main-logo.png";
import SearchIcon from "../../assets/Icons/search.svg";
import CartIcon from "../../assets/Icons/wish-list.svg";
import UserIcon from "../../assets/Icons/profile.svg";
import FavIcon from "../../assets/Icons/favourites.svg";
import { Link } from "react-router-dom";

interface NavBarProps {
    backgroundColor?: string;
    toggleCategories?: () => void;
    toggleExplore?: () => void;
}

const NavBar: React.FC<NavBarProps> = ({
    backgroundColor = "#000",
    toggleCategories,
    toggleExplore,
}) => {
    return (
        <div
            className={styles.mainContainer}
            style={{ background: backgroundColor }}
        >
            <div className={styles.container}>
                <div className={styles.leftContainer}>
                    <button
                        className={styles.button}
                        onClick={toggleCategories}
                    >
                        SHOP NOW
                        <img src={DownArrowIcon} alt="down-array-icon" />
                    </button>
                    <button className={styles.button} onClick={toggleExplore}>
                        EXPLORE
                        <img className={styles.iconImg} src={DownArrowIcon} alt="down-array-icon" />
                    </button>
                </div>
                <Link to={"/"}>
                  <div className={styles.logoContainer}>
                      <img src={Logo} alt="logo" />
                  </div>
                </Link>
                <div className={styles.rightContainer}>
                    <button>
                        <img
                            className={styles.iconSearch}
                            src={SearchIcon}
                            alt="search-icon"
                        />
                    </button>
                    <Link to={"/cart"}>
                        <button>
                            <img
                                className={styles.icon}
                                src={CartIcon}
                                alt="cart-icon"
                            />
                        </button>
                    </Link>
                    <Link to={"/wishlist"}>
                        <button>
                            <img
                                className={styles.icon}
                                src={FavIcon}
                                alt="favourite-icon"
                            />
                        </button>
                    </Link>

                    <Link to={"/login"}>
                        <img
                            className={styles.icon}
                            src={UserIcon}
                            alt="user-profile-icon"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NavBar;
