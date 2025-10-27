// CategoryCard.tsx

import React from 'react';
import styles from './categorycard.module.scss';

interface CategoryCardProps {
  imageSrc: string;
  title: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ imageSrc, title }) => {
  return (
    <div className={styles.cardContainer}>
      <img src={imageSrc} alt="card-image" />
      <div className={styles.cardBottomContainer}>
        <p className={styles.cardTitle}>{title}</p>
        <p className={styles.moreLinkText}>discover more</p>
      </div>
    </div>
  );
};

export default CategoryCard;
