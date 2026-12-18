
import React, { useEffect, useState } from "react";
import { Container, Button } from "@mui/material";
import axios from "axios";

function Admin() {

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState("");
    const [editId, setEditId] = useState(null);

    // Load Products and Orders
    const loadData = async () => {
        try {
            const productRes = await axios.get("http://localhost:5000/products");
            setProducts(productRes.data);

            const orderRes = await axios.get("http://localhost:5000/orders");
            setOrders(orderRes.data);
        } catch (error) {
            alert("Unable to load data");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Add or Update Product
    const saveProduct = async () => {

        const data = {
            name: name,
            price: Number(price),
            stock: Number(stock),
            image: image
        };

        try {
            if (editId) {
                await axios.put(`http://localhost:5000/products/${editId}`, data);
                alert("Product Updated");
            } else {
                await axios.post("http://localhost:5000/products", data);
                alert("Product Added");
            }

            clearForm();
            loadData();

        } catch (error) {
            alert("Unable to save product");
        }
    };

    // Clear Form
    const clearForm = () => {
        setName("");
        setPrice("");
        setStock("");
        setImage("");
        setEditId(null);
    };

    // Edit Product
    const edit = (product) => {
        setName(product.name);
        setPrice(product.price);
        setStock(product.stock);
        setImage(product.image || "");
        setEditId(product._id);
    };

    // Delete Product
    const remove = async (id) => {

        if (!window.confirm("Delete product?")) {
            return;
        }

        try {
            await axios.delete(`http://localhost:5000/products/${id}`);
            alert("Product Deleted");
            loadData();
        } catch (error) {
            alert("Unable to delete product");
        }
    };

    // Update Order Status
    const changeStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/orders/${id}`, {
                status: status
            });

            alert("Order Status Updated");
            loadData();
        } catch (error) {
            alert("Unable to update status");
        }
    };

    return (
        <Container sx={{ mt: 4 }}>

            <h1>Admin Dashboard</h1>

            {/* Add Product */}

            <div className="admin-form">

                <h2>{editId ? "Edit Product" : "Add Product"}</h2>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Stock"
                    value={stock}
                    onChange={e => setStock(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={e => setImage(e.target.value)}
                />

                <Button variant="contained" onClick={saveProduct}>
                    {editId ? "Update Product" : "Add Product"}
                </Button>

                {editId && (
                    <Button onClick={clearForm}>
                        Cancel
                    </Button>
                )}

            </div>

            {/* Manage Products */}

            <h2>Manage Products</h2>

            {products.map(product => (

                <div className="admin-item" key={product._id}>

                    <h3>{product.name}</h3>

                    <p>Price: ₹{product.price}</p>
                    <p>Stock: {product.stock}</p>

                    <Button onClick={() => edit(product)}>
                        Edit
                    </Button>

                    <Button
                        color="error"
                        onClick={() => remove(product._id)}
                    >
                        Delete
                    </Button>

                </div>

            ))}

            {/* Manage Orders */}

            {/* <h2>Manage Orders</h2>

            {orders.map(order => (

                <div className="admin-item" key={order._id}>

                    <h3>{order.productName}</h3>

                    <p>Customer: {order.customerName}</p>
                    <p>Order ID: {order._id}</p>
                    <p>Total: ₹{order.total}</p>

                    <label>Order Status</label>

                    <select
                        value={order.status}
                        onChange={e =>
                            changeStatus(order._id, e.target.value)
                        }
                    >
                        <option>Order Placed</option>
                        <option>Packed</option>
                        <option>Shipped</option>
                        <option>Out for Delivery</option>
                        <option>Delivered</option>
                    </select>

                </div>

            ))}

        </Container> */}
    {/* );
} */}

<h2>Manage Orders</h2>

{orders.map((order) => (
  <div className="admin-item" key={order._id}>

    <h3>{order.productName}</h3>

    <p>Customer: {order.customerName}</p>

    <p>Order ID: {order._id}</p>

    <p>Current Status: {order.status}</p>

    <label>Update Order Status: </label>

    <select
      value={order.status}
      onChange={(e) =>
        changeStatus(order._id, e.target.value)
      }
    >
      <option value="Order Placed">Order Placed</option>
      <option value="Packed">Packed</option>
      <option value="Shipped">Shipped</option>
      <option value="Out for Delivery">Out for Delivery</option>
      <option value="Delivered">Delivered</option>
    </select>

  </div>
))}
</Container> 
    )
}

export default Admin;
