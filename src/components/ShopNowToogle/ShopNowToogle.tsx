import { Link } from "react-router-dom";
import styles from "./showNowToogle.module.scss";

const ShopNowToogle = () => {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.subContainer}>
                <p className={styles.title}>SHOP BY BRANDS</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Pullcast</p>
                    <p> Luxxu</p>
                    <p>Loomiosa</p>
                    <p>Bocadolobo</p>
                </div>
                <Link to={"/allProducts"}><button className={styles.shopNowbutton}>SHOP ALL</button></Link>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>DOOR HARDWARE</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Drawer Handles</p>
                    <p> Door Pulls</p>
                    <p>Door Levers</p>
                    <p>Door Knobs</p>
                    <p>Cabinet Handles</p>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>FURNITURE</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Cabinets</p>
                    <p> Centre Tables</p>
                    <p>Chairs</p>
                    <p>Dining Tables</p>
                    <p>Side Tables</p>
                    <p>Sofas And Armchairs</p>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>FURNITURE</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Bar Cabinets, Bar Tables And Bar Chairs</p>
                    <p> Beds, Nightstand And Dressers</p>
                    <p>Bookcases And Desks</p>
                    <p>Stool And Ottomans</p>
                    <p>Sideboards And Consoles</p>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>LIGHTING</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Chandeliers</p>
                    <p> Floor Lamps</p>
                    <p>Table Lamps</p>
                    <p>Wall Lights</p>
                    <p>Suspensions</p>
                    <p>Plafonds</p>
                    <p>Pendants</p>
                </div>
            </div>
            <div className={styles.subContainer}>
                <p className={styles.title}>MIRRORS</p>
                <hr />
                <div className={styles.listContainer}>
                    <p>Mirrors</p>
                    <p> Wall Light Mirrors</p>
                </div>
            </div>
        </div>
    );
};

export default ShopNowToogle;
