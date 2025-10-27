import React, { useState } from "react";
import ItemCard from "../ItemCard/ItemCard";
import styles from "./popular.module.scss";
import Image1 from "../../assets/Images/item-card-1.jpeg";
import Image2 from "../../assets/Images/item-card-2.jpeg";
import Image3 from "../../assets/Images/item-card-3.jpeg";
import Image4 from "../../assets/Images/item-card-4.png";

const PopularItems: React.FC = () => {
    const totalItems: number = 8; // Total number of ItemCards
    const itemsPerPage: number = 4; // Number of ItemCards per slide

    const [currentSlide, setCurrentSlide] = useState<number>(0);

    const handleSlideChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCurrentSlide(parseInt(event.target.value, 10));
    };

    const renderItemCards = () => {
        const startIndex = currentSlide * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const allImages = [Image1, Image2, Image3, Image4, Image4, Image3, Image2, Image1];
        const slicedItems = allImages.slice(startIndex, endIndex);

        return slicedItems.map((image, index) => (
            <ItemCard key={startIndex + index} image={image} title="Empire Mirror" price="15,630" />
        ));
    };

    return (
        <div className={styles.mainContainer}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>OUR MOST POPULAR PIECES</p>
                <hr />
                <p className={styles.description}>
                    Some of our most popular designs giving a taste of luxury to
                    homes and commercial spaces around New Zealand.
                </p>
            </div>
            <div className={styles.itemCardConatiner}>
                {renderItemCards()}
            </div>
            <div className={styles.slideControl}>
                {[...Array(Math.ceil(totalItems / itemsPerPage))].map((_, index) => (
                    <input
                        key={index}
                        type="radio"
                        name="slide"
                        value={index}
                        checked={currentSlide === index}
                        onChange={handleSlideChange}
                    />
                ))}
            </div>
        </div>
    );
};

export default PopularItems;
