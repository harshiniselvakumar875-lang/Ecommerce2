
import React, { useState } from "react";
import { Button } from "@mui/material";
import "./App.css";
import Logo from './images/logo.jpg';
import Home from "./Home";
import OrderPage from "./OrderPage";
import Tracker from "./Tracker";
import Admin from "./Admin";

function App() {

    const [page, setPage] = useState("home");
    const [product, setProduct] = useState(null);
    const [orderId, setOrderId] = useState("");

    return (
        <div>
            <center>

            <nav className="navbar">
                <a href="/">
                <img src={Logo} alt="Store Logo" style={{height:"40px",width:"40px "}} />
                </a>

                <h2>Selva Store</h2>

                <div>
                    <Button onClick={() => setPage("home")}>Home</Button>
                    <Button onClick={() => setPage("order")}>Order</Button>
                    <Button onClick={() => setPage("tracker")}>Track Order</Button>
                    <Button onClick={() => setPage("admin")}>Admin</Button>
                </div>
            </nav>

            {page === "home" && (
                <Home
                    onOrder={(selectedProduct) => {
                        setProduct(selectedProduct);
                        setPage("order");
                    }}
                />
            )}

            {page === "order" && (
                <OrderPage
                    product={product}
                    onSuccess={(order) => {
                        setOrderId(order._id);
                        setPage("tracker");
                    }}
                />
            )}

            {page === "tracker" && (
                <Tracker initialOrderId={orderId} />
            )}

            {page === "admin" && (
                <Admin />
            )}
</center>
        </div>
    );
}

export default App;
