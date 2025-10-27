import React from "react";
import styles from "./checkoutPopup.module.scss";
import Image1 from "../../assets/Images/landing-img-2.jpeg";
import Image2 from "../../assets/ModalImages/modal-img-1.jpeg";
import Image3 from "../../assets/ModalImages/modal-img-2.jpeg";
import CloseIcon from "@mui/icons-material/Close";

interface CheckoutPopupProps {
    open: boolean;
    onClose: () => void;
}

const CheckoutPopup: React.FC<CheckoutPopupProps> = ({ open, onClose }) => {
    if (!open) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                onClick={(e) => {
                    e.stopPropagation();
                }}
                className={styles.modalContainer}
            >
                <div className={styles.leftContainer}>
                    <div className={styles.formContainer}>
                        <p className={styles.formTitle}>
                            How would you like to get your order?
                        </p>
                        <form action="" className={styles.form}>
                            <div className={styles.nameContainer}>
                                <div className={styles.nameInputContainer}>
                                    <label htmlFor="name">FirstName</label>
                                    <input type="text" id="name" />
                                </div>
                                <div className={styles.nameInputContainer}>
                                    <label htmlFor="surname">Last name</label>
                                    <input type="text" id="surname" />
                                </div>
                            </div>
                            <div className={styles.addressContainer}>
                                <label htmlFor="address">Street address</label>
                                <input type="text" id="address" />
                            </div>
                            <div className={styles.cityContainer}>
                                <div className={styles.cityInputContainer}>
                                    <label htmlFor="city">Town / City</label>
                                    <input type="text" id="city" />
                                </div>
                                <div className={styles.cityInputContainer}>
                                    <label htmlFor="state">State</label>
                                    <input type="text" id="state" />
                                </div>
                                <div className={styles.cityInputContainer}>
                                    <label htmlFor="zip">Postal code</label>
                                    <input type="text" id="zip" />
                                </div>
                            </div>
                            <div className={styles.emailContainer}>
                                <label htmlFor="email">Email</label>
                                <input type="text" id="email" />
                            </div>
                            <div className={styles.phoneContainer}>
                                <label htmlFor="phone">Phone</label>
                                <input type="text" id="phone" />
                            </div>
                            <button className={styles.paymentButton}>CONTINUE TO PAYMENT</button>
                        </form>
                        <div className={styles.buttonContainer}>
                            <button className={styles.deliveryButton}>
                                Delivery
                                <hr />
                            </button >
                            <button className={styles.shippingButton}>
                                Shipping
                                <hr />
                            </button>
                            <button className={styles.paymentButton}>
                                Payment
                                <hr />
                            </button>
                        </div>
                    </div>
                </div>
                <div className={styles.rigthContainer}>
                    <div className={styles.topImgContainer}>
                        <img
                            className={styles.topImage}
                            src={Image1}
                            alt="image-1"
                        />
                    </div>
                    <div className={styles.bottomImgContainer}>
                        <img
                            className={styles.bottomImage}
                            src={Image2}
                            alt="image-2"
                        />
                        <img
                            className={styles.bottomImage}
                            src={Image3}
                            alt="image-3"
                        />
                    </div>
                </div>
                <button className={styles.closeButton} onClick={onClose}>
                    <CloseIcon fontSize="small" />
                </button>
            </div>
        </div>
    );
};

export default CheckoutPopup;
