import React, { useState, ChangeEvent } from "react";
import ItemCard from "../ItemCard/ItemCard";
import styles from "./wishlistContainer.module.scss";
import Image1 from "../../assets/Images/item-card-1.jpeg";
import Image2 from "../../assets/Images/item-card-2.jpeg";
import Image3 from "../../assets/Images/item-card-3.jpeg";
import Image4 from "../../assets/Images/item-card-4.png";

interface WishlistItem {
    image: string;
    price: string;
}

const WishlistContainer: React.FC = () => {
    const allImages = [Image1, Image2, Image3, Image4, Image4, Image3, Image2, Image1];
    const prices = ["15,630", "20,500", "12,750", "18,920", "25,300", "22,880", "16,400", "21,150"];

    const [sortOption, setSortOption] = useState<string>("DEFAULT");
    const [sortedItems, setSortedItems] = useState<WishlistItem[]>(
        allImages.map((image, index) => ({ image, price: prices[index] }))
    );

    const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedOption = e.target.value;

        if (selectedOption === "lowest") {
            const sorted = [...sortedItems].sort(
                (a, b) => parseFloat(a.price.replace(",", "")) - parseFloat(b.price.replace(",", ""))
            );
            setSortOption("lowest");
            setSortedItems(sorted);
        } else if (selectedOption === "highest") {
            const sorted = [...sortedItems].sort(
                (a, b) => parseFloat(b.price.replace(",", "")) - parseFloat(a.price.replace(",", ""))
            );
            setSortOption("highest");
            setSortedItems(sorted);
        } else {
            setSortOption("DEFAULT");
            setSortedItems(
                allImages.map((image, index) => ({ image, price: prices[index] }))
            );
        }
    };

    const numberOfItems = sortedItems.length;

    return (
        <div className={styles.wrapper}>
            <div className={styles.mainContainer}>
                <div className={styles.topContainer}>
                    <p>{`Wishlist (${numberOfItems})`}</p>
                    <button>ADD ALL TO CART</button>
                </div>
                <hr className={styles.hr} />
                <div className={styles.bottomConatiner}>
                    {numberOfItems === 0 ? (
                        <p className={styles.redNotice}>
                            You haven't saved any items to your wishlist yet. Start shopping and add your favorite items to your wishlist.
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
                        {sortedItems.map((item, index) => (
                            <ItemCard key={index} image={item.image} title="Empire Mirror" price={item.price} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WishlistContainer;
