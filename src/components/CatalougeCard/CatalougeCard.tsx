import styles from "./catalougeCard.module.scss";
import CatalougeCardImg from "../../assets/Images/CatalougeCard.jpeg";

const CatalougeCard = () => {
    return (
        <div className={styles.cardContainer}>
            <img src={CatalougeCardImg} alt="catalouge-thumbanil" />
            <div className={styles.textConatainer}>
                <p className={styles.title}>Door Hardware Catalogue</p>
                <p className={styles.description}>discover more</p>
            </div>
        </div>
    );
};

export default CatalougeCard;
