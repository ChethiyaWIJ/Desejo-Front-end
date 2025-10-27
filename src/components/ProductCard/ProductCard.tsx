// itemCard.tsx
import React from 'react';
import styles from './productCard.module.scss';
import FavButton from '../FavouriteButton/FavouriteButton';
import ColorTag1 from '../../assets/ColorTag/color-tag-1.jpeg'
import ColorTag2 from '../../assets/ColorTag/color-tag-2.jpeg'
import ColorTag3 from '../../assets/ColorTag/color-tag-3.jpeg'
import ColorTag4 from '../../assets/ColorTag/color-tag-4.jpeg'

interface ItemCardProps {
  image: string;
  title: string;
  price: string;
}

const ProductCard: React.FC<ItemCardProps> = ({ image, title, price }) => {
  return (
    <div className={styles.cardContainer}>
      <img src={image} alt={title} />
      <div className={styles.itemDetails}>
        <p className={styles.itemTitle}>{title}</p>
        <p className={styles.itemPrice}>$ {price}</p>
        <div className={styles.colorTagConatiner}>
            <div className={styles.colorTag}>
                <img src={ColorTag1} alt="product-color-tag" />
            </div>
            <div className={styles.colorTag}>
                <img src={ColorTag2} alt="product-color-tag" />
            </div>
            <div className={styles.colorTag}>
                <img src={ColorTag3} alt="product-color-tag" />
            </div>
            <div className={styles.colorTag}>
                <img src={ColorTag4} alt="product-color-tag" />
            </div>
        </div>
      </div>
      <FavButton />
    </div>
  );
};

export default ProductCard;
