import styles from "./beInspiredContainer.module.scss";
import Image from '../../assets/Images/be-inspired-img.jpeg';

const BeInspiredContainer = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.mainContainer}>
                <div className={styles.imageContainer}>
                    <img src={Image} alt="image" />
                </div>
                <div className={styles.textContainer}>
                    <p className={styles.title}>BE INSPIRED</p>
                    <div className={styles.descriptionContainer}>
                        <p>
                            You receive regular updates from us as your item
                            makes it way through each stage of its journey, with
                            progress accurately tracked online.
                        </p>
                        <p>
                            We interact directly with designers and
                            manufacturers to ensure quality requirements are met
                            and all items are examined at source.
                        </p>
                        <p>
                            We use reputable international shippers so your
                            purchase is safely packed and carefully transported.
                        </p>
                        <p>
                            We only choose items that meet our expectations of
                            unique design, bold elegance and supreme quality.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BeInspiredContainer;
