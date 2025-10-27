import React, { useState } from 'react';
import styles from "./cartItemCard.module.scss";
import FavButton from "../FavouriteButton/FavouriteButton";
import CloseIcon from '@mui/icons-material/Close';

interface CartItemCardProps {
    image: string;
    title: string;
    description: string;
    price: string;
    initialNumberOfItems: number;
    onClose?: () => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
    image,
    title,
    description,
    price,
    initialNumberOfItems,
    onClose,
}) => {
    const [numberOfItems, setNumberOfItems] = useState(initialNumberOfItems);

    const handleIncrease = () => {
        setNumberOfItems((prevCount) => prevCount + 1);
    };

    const handleDecrease = () => {
        if (numberOfItems > 1) {
            setNumberOfItems((prevCount) => prevCount - 1);
        }
    };

    return (
        <div className={styles.cardContainer}>
            <div className={styles.leftContainer}>
                <img src={image} alt="cart-item-image" />
                <FavButton />
            </div>
            <div className={styles.rightContainer}>
                <p className={styles.itemTitle}>{title}</p>
                <p className={styles.itemDescription}>{description}</p>
                <p className={styles.price}>{price}</p>
                <div className={styles.numberOfItemsContainer}>
                    <button className={styles.decreaseOne} onClick={handleDecrease}>{"-"}</button>
                    <p className={styles.numberOfItems}>{numberOfItems}</p>
                    <button className={styles.increaseOne} onClick={handleIncrease}>{"+"}</button>
                </div>
            </div>
            <button className={styles.closeButton} onClick={onClose}><CloseIcon fontSize="small" /></button>
        </div>
    );
};

export default CartItemCard;
