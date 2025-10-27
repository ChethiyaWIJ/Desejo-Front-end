import styles from "./videoContent.module.scss";

const VideoContent = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.mainContainer}>
                <div className={styles.leftContainer}>
                    <div className={styles.textConatiner}>
                        <p className={styles.textTitle}>Inspiring and Liberating</p>
                        <hr />
                        <p className={styles.description}>We seek to inspire imagination and curiosity. And to liberate from the obvious, overused and confining</p>
                    </div>
                    <div className={styles.textConatiner}>
                        <p className={styles.textTitle}>Elegant</p>
                        <hr />
                        <p className={styles.description}>We search out pieces with clean, bold lines and a natural elegance</p>
                    </div>
                    <div className={styles.textConatiner}>
                        <p className={styles.textTitle}>Daring</p>
                        <hr />
                        <p className={styles.description}>Our goal is to enable you to make an intimate revelation. To express your own daring originality</p>
                    </div>
                </div>
                <div className={styles.videoContainer}>
                    <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/watch?v=_SPSiNavfsM"
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default VideoContent;
