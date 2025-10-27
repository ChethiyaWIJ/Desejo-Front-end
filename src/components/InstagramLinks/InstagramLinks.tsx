import styles from "./instagramLinks.module.scss";
import { InstagramEmbed } from "react-social-media-embed";

const InstagramLinks = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.topConatiner}>
                <p className={styles.title}>DESEJO on INSTAGRAM</p>
                <hr />
                <p className={styles.description}>
                    Follow us on instagram:{" "}
                    <a
                        href="https://www.instagram.com/desejo_nz?igshid=OGQ5ZDc2ODk2ZA=="
                        rel="noopener"
                        target="_blank"
                    >
                        @desejo_nz
                    </a>
                </p>
            </div>

            <div className={styles.postLinkContainer}>
                <div className={styles.embedContainer}>
                    <InstagramEmbed
                        url="https://www.instagram.com/p/C0uiC3iv0Zm/?utm_source=ig_web_copy_link&igshid=MzRlODBiNWFlZA=="
                        width={328}
                        height={600}
                    />
                </div>
                <div className={styles.embedContainer}>
                    <InstagramEmbed
                        url="https://www.instagram.com/reel/Cxhd-UEyZE2/?igshid=MzRlODBiNWFlZA=="
                        width={328}
                    />
                </div>
                <div className={styles.embedContainer}>
                    <InstagramEmbed
                        url="https://www.instagram.com/p/C0K6W8hpkWl/?igshid=MzRlODBiNWFlZA=="
                        width={328}
                        height={600}
                    />
                </div>
                <div className={styles.embedContainer}>
                    <InstagramEmbed
                        url="https://www.instagram.com/reel/CyFE_mVyczJ/?igshid=MzRlODBiNWFlZA=="
                        width={328}
                    />
                </div>
            </div>
            <button className={styles.viewButton}>VIEW ON INSTAGRAM</button>
        </div>
    );
};

export default InstagramLinks;
