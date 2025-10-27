import styles from "./blog.module.scss";
import Image1 from "../../assets/Images/blog-img-1.png";
import Image2 from "../../assets/Images/blog-img-2.png";
import Image3 from "../../assets/Images/blog-img-3.jpeg";

const Blog = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>BLOG</p>
                <hr />
                <p className={styles.description}>
                    Discover how Desejo can help you to elevate your interiors
                </p>
            </div>
            <div className={styles.bottomConatiner}>
                <div className={styles.imgContainer}>
                    <img src={Image1} alt="blog-image-1" />
                    <p className={styles.imgDescription}>
                        Making a statement with exclusive door Hardware
                    </p>
                    <p className={styles.date}>21 Nov 2022</p>
                </div>
                <div className={styles.imgContainer}>
                    <img src={Image2} alt="blog-image-2" />
                    <p className={styles.imgDescription}>
                        Complement a hotel lobby, a foyer, or to elevate any
                        modern retail space
                    </p>
                    <p className={styles.date}>1 Feb 2022</p>
                </div>
                <div className={styles.imgContainer}>
                    <img src={Image3} alt="blog-image-3" />
                    <p className={styles.imgDescription}>
                        These modern items are a great way to elevate your porch
                        or balcony to achieve a relatex ambiance
                    </p>
                    <p className={styles.date}>18 Oct 2021</p>
                </div>
            </div>
            <button className={styles.button}>SEE OUR BLOG</button>
        </div>
    );
};

export default Blog;
