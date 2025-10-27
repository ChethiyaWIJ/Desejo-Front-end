import styels from "./brandContainer.module.scss";
import Image1 from "../../assets/BrandImages/brand-img-1.jpeg";
import Image2 from "../../assets/BrandImages/brand-img-2.jpeg";
import Image3 from "../../assets/BrandImages/brand-img-3.jpeg";
import BrandLogo from "../../assets/BrandImages/luxxu-logo.png";

const BrandsContainer = () => {
    return (
        <div className={styels.wrapper}>
            <div className={styels.brandContainer}>
                <div className={styels.imgContainer}>
                    <img className={styels.img} src={Image1} alt="image-1" />
                </div>
                <div className={styels.rightConatiner}>
                    <img src={BrandLogo} alt="Brand-logo" />
                    <p>
                        PullCast was born digging deep into the wonders of
                        nature by a jeweller and a designer, which adore
                        collecting objects from outdoor experiences. <br />
                        <br />
                        Crossing the worlds of jewellery and design led to a
                        path of exploring new aesthetic design approaches with
                        architectural and artistic strong influences. Expect to
                        find diverse ranges of styles on collectable sculptural
                        hardware, wide spreading a sense of rarity and legacy,
                        grounded by ancient forms of craft.
                        <br />
                        <br /> As artists, they are dedicated to crafts and
                        surrounded with craftsmen with great expertise,
                        passionate about their art and your art. A true atelier,
                        in search of the most high-quality materials and
                        processes to translate exquisiteness and exceptionality
                        to their jewellery.
                        <br />
                        <br /> Effortlessly they craft handmade customization,
                        treasuring the creation of a bond with customers.
                        Handcrafted in Portugal and sold worldwide, they
                        actively combine the use of noble materials with
                        artisanal skills and techniques, favouring distinction.
                    </p>
                </div>
            </div>
            <div className={styels.brandContainer}>
                <div className={styels.rightConatiner}>
                    <img src={BrandLogo} alt="Brand-logo" />
                    <p>
                        Luxxu provides a harmonious synthesis between innovation
                        and tradition, the rare handwork techniques of the
                        craftsman and contemporary creativity. Daring designs in
                        lighting and furniture are symphonies created not only
                        with one key object. Ambiences are an everlasting
                        aesthetic language shared by every element.
                    </p>
                </div>
                <div className={styels.imgContainer}>
                    <img className={styels.img} src={Image2} alt="image-2" />
                </div>
            </div>
            <div className={styels.brandContainer}>
                <div className={styels.imgContainer}>
                    <img className={styels.img} src={Image3} alt="image-3" />
                </div>
                <div className={styels.rightConatiner}>
                    <img src={BrandLogo} alt="Brand-logo" />
                    <p>
                        Loomiosa’s ambition is to design and manufacture
                        lighting fixtures with a distinctive, organic but still
                        clear shape to create a truly unique atmosphere to any
                        interior. They intend to create remarkable products that
                        catch the eye immediately thanks to their individual
                        design along with the alluring quality materials
                        applied.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BrandsContainer;
