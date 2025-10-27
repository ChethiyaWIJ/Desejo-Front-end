import AdminLogin from "./adminPages/AdminLogin/AdminLogin";
import AboutUs from "./pages/AboutUs/AboutUs";
import AllProducts from "./pages/AllProducts/AllProducts";
import Cart from "./pages/Cart/Cart";
import ContactUs from "./pages/ContactUs/ContactUs";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import PartnerBrands from "./pages/PartnerBrands/PartnerBrands";
import Register from "./pages/Register/Register";
import WhyBuyFrom from "./pages/WhyBuyFrom/WhyBuyFrom";
import Wishlist from "./pages/Wishlist/Wishlist";
import "./scss/index.scss";


import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";

function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Home />
        },
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/register",
            element: <Register />
        },
        {
            path: "/aboutUs",
            element: <AboutUs />
        },
        {
            path: "/whybuyfromUs",
            element: <WhyBuyFrom />
        },
        {
            path: "/partnerBrands",
            element: <PartnerBrands />
        },
        {
            path: "/contactUs",
            element: <ContactUs />
        },
        {
            path: "/wishlist",
            element: <Wishlist />
        },
        {
            path: "/cart",
            element: <Cart />
        },
        {
            path: "/allProducts",
            element: <AllProducts />
        },

    ]);


    return <RouterProvider router={router} />;
}

export default App;
