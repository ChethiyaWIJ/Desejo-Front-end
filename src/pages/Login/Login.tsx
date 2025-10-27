import Footer from "../../components/Footer/Footer";
import NavBar from "../../components/NavBar/NavBar";
import styles from "./login.module.scss";
import Photo from "../../assets/Images/login-img.jpeg";
import LoginForm from "../../components/LoginForm/LoginForm";

const Login = () => {
    return (
        <>
            <NavBar />
            <div className={styles.loginConatiner}>
                <div className={styles.imgContainer}>
                    <img src={Photo} alt="login-image" />
                </div>
                <div className={styles.formContainer}>
                    <LoginForm />
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Login;
