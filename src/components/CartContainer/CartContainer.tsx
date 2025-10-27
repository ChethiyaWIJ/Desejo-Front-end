import React, { useState } from "react";
import CartItemCard from "../CartItemCard/CartItemCard";
import styles from "./cartContainer.module.scss";
import CartImage1 from "../../assets/CartItems/cart-item-1.jpeg";
import CartImage2 from "../../assets/CartItems/cart-item-2.png";
import CartImage3 from "../../assets/CartItems/cart-item-3.png";
import CheckoutPopup from "../CheckoutPopup/CheckoutPopup";

interface CartItem {
    id: number;
    image: string;
    title: string;
    description: string;
    price: string;
    numberOfItems: number;
}

const CartContainer: React.FC = () => {
    const [openModal, setOpenModal] = useState(false)
    const [cartItems, setCartItems] = useState<CartItem[]>([
        {
            id: 1,
            image: CartImage1,
            title: "NEEDLE TABLE LAMP",
            description:
                "METALS: BLACK NICKEL PLATED WOOD: EBONY GEOMETRIC MOSAIC FABRIC VELVET: Ambar",
            price: "$4567",
            numberOfItems: 1,
        },
        {
            id: 2,
            image: CartImage2,
            title: "NEEDLE TABLE LAMP",
            description:
                "METALS: BLACK NICKEL PLATED WOOD: EBONY GEOMETRIC MOSAIC FABRIC VELVET: Ambar",
            price: "$4567",
            numberOfItems: 1,
        },
        {
            id: 3,
            image: CartImage3,
            title: "NEEDLE TABLE LAMP",
            description:
                "METALS: BLACK NICKEL PLATED WOOD: EBONY GEOMETRIC MOSAIC FABRIC VELVET: Ambar",
            price: "$4567",
            numberOfItems: 1,
        },
    ]);

    const handleRemoveCartItem = (itemId: number) => {
        setCartItems((prevItems) =>
            prevItems.filter((item) => item.id !== itemId)
        );
    };

    return (
        <div className={styles.wrapper}>
            <CheckoutPopup open={openModal} onClose={() => setOpenModal(false)}/>
            <div className={styles.mainContainer}>
                <div className={styles.topContainer}>
                    {/* <p>{`Wishlist (${numberOfItems})`}</p> */}
                    <p>Wishlist (8)</p>
                    <p>Total - $0</p>
                    <button>CHECKOUT ALL</button>
                </div>
                <hr className={styles.hr} />
                <div className={styles.bottomConatiner}>
                    <div className={styles.bottomLeftConatiner}>
                        {cartItems.map((item) => (
                            <CartItemCard
                                key={item.id}
                                image={item.image}
                                title={item.title}
                                description={item.description}
                                price={item.price}
                                initialNumberOfItems={item.numberOfItems}
                                onClose={() => handleRemoveCartItem(item.id)}
                            />
                        ))}
                    </div>
                    <div className={styles.bottomRightContainer}>
                        <div className={styles.couponConatiner}>
                            <p>Do you have a coupon code?</p>
                            <div className={styles.couponInputContainer}>
                                <input type="text" placeholder="Coupon code" />
                                <button>APPLY COUPON</button>
                            </div>
                            
                        </div>
                        <div className={styles.summaryContainer}>
                            <p>ORDER SUMMARY</p>
                            <table>
                                <tr>
                                    <td>Subtotal</td>
                                    <td>$5654</td>
                                </tr>
                                <tr>
                                    <td>Shipping</td>
                                    <td>-</td>
                                </tr>
                                <tr>
                                    <td>Discount</td>
                                    <td>-</td>
                                </tr>
                                <hr />
                                <tr>
                                    <td>Total</td>
                                    <td>$5654</td>
                                </tr>
                            </table>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.checkOutButton} onClick={() => setOpenModal(true)}>CHECKOUT</button>
                            <p className={styles.orText}>OR</p>
                            <button className={styles.quoteAddButton}>ADD TO QUOTE</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartContainer;
