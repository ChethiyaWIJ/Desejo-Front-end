import CatalougeCard from "../CatalougeCard/CatalougeCard";
import styles from "./beInspired.module.scss";

const BeInspired = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.mainContainer}>
                <div className={styles.topConatiner}>
                    <p className={styles.title}>BE INSPIRED</p>
                    <hr />
                    <p className={styles.description}>
                        From Europe to New Zealand. Bringing luxury furniture
                        and designer fittings to New Zealand homes, hotels,
                        galleries, offices and yachts
                    </p>
                </div>
                <div className={styles.cardContainer}>
                    <CatalougeCard />
                    <CatalougeCard />
                    <CatalougeCard />
                    <CatalougeCard />
                </div>
            </div>
        </div>
    );
};

export default BeInspired;
