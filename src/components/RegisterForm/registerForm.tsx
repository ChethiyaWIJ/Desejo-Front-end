import { Link } from "react-router-dom";
import styles from "./registerForm.module.scss";

const registerForm = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.titleContainer}>
                <p className={styles.title}>REGISTER NOW</p>
                <p className={styles.subTitle}>
                    Thank you for get back to Desejo, let's access our the best
                    recommendation for you.
                </p>
            </div>
            <div className={styles.formContainer}>
                <form className={styles.form}>
                    <div className={styles.nameContainer}>
                        <label>
                            <p>First Name</p>

                            <input
                                type="text"
                                name="name"
                                placeholder="First Name"
                            />
                        </label>
                        <label>
                            <p>Last Name</p>

                            <input
                                type="text"
                                name="name"
                                placeholder="Last Name"
                            />
                        </label>
                    </div>
                    <label>
                        <p>Email</p>
                        <input
                            type="text"
                            name="email"
                            placeholder="Last Name"
                        />
                    </label>
                    <label>
                        <p>Phone Number</p>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter Phone Number"
                        />
                    </label>
                    <label>
                        <p>Profession</p>
                        <input
                            type="text"
                            name="profession"
                            placeholder="Enter Profession"
                        />
                    </label>
                    <div className={styles.passwordContainer}>
                        <label>
                            <p>First Name</p>

                            <input
                                type="text"
                                name="name"
                                placeholder="First Name"
                            />
                        </label>
                        <label>
                            <p>Last Name</p>

                            <input
                                type="text"
                                name="name"
                                placeholder="Last Name"
                            />
                        </label>
                    </div>
                    <div className={styles.checkboxContainer}>
                        <label className={styles.checkbox}>
                            <input type="checkbox" />
                            Would you love to receive inspiration from us?
                        </label>
                    </div>
                    <p className={styles.policyDescription}>
                        Your personal data will be used to support your
                        experience throughout this website, to manage access to
                        your account, and for other purposes described in our
                        privacy policy.
                    </p>
                    <div className={styles.buttonContainer}>
                        <button className={styles.registerButton}>
                            Register Now
                        </button>
                        <Link to={"/login"} preventScrollReset={false}><button className={styles.signInButton}>Sign In</button></Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default registerForm;
