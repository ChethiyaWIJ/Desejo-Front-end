import styles from "./experience.module.scss";

function Experience() {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>THE OUR EXPERIENCE</p>
                <hr />
                <p className={styles.description}>
                    Even more reason to choose us
                </p>
            </div>
            <div className={styles.bottomConatiner}>
                <div className={styles.textContainer}>
                    <p className={styles.textTitle}>WORRYFREE SHIPPING</p>
                    <p className={styles.textDescription}>
                        We use reputable international shippers so your purchase
                        is safely packed and carefully transported.
                    </p>
                </div>
                <div className={styles.textContainer}>
                    <p className={styles.textTitle}>UNIQUE SELECTION</p>
                    <p className={styles.textDescription}>
                        We only choose items that meet our expectations of
                        unique design, bold elegance and supreme quality.
                    </p>
                </div>
                <div className={styles.textContainer}>
                    <p className={styles.textTitle}>HIGH STANDARDS</p>
                    <p className={styles.textDescription}>
                        We only choose items that meet our expectations of
                        unique design, bold elegance and supreme quality.
                    </p>
                </div>
                <div className={styles.textContainer}>
                    <p className={styles.textTitle}>HIGH STANDARDS</p>
                    <p className={styles.textDescription}>
                        We interact directly with designers and manufacturers to
                        ensure quality requirements are met and all items are
                        examined at source.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Experience;
