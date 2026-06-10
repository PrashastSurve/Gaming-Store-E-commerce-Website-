import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
    

      <section className="products">
        <h2>Featured Gaming Products</h2>

       
        <div className="product-container">
          <ProductCard
            name="Gaming Laptop"
            price="₹89,999"
            image="https://images.unsplash.com/photo-1593640408182-31c70c8268f5"
          />

          <ProductCard
            name="Gaming Headset"
            price="₹4,999"
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
          />

          <ProductCard
            name="Mechanical Keyboard"
            price="₹3,499"
            image="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
          />

          <ProductCard
            name="Gaming Mouse"
            price="₹1,999"
            image="https://images.unsplash.com/photo-1527814050087-3793815479db"
          />
        </div>
      </section>

      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;