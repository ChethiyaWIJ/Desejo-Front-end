// itemCard.tsx
import React from 'react';
import styles from './itemCard.module.scss';
import FavButton from '../FavouriteButton/FavouriteButton';

interface ItemCardProps {
  image: string;
  title: string;
  price: string;
}

const ItemCard: React.FC<ItemCardProps> = ({ image, title, price }) => {
  return (
    <div className={styles.cardContainer}>
      <img src={image} alt={title} />
      <div className={styles.itemDetails}>
        <p className={styles.itemTitle}>{title}</p>
        <p className={styles.itemPrice}>$ {price}</p>
      </div>
      <FavButton />
    </div>
  );
};

export default ItemCard;
