import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./categories.module.scss";
import Image1 from '../../assets/Images/category-card-1.jpeg';
import Image2 from '../../assets/Images/category-card-2.jpeg';
import Image3 from '../../assets/Images/category-card-3.jpeg';
import Image4 from '../../assets/Images/category-card-4.jpeg';
import Image5 from '../../assets/Images/category-card-5.jpeg';
import Image6 from '../../assets/Images/category-card-6.jpeg';

const Categories = () => {
    return (
        <div className={styles.container}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>
                    SHOP LUXURY FURNITURE AND FITTINGS
                </p>
                <hr />
                <p className={styles.description}>Unique, modern designs and craftsmenship.</p>
            </div>
            <div className={styles.cardContainer}>
            <CategoryCard imageSrc={Image1} title="Furniture" />
            <CategoryCard imageSrc={Image2} title="Lighting" />
            <CategoryCard imageSrc={Image3} title="Door Hardware" />
            <CategoryCard imageSrc={Image4} title="Mirrors" />
            <CategoryCard imageSrc={Image5} title="Kids Collection" />
            <CategoryCard imageSrc={Image6} title="Outdoor" />

            </div>
        </div>
    );
};

export default Categories;
