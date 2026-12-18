
import React, { useEffect, useState } from "react";
import { Container, Button } from "@mui/material";
import axios from "axios";

function Home({ onOrder }) {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/products")
            .then(res => setProducts(res.data))
            .catch(() => alert("Unable to load products"));
    }, []);

    return (
        <Container sx={{ mt: 4 }}>

            <h1>Welcome to ShopEasy</h1>
            <p>Find your favourite products here!</p>

            <div className="product-list">

                {products.map(product => (

                    <div className="product-card" key={product._id}>

                        <img
                            src={product.image || "https://placehold.co/300x180?text=Product"}
                            alt={product.name}
                        />

                        <h3>{product.name}</h3>

                        <p>Price: ₹{product.price}</p>

                        <p>Stock: {product.stock}</p>

                        <Button
                            variant="contained"
                            disabled={product.stock < 1}
                            onClick={() => onOrder(product)}
                        >
                            Order Now
                        </Button>

                    </div>

                ))}

            </div>

        </Container>
    );
}

export default Home;
