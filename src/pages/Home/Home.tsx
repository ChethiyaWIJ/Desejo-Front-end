import HomeCover from "../../components/HomeCover/HomeCover";
import Categories from "../../components/Categories/Categories";
import Brands from "../../components/Brands/Brands";
import PopularItems from "../../components/PopularItems/PopularItems";
import Experience from "../../components/Experience/Experience";
import Blog from "../../components/Blog/Blog";
import Catalouge from "../../components/Catalogue/Catalouge";
import InstagramLinks from "../../components/InstagramLinks/InstagramLinks";
import Footer from "../../components/Footer/Footer";

const Home = () => {
    return (
        <>
            <HomeCover />
            <Categories />
            <Brands />
            <PopularItems />
            <Experience />
            <Blog />
            <Catalouge />
            <InstagramLinks />
            <Footer />
        </>
    );
};

export default Home;
