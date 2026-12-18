import axios from "axios";
import React, { useState } from "react";
import "./Ecommerce.css";

function Ecommerce() {

  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 1499,
      oldPrice: 2499,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      category: "Electronics",
      price: 2499,
      oldPrice: 3999,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      category: "Fashion",
      price: 1999,
      oldPrice: 2999,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      category: "Accessories",
      price: 999,
      oldPrice: 1499,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ];

  axios.get("http://localhost:5000/products")
  .then((res)=>console.log(res.data))

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );


  const addToCart = (item) => {
    setCart([...cart, item]);
  };



  const total = cart.reduce(
    (sum, item) => sum + item.price, 0
  );

  return (
    <div>

      <header className="header">

        <h2>🛍 Shopsy</h2>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <h3>🛒 {cart.length}</h3>

      </header>

    
      <section className="banner" id="home">

        <div>
          <h1>Welcome to Shopsy</h1>
          <h3>Discover products you'll love.</h3>

          <button onClick={() =>
            document.getElementById("products").scrollIntoView()
          }>
            Shop Now →
          </button>
        </div>

        <h1>🛍️</h1>

      </section>

      {/* Products */}
      <section id="products">

        <div className="heading">
          <h2>Our Products</h2>
          <p>{filteredProducts.length} Products</p>
        </div>

        <div className="product-container">

          {filteredProducts.map((item) => (

            <div className="product-card" key={item.id}>

              <span className="category">
                {item.category}
              </span>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <h3 className="price">
                ₹{item.price}
                <del> ₹{item.oldPrice}</del>
              </h3>

              <p>⭐ {item.rating} (Customer Reviews)</p>

              <button onClick={() => addToCart(item)}>
                🛒 Add to Cart
              </button>

            </div>

          ))}

        </div>

      </section>
{/* <section id="about">
<h1>This is our about Page</h1>
</section> */}
      
      <section className="cart-section">

        <h2>🛒 My Cart ({cart.length} items)</h2>

        {cart.map((item, index) => (

          <div className="cart-item" key={index}>

            <img src={item.image} alt={item.name} />

            <h4>{item.name}</h4>

            <p>₹{item.price}</p>

          </div>

        ))}

        <h2 className="total">Total: ₹{total}</h2>

      </section><br/>
      <footer className="footer">
        <p>Copyright @ 2026 Shopsy.All rights reserved</p>
      </footer>

    </div>
  );
}

export default Ecommerce;
