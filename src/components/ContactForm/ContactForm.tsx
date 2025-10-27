import styles from "./contactForm.module.scss";

const ContactForm = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.formContainer}>
                <div className={styles.topConatiner}>
                    <p className={styles.title}>CONTACT US</p>
                    <hr />
                    <p className={styles.description}>
                        We would love to hear from you and help you tell your
                        story with Desejo.
                    </p>
                </div>
                <form className={styles.form}>
                    <div className={styles.nameContainer}>
                        <input
                            type="text"
                            name="name"
                            placeholder="*First name"
                        />
                        <input
                            type="text"
                            name="name"
                            placeholder="*Last name"
                        />
                    </div>
                    <div className={styles.emailContainer}>
                        <input
                            type="email"
                            name="email"
                            placeholder="*Your email adress"
                        />
                    </div>
                    <div className={styles.contactNuContainer}>
                        <input
                            type="tel"
                            name="Phone Number"
                            placeholder="*Phone Number"
                        />
                        <input
                            type="text"
                            name="name"
                            placeholder="Special notes"
                        />
                    </div>
                    <div className={styles.messageContainer}>
                        <input
                            type="text"
                            name="name"
                            placeholder="*Enter your message"
                        />
                    </div>
                    <div className={styles.checkboxContainer}>
                        <label>
                            <input type="checkbox" />
                            I have read and accept your <span>privacy policy*</span>
                        </label>
                    </div>
                    <div className={styles.buttonContainer}>
                        <button className={styles.button}>SUBMIT QUERY</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactForm;
