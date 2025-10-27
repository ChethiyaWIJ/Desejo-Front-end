import Footer from '../../components/Footer/Footer';
import NavBar from '../../components/NavBar/NavBar';
import styles from './register.module.scss';
import Photo from '../../assets/Images/login-img.jpeg'
import RegisterForm from '../../components/RegisterForm/registerForm';

const Register = () => {

  return (
    <>
        <NavBar toggleCategories={function (): void {
        throw new Error('Function not implemented.');
      } } />
        <div className={styles.registerConatiner}>
                <div className={styles.imgContainer}>
                    <img src={Photo} alt="login-image" />
                </div>
                <div className={styles.formContainer}>
                    <RegisterForm />
                </div>
            </div>
        <Footer />
    </>
  )
}

export default Register