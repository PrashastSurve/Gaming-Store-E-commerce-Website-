import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Products() {
  return (
    <>
      <Navbar />
      <div className="products-page">
  <h1>🔥 Gaming Gear Collection</h1>
  <p>
    Explore the latest gaming laptops, keyboards, headsets,
    consoles and accessories.
  </p>
</div>

      <div className="products-page">
        <h1>Gaming Products</h1>

        <div className="product-container">
          <ProductCard
            name="Gaming Laptop"
            price="₹89,999"
            image="https://images.unsplash.com/photo-1593640408182-31c70c8268f5"
          />

          <ProductCard
            name="Gaming Mouse"
            price="₹1,999"
            image="https://images.unsplash.com/photo-1527814050087-3793815479db"
          />

          <ProductCard
            name="Mechanical Keyboard"
            price="₹3,499"
            image="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
          />

          <ProductCard
            name="Gaming Headset"
            price="₹4,999"
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
          />

          <ProductCard
            name="PlayStation 5"
            price="₹54,999"
            image="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
          />

          <ProductCard
            name="Xbox Series X"
            price="₹49,999"
            image="https://images.unsplash.com/photo-1621259182978-fbf93132d53d"
          />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products;