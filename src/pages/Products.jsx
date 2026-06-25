import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { supabase } from "../supabase.js";
import { useState,useEffect } from "react";

function Products() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const addProduct = async () => {
    const { error } = await supabase
      .from("products")
      .insert([
        {
          product_name: productName,
          price: price,
          image_url: imageUrl,
          category: category,
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      alert("🎮 Product Added Successfully!");

      setProductName("");
      setPrice("");
      setImageUrl("");
      setCategory("");
    }
  };
  useEffect(() => { fetchProducts(); }, []);
  const fetchProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if (!error) {
      setProducts(data);
    }
  };
  return (
    <>
      <Navbar />

      <div className="products-page">
        <h1>🔥 Gaming Gear Collection</h1>
        <p>
          Explore the latest gaming laptops, keyboards,
          headsets, consoles and accessories.
        </p>
      </div>

      <div className="add-product">
        <div className="add-product-header">
          <h2>🚀 Product Management Center</h2>
          <p>Add the latest gaming gear to your inventory</p>
        </div>

        <div className="form-grid">
          <input
            type="text"
            placeholder="🎮 Product Name"
            value={productName}
            onChange={(e) =>
              setProductName(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="💰 Price"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="🖼 Image URL"
            value={imageUrl}
            onChange={(e) =>
              setImageUrl(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="🏷 Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          />
        </div>

        <button
          className="add-btn"
          onClick={addProduct}
        >
          ➕ Add Product
        </button>
      </div>

      <div className="product-container">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            name={item.product_name}
            price={`₹${item.price}`}
            image={item.image_url}
          />
        ))}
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

      <Footer />
    </>
  );
}

export default Products;