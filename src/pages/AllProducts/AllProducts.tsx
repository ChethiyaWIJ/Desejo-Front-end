import AllProductContainer from "../../components/AllProductsContainer/AllProductsContainer"
import AllProductsCover from "../../components/AllProductsCover/AllProductsCover"
import Catalouge from "../../components/Catalogue/Catalouge"
import Footer from "../../components/Footer/Footer"


const AllProducts = () => {
  return (
    <>
        <AllProductsCover />
        <AllProductContainer />
        <Catalouge />
        <hr style={{ backgroundColor: '#BA9739', border: 'none', height: '0.125rem' }} />
        <Footer />

    </>
  )
}

export default AllProducts