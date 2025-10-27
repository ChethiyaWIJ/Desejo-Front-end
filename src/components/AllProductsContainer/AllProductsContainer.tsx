import React, { useState, ChangeEvent } from "react";
import styles from "./allProductsContainer.module.scss";
import Image1 from "../../assets/Images/item-card-1.jpeg";
import Image2 from "../../assets/Images/item-card-2.jpeg";
import Image3 from "../../assets/Images/item-card-3.jpeg";
import Image4 from "../../assets/Images/item-card-4.png";
import ProductCard from "../ProductCard/ProductCard";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface AllProductsItem {
    image: string;
    price: string;
}

const ITEMS_PER_PAGE = 18;

const AllProductContainer: React.FC = () => {
    const allImages = [
        Image1,
        Image2,
        Image3,
        Image4,
        Image4,
        Image3,
        Image2,
        Image1,
        Image1,
        Image2,
        Image3,
        Image4,
        Image4,
        Image3,
        Image2,
        Image1,
        Image2,
        Image1,
        Image4,
        Image3,
        Image2,
        Image1,
        Image2,
    ];
    const prices = [
        "15,630",
        "20,500",
        "12,750",
        "18,920",
        "25,300",
        "22,880",
        "16,400",
        "21,150",
        "15,630",
        "20,500",
        "12,750",
        "18,920",
        "25,300",
        "22,880",
        "16,400",
        "21,150",
        "16,400",
        "21,150",
        "25,300",
        "22,880",
        "16,400",
        "21,150",
        "16,400",
    ];

    const [sortOption, setSortOption] = useState<string>("DEFAULT");

    // Initialize sortedItems after the state initialization
    const [sortedItems, setSortedItems] = useState<AllProductsItem[]>(
        allImages.map((image, index) => ({ image, price: prices[index] }))
    );

    const [currentPage, setCurrentPage] = useState<number>(1);

    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIdx = currentPage * ITEMS_PER_PAGE;

    const visibleItems = sortedItems.slice(startIdx, endIdx);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedOption = e.target.value;

        if (selectedOption === "lowest") {
            const sorted = [...sortedItems].sort(
                (a, b) =>
                    parseFloat(a.price.replace(",", "")) -
                    parseFloat(b.price.replace(",", ""))
            );
            setSortOption("lowest");
            setSortedItems(sorted);
        } else if (selectedOption === "highest") {
            const sorted = [...sortedItems].sort(
                (a, b) =>
                    parseFloat(b.price.replace(",", "")) -
                    parseFloat(a.price.replace(",", ""))
            );
            setSortOption("highest");
            setSortedItems(sorted);
        } else {
            setSortOption("DEFAULT");
            setSortedItems(
                allImages.map((image, index) => ({
                    image,
                    price: prices[index],
                }))
            );
        }
    };

    const numberOfItems = sortedItems.length;

    return (
        <div className={styles.wrapper}>
            <div className={styles.mainContainer}>
                <div className={styles.topContainer}>
                    <div className={styles.mainCategories}>
                        <p>MIRRORS</p>
                        <p>DOOR HARDWARE</p>
                        <p>FURNITURE</p>
                        <p>LIGHTING</p>
                    </div>
                    <div className={styles.subCategories}>
                        <p>drawer handles</p>
                        <p>door pulls</p>
                        <p>door levers</p>
                        <p>door knobs</p>
                        <p>cabinet handles</p>
                    </div>
                </div>

                <div className={styles.bottomConatiner}>
                    {numberOfItems === 0 ? (
                        <p className={styles.redNotice}>
                            You haven't saved any items to your wishlist yet.
                            Start shopping and add your favorite items to your
                            wishlist.
                        </p>
                    ) : null}
                    <div className={styles.resultBar}>
                        <p>{`Showing 1 – ${numberOfItems} of ${numberOfItems} results`}</p>
                        <select
                            className={styles.sortingSelection}
                            value={sortOption}
                            onChange={handleSortChange}
                        >
                            <option value="DEFAULT">Default Sorting</option>
                            <option value="lowest">Lowest Price</option>
                            <option value="highest">Highest Price</option>
                        </select>
                    </div>
                    <div className={styles.itemCardConatiner}>
                        {visibleItems.map((item, index) => (
                            <ProductCard
                                key={index}
                                image={item.image}
                                title={`Product ${startIdx + index + 1}`}
                                price={item.price}
                            />
                        ))}
                    </div>
                    <div className={styles.pageChangeContainer}>
                        <button
                            className={styles.startButton}
                            onClick={() => handlePageChange(1)}
                            disabled={currentPage === 1}
                        >
                            <ArrowBackIcon fontSize="small" /> start
                        </button>
                        {Array.from({
                            length: Math.ceil(
                                sortedItems.length / ITEMS_PER_PAGE
                            ),
                        }).map((_, index) => (
                            <button
                                key={index}
                                className={styles.nextButton}
                                onClick={() => handlePageChange(index + 1)}
                            >
                                {index + 1}
                            </button>
                        ))}
                        <button
                            className={styles.endButton}
                            onClick={() =>
                                handlePageChange(
                                    Math.ceil(
                                        sortedItems.length / ITEMS_PER_PAGE
                                    )
                                )
                            }
                            disabled={
                                currentPage ===
                                Math.ceil(sortedItems.length / ITEMS_PER_PAGE)
                            }
                        >
                            <ArrowForwardIcon fontSize="small" /> end
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllProductContainer;
