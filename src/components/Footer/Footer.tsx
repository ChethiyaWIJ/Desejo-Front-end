import styles from "./footer.module.scss";
import Logo from "../../assets/Logo/main-logo.png";
import FacebookIcon from '../../assets/Icons/facebook.svg';
import Instagram from '../../assets/Icons/🦆 icon _instagram_.svg'
import TikTok from '../../assets/Icons/tik-tok-icon.svg'
import Pinterest from '../../assets/Icons/🦆 icon _pinterest_.svg'
import LinkedIn from '../../assets/Icons/🦆 icon _linkedin in_.svg'
import APIcon from '../../assets/Icons/23da781d9dbef633e8f6621d442dd330.png'
import EmailIcon from '../../assets/Icons/email.svg'
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.topContainer}>
                <div className={styles.topLeftContainer}>
                    <div>
                        <img className={styles.logo} src={Logo} alt="logo" />
                    </div>
                    <p>
                        For beautiful door hardware, elegant furniture, bold
                        mirrors and sumptuous lighting. Express your own daring
                        originality and tell your story with Desejo.
                    </p>
                    <div className={styles.socialLinksConatiner}>
                        <p>CONNECT ON SOCIALS</p>
                        <div className={styles.iconContainer}>
                            <img src={FacebookIcon} alt="facebook-icon" />
                            <img src={Instagram} alt="instagram-icon" />
                            <img src={TikTok} alt="tik-tok-icon" />
                            <img src={Pinterest} alt="pintertest-ic0n" />
                            <img src={LinkedIn} alt="linkedin-icon" />
                            <img src={APIcon} alt="ap-icon" />
                        </div>
                    </div>
                </div>
                <div className={styles.topMiddleContainer}>
                    <div className={styles.productsContainer}>
                        <p>Products</p>
                        <ul>
                            <li>All Products</li>
                            <li>Door Hardware</li>
                            <li>Furniture</li>
                            <li>Lighting</li>
                            <li>Mirrors</li>
                        </ul>
                    </div>
                    <div className={styles.desireContainer}>
                        <p>Desire</p>
                        <ul>
                            <li>Inspiration</li>
                            <li>Finishes</li>
                            <li>Your Account</li>
                            <li>Quote Request</li>
                        </ul>
                    </div>
                    <div className={styles.linksContainer}>
                        <p>Quick Links</p>
                        <ul>
                            <li>FAQs</li>
                            <Link to={"/aboutUs"}>
                                <li>About Us</li>
                            </Link>
                            <Link to={"/contactUs"}>
                                <li>Contact Us</li>
                            </Link>
                            <li>Terms and Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                </div>
                <div className={styles.topRightContainer}>
                    <p className={styles.newsletterTitle}>Newsletter</p>
                    <p className={styles.newsletterDes}>Be the first to know about new products, design news, specials offers and promotions.</p>
                    <div className={styles.newsletterContainer}>
                        <img src={EmailIcon} alt="email-icon" />
                        <input type="email" placeholder="Enter your email"/>
                        <button className={styles.submitButton}>Submit</button>
                    </div>
                </div>
            </div>
            <div className={styles.bottomContainer}>
                <hr />
                <p>© 2022, All Rights Reserved</p>
            </div>
        </div>
    );
};

export default Footer;
