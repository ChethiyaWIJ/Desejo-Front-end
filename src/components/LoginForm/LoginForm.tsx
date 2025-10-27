import { Link } from "react-router-dom";
import styles from "./loginForm.module.scss";

const LoginForm = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.titleContainer}>
                <p className={styles.title}>Login to your account</p>
                <p className={styles.subTitle}>
                    Thank you for get back to Desejo, let's access our the best
                    recommendation for you.
                </p>
            </div>
            <div className={styles.formContainer}>
                <form className={styles.form}>
                    <label>
                        <p> Username or Email</p>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Username or Email"
                        />
                    </label>
                    <label>
                        <p>Password</p>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                        />
                    </label>
                    <div className={styles.checkboxContainer}>
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <p>Reset password?</p>
                    </div>
                    <div className={styles.buttonContainer}>
                        <button className={styles.signInButton}>Sign In</button>
                        <Link to={"/register"}>
                            <button className={styles.registerButton}>
                                Register Now
                            </button>
                        </Link>
                    </div>
                </form>
                {/* <div className={styles.formBottomContainer}>
                    <label>
                        <input type="checkbox" />
                        Remember me
                    </label>
                    <p>Reset password?</p>
                </div> */}
            </div>
        </div>
    );
};

export default LoginForm;
