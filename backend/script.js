const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "shopeasy_jwt_secret_2026_key";

app.use(cors());
app.use(express.json());

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");
    await syncCatalogProducts();
  })
  .catch(err => console.log(err));

// USER SCHEMA
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  address: { type: String, default: "" },
  phone: { type: String, default: "" }
}, { timestamps: true });

// PRODUCT SCHEMA
const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  price: Number,
  originalPrice: Number,
  image: String,
  images: [String],
  rating: Number,
  reviewsCount: Number,
  highlights: [String],
  specifications: [{ label: String, value: String }],
  reviews: [{ userName: String, rating: Number, comment: String, date: String }],
  trending: { type: Boolean, default: false },
  stock: Number
}, { timestamps: true });

// CART SCHEMA
const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  quantity: { type: Number, default: 1 }
}, { timestamps: true });

// WISHLIST SCHEMA
const wishlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }
}, { timestamps: true });

// ORDER SCHEMA
const orderSchema = new mongoose.Schema({
  orderNumber: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: Array,
  address: String,
  phone: String,
  paymentMethod: String,
  totalAmount: Number,
  status: { type: String, default: "Confirmed" }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
const Product = mongoose.model("Product", productSchema);
const Cart = mongoose.model("Cart", cartSchema);
const Wishlist = mongoose.model("Wishlist", wishlistSchema);
const Order = mongoose.model("Order", orderSchema);

// AUTHENTICATION
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "Login required" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

// REGISTER
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    if (password.length < 6)
      return res.status(400).json({ message: "Password minimum 6 characters" });

    const exists = await User.findOne({ email: email.toLowerCase() });

    if (exists)
      return res.status(409).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed
    });

    const token = jwt.sign(
      { id: newUser._id },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Registered successfully",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        address: newUser.address,
        phone: newUser.phone
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
app.post("/api/login", async (req, res) => {
  try {
    const user = await User.findOne({
      email: (req.body.email || "").toLowerCase()
    });

    if (!user || !(await bcrypt.compare(req.body.password || "", user.password)))
      return res.status(401).json({ message: "Invalid login" });

    const token = jwt.sign(
      { id: user._id },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        address: user.address,
        phone: user.phone
      },
      message: "Login successful"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL PRODUCTS
app.get("/api/products", async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    if (category && category !== "All" && category !== "All Categories") {
      filter.category = { $regex: `^${category}$`, $options: "i" };
    }

    let query = Product.find(filter);
    if (sort === "low") query = query.sort({ price: 1 });
    else if (sort === "high") query = query.sort({ price: -1 });
    else query = query.sort({ trending: -1, _id: 1 });

    const products = await query;
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE PRODUCT
app.get("/api/products/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID" });

    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE / STORE PRODUCT IN MONGODB
app.post("/api/products", async (req, res) => {
  try {
    const {
      name,
      description,
      category = "More",
      price,
      originalPrice,
      image,
      images,
      rating = 4.5,
      reviewsCount = 1,
      highlights = [],
      specifications = [],
      trending = false,
      stock = 20
    } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: "Product name and price are required" });
    }

    const numericPrice = Number(price);
    const numericMrp = originalPrice ? Number(originalPrice) : Math.round(numericPrice * 1.4);
    const mainImage = image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";

    const product = await Product.create({
      name: name.trim(),
      description: description || `${name.trim()} - quality product from ShopEasy.`,
      category,
      price: numericPrice,
      originalPrice: numericMrp,
      image: mainImage,
      images: Array.isArray(images) && images.length ? images : [mainImage],
      rating: Number(rating),
      reviewsCount: Number(reviewsCount),
      highlights: Array.isArray(highlights) ? highlights : [],
      specifications: Array.isArray(specifications) ? specifications : [],
      reviews: [],
      trending: Boolean(trending),
      stock: Number(stock)
    });

    res.status(201).json({ message: "Product stored in MongoDB", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE PRODUCT IN MONGODB
app.put("/api/products/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID" });

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product updated in MongoDB", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE PRODUCT FROM MONGODB
app.delete("/api/products/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID" });

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted from MongoDB" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD PRODUCT REVIEW TO MONGODB
app.post("/api/products/:id/reviews", auth, async (req, res) => {
  try {
    const { rating = 5, comment } = req.body;
    if (!comment?.trim()) {
      return res.status(400).json({ message: "Review comment required" });
    }

    const user = await User.findById(req.userId);
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    product.reviews.unshift({
      userName: user?.name || "ShopEasy Buyer",
      rating: Number(rating),
      comment: comment.trim(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    });
    product.reviewsCount = (product.reviewsCount || 0) + 1;
    await product.save();

    res.status(201).json({ message: "Review saved to MongoDB", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PROFILE
app.get("/api/profile", auth, async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
});

app.put("/api/profile", auth, async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, address, phone },
      { new: true }
    ).select("-password");
    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET CART
app.get("/api/cart", auth, async (req, res) => {
  const cart = await Cart.find({ user: req.userId })
    .populate("product");

  res.json(cart.filter(item => item.product));
});

// ADD TO CART
app.post("/api/cart", auth, async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!mongoose.isValidObjectId(productId))
    return res.status(400).json({ message: "Invalid product" });

  const product = await Product.findById(productId);

  if (!product)
    return res.status(404).json({ message: "Product not found" });

  let item = await Cart.findOne({
    user: req.userId,
    product: productId
  });

  if (item) {
    item.quantity += Number(quantity);
    await item.save();
  } else {
    item = await Cart.create({
      user: req.userId,
      product: productId,
      quantity: Number(quantity)
    });
  }

  res.status(201).json({ message: "Added to cart", item });
});

// UPDATE CART QUANTITY
app.put("/api/cart/:id", auth, async (req, res) => {
  const quantity = Number(req.body.quantity);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10)
    return res.status(400).json({ message: "Invalid quantity" });

  const item = await Cart.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { quantity },
    { new: true }
  );

  if (!item)
    return res.status(404).json({ message: "Cart item not found" });

  res.json(item);
});

// DELETE CART ITEM
app.delete("/api/cart/:id", auth, async (req, res) => {
  await Cart.findOneAndDelete({
    _id: req.params.id,
    user: req.userId
  });

  res.json({ message: "Cart item deleted" });
});

// GET WISHLIST
app.get("/api/wishlist", auth, async (req, res) => {
  const items = await Wishlist.find({ user: req.userId })
    .populate("product");

  res.json(items.filter(item => item.product));
});

// ADD WISHLIST
app.post("/api/wishlist", auth, async (req, res) => {
  const { productId } = req.body;

  if (!mongoose.isValidObjectId(productId))
    return res.status(400).json({ message: "Invalid product" });

  const product = await Product.findById(productId);

  if (!product)
    return res.status(404).json({ message: "Product not found" });

  const item = await Wishlist.findOneAndUpdate(
    { user: req.userId, product: productId },
    { $setOnInsert: { user: req.userId, product: productId } },
    { new: true, upsert: true }
  );

  res.json({ message: "Added to wishlist", item });
});

// DELETE WISHLIST
app.delete("/api/wishlist/:id", auth, async (req, res) => {
  await Wishlist.findOneAndDelete({
    user: req.userId,
    $or: [{ _id: req.params.id }, { product: req.params.id }]
  });

  res.json({ message: "Wishlist item deleted" });
});

// PLACE ORDER
app.post("/api/orders", auth, async (req, res) => {
  try {
    const { address, paymentMethod = "COD" } = req.body;

    if (!address?.trim())
      return res.status(400).json({ message: "Address required" });

    const cart = await Cart.find({ user: req.userId })
      .populate("product");

    const validItems = cart.filter(x => x.product);

    if (!validItems.length)
      return res.status(400).json({ message: "Cart is empty" });

    for (const row of validItems) {
      if (row.quantity > row.product.stock)
        return res.status(400).json({
          message: `Not enough stock for ${row.product.name}`
        });
    }

    const items = validItems.map(row => ({
      product: row.product._id,
      name: row.product.name,
      image: row.product.image,
      price: row.product.price,
      quantity: row.quantity
    }));

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    const orderCount = await Order.countDocuments();
    const order = await Order.create({
      orderNumber: String(1001 + orderCount),
      user: req.userId,
      items,
      address,
      phone: req.body.phone || "",
      paymentMethod,
      totalAmount
    });

    for (const row of validItems) {
      await Product.updateOne(
        { _id: row.product._id },
        { $inc: { stock: -row.quantity } }
      );
    }

    await Cart.deleteMany({ user: req.userId });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET MY ORDERS
app.get("/api/orders", auth, async (req, res) => {
  const orders = await Order.find({ user: req.userId })
    .sort({ createdAt: -1 });

  res.json(orders);
});

// CATALOG SEED / SYNC (AMAZON & FLIPKART STYLE DETAILS & PHOTOS)
const CATALOG_PRODUCTS = [
  {
    name: "Wireless Headphones",
    description:
      "Experience studio-grade wireless audio with 40mm dynamic drivers, deep bass response, active noise isolation, and ultra-soft memory protein ear cushions. Built for all-day music, gaming, and crystal-clear calls.",
    price: 1999,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80"
    ],
    category: "Electronics",
    stock: 25,
    rating: 4.5,
    reviewsCount: 1240,
    highlights: [
      "40mm HD Bass Drivers",
      "Bluetooth 5.3 + Dual Pairing",
      "40 Hours Battery Backup (USB-C Fast Charge)",
      "Soft Memory Foam Ear Cushions"
    ],
    specifications: [
      { label: "Brand", value: "ShopEasy Audio" },
      { label: "Connectivity", value: "Bluetooth 5.3 & 3.5mm AUX" },
      { label: "Battery Life", value: "Up to 40 Hours" },
      { label: "Charging Time", value: "1.5 Hours (Type-C)" },
      { label: "Warranty", value: "1 Year Manufacturer Warranty" }
    ],
    reviews: [
      { userName: "Harshini S", rating: 5, comment: "Amazing clarity and bass! Comfortable even after 4 hours of wearing.", date: "Dec 12, 2026" },
      { userName: "Karthik R", rating: 4, comment: "Battery lasts a whole week on a single charge. Worth the price.", date: "Dec 08, 2026" }
    ],
    trending: true
  },
  {
    name: "Smart Watch",
    description:
      "Track every heartbeat, workout, and notification on a bright 1.78-inch AMOLED HD touchscreen. Features 100+ sports modes, SpO2 monitoring, Bluetooth calling, and a sleek water-resistant chassis.",
    price: 3499,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80"
    ],
    category: "Electronics",
    stock: 18,
    rating: 4.5,
    reviewsCount: 980,
    highlights: [
      "1.78\" Always-On AMOLED Display",
      "24/7 Heart Rate, Sleep & SpO2 Tracking",
      "Bluetooth Calling with Built-in Mic",
      "IP68 Water & Dust Resistant"
    ],
    specifications: [
      { label: "Display", value: "1.78-inch AMOLED (368x448)" },
      { label: "Battery Life", value: "Up to 7 Days" },
      { label: "Compatibility", value: "Android & iOS" },
      { label: "Water Resistance", value: "IP68" }
    ],
    reviews: [
      { userName: "Divya M", rating: 5, comment: "Super crisp screen even under direct sunlight and accurate step count.", date: "Dec 10, 2026" }
    ],
    trending: true
  },
  {
    name: "Sports Shoes",
    description:
      "Engineered for daily runs, gym sessions, and casual street style. Features a breathable knitted mesh upper, responsive shock-absorbing EVA midsole, and high-grip non-slip rubber outsole.",
    price: 2499,
    originalPrice: 4499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
    ],
    category: "Fashion",
    stock: 30,
    rating: 4.4,
    reviewsCount: 720,
    highlights: [
      "Breathable 3D Knit Mesh Upper",
      "High-Rebound EVA Cushion Sole",
      "Anti-Skid High Traction Outsole",
      "Featherlight 240g Design"
    ],
    specifications: [
      { label: "Outer Material", value: "Breathable Knit Mesh" },
      { label: "Sole Material", value: "Phylon + Rubber" },
      { label: "Closure", value: "Lace-Up" },
      { label: "Ideal For", value: "Running, Gym & Daily Wear" }
    ],
    reviews: [
      { userName: "Arjun V", rating: 5, comment: "Very comfortable cushioning and looks premium like flagship brands.", date: "Dec 14, 2026" }
    ],
    trending: true
  },
  {
    name: "Travel Backpack",
    description:
      "Built for college, office, and weekend trips with 35L smart storage, padded 15.6-inch laptop sleeve, water-repellent Oxford fabric, and breathable ergonomic shoulder straps.",
    price: 1499,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80"
    ],
    category: "Fashion",
    stock: 22,
    rating: 4.4,
    reviewsCount: 660,
    highlights: [
      "Water-Resistant Oxford Fabric",
      "Padded 15.6\" Laptop Compartment",
      "35L Spacious 3-Compartment Build",
      "Anti-Theft Hidden Back Pocket"
    ],
    specifications: [
      { label: "Capacity", value: "35 Liters" },
      { label: "Material", value: "Water-Resistant Polyester" },
      { label: "Laptop Sleeve", value: "Up to 15.6 inches" },
      { label: "Warranty", value: "1 Year" }
    ],
    reviews: [
      { userName: "Sneha P", rating: 5, comment: "Easily holds my laptop, charger, books, and bottle without feeling heavy.", date: "Dec 11, 2026" }
    ],
    trending: true
  },
  {
    name: "True Wireless Earbuds",
    description:
      "Compact Active Noise Cancelling TWS earbuds featuring 13mm bass drivers, quad-mic ENC for clear calls, ultra-low 45ms gaming latency, and 36 hours total playback.",
    price: 1799,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80"
    ],
    category: "Electronics",
    stock: 32,
    rating: 4.6,
    reviewsCount: 840,
    highlights: [
      "32dB Active Noise Cancellation",
      "36 Hrs Total Playback with Case",
      "10 Min Charge = 120 Min Playback",
      "IPX5 Sweat & Splash Resistant"
    ],
    specifications: [
      { label: "Bluetooth", value: "v5.3" },
      { label: "Driver Size", value: "13mm Titanium Drivers" },
      { label: "Playtime", value: "36 Hours Total" }
    ],
    reviews: [
      { userName: "Praveen K", rating: 5, comment: "Fast pairing and great call quality even in traffic.", date: "Dec 13, 2026" }
    ],
    trending: true
  },
  {
    name: "Mechanical Gaming Keyboard",
    description:
      "Compact 75% tactile mechanical keyboard equipped with hot-swappable blue switches, 18 customizable RGB backlight effects, N-key rollover, and detachable USB-C cable.",
    price: 2799,
    originalPrice: 4499,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
      "https://images.unsplash.com/photo-1518655048521-f130df041f66?w=600&q=80"
    ],
    category: "Electronics",
    stock: 16,
    rating: 4.7,
    reviewsCount: 530,
    highlights: [
      "Tactile Mechanical Switches",
      "18 RGB Backlight Modes",
      "Full Anti-Ghosting N-Key Rollover",
      "Detachable Braided USB-C Cable"
    ],
    specifications: [
      { label: "Switch Type", value: "Blue Tactile Mechanical" },
      { label: "Layout", value: "Compact 75% (84 Keys)" },
      { label: "Compatibility", value: "Windows, macOS & Linux" }
    ],
    reviews: [
      { userName: "Surya N", rating: 5, comment: "Typing feel is phenomenal and RGB brightness looks awesome.", date: "Dec 09, 2026" }
    ],
    trending: false
  },
  {
    name: "Wireless Ergonomic Mouse",
    description:
      "Silent-click dual-mode wireless mouse with 2.4GHz USB receiver and Bluetooth connectivity, adjustable 800-2400 DPI optical sensor, and long-lasting rechargeable battery.",
    price: 799,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80"
    ],
    category: "Electronics",
    stock: 45,
    rating: 4.4,
    reviewsCount: 390,
    highlights: [
      "Whisper-Quiet Click Switches",
      "2.4GHz Wireless + Bluetooth 5.1",
      "3-Stage Adjustable DPI (800-2400)",
      "USB-C Rechargeable Battery"
    ],
    specifications: [
      { label: "DPI Levels", value: "800 / 1600 / 2400" },
      { label: "Battery Life", value: "Up to 45 Days per Charge" }
    ],
    reviews: [
      { userName: "Meena L", rating: 4, comment: "Glides smoothly and zero click noise during late night work.", date: "Dec 06, 2026" }
    ],
    trending: false
  },
  {
    name: "Classic Cotton Hoodie",
    description:
      "Premium 320 GSM combed cotton fleece pullover hoodie designed for warmth and breathability. Features a spacious kangaroo pocket, ribbed cuffs, and double-layered hood.",
    price: 1199,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80"
    ],
    category: "Fashion",
    stock: 28,
    rating: 4.5,
    reviewsCount: 460,
    highlights: [
      "100% Super-Combed Cotton Fleece",
      "Heavyweight 320 GSM Warm Fabric",
      "Pre-Shrunk & Colorfast",
      "Reinforced Ribbed Hem & Cuffs"
    ],
    specifications: [
      { label: "Material", value: "100% Cotton Fleece" },
      { label: "Fit", value: "Regular Relaxed Fit" },
      { label: "Care", value: "Machine Wash Cold" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Polarized UV Sunglasses",
    description:
      "Classic wayfarer-inspired UV400 polarized sunglasses that cut harsh glare while driving or outdoors. Lightweight polycarbonate frame with scratch-resistant lenses.",
    price: 699,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80"
    ],
    category: "Fashion",
    stock: 38,
    rating: 4.3,
    reviewsCount: 295,
    highlights: [
      "100% UV400 Sun Protection",
      "Anti-Glare Polarized TAC Lens",
      "Ultra-Light Stress-Resistant Frame",
      "Includes Hard Case & Microfiber Cloth"
    ],
    specifications: [
      { label: "Lens Protection", value: "UV400 Polarized" },
      { label: "Frame Material", value: "Polycarbonate" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Minimalist Desk Lamp",
    description:
      "Modern articulated LED study and work desk lamp with 3 color temperature modes, touch stepless dimming, and eye-friendly flicker-free lighting.",
    price: 899,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80"
    ],
    category: "Home & Living",
    stock: 35,
    rating: 4.6,
    reviewsCount: 410,
    highlights: [
      "3 Color Temperatures (Warm / Neutral / Cool)",
      "Touch Dimmer Brightness Control",
      "Eye-Care Flicker-Free LED Array",
      "180° Adjustable Foldable Arm"
    ],
    specifications: [
      { label: "Power", value: "8W Eye-Care LED" },
      { label: "Material", value: "Anodized Aluminum & ABS" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Ceramic Coffee Mug Set",
    description:
      "Artisan matte-glazed stoneware ceramic coffee mug crafted for daily coffee, tea, or hot chocolate. Microwave safe, dishwasher safe, and chip-resistant.",
    price: 599,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80"
    ],
    category: "Home & Living",
    stock: 40,
    rating: 4.7,
    reviewsCount: 315,
    highlights: [
      "Lead-Free Food-Grade Ceramic",
      "Microwave & Dishwasher Safe",
      "Generous 350 ml Capacity",
      "Heat-Insulated Ergonomic Handle"
    ],
    specifications: [
      { label: "Capacity", value: "350 ml" },
      { label: "Material", value: "High-Fired Stoneware" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Insulated Steel Bottle",
    description:
      "Double-wall vacuum insulated 304 stainless steel water bottle that keeps drinks ice-cold for 24 hours or piping hot for 12 hours with zero exterior condensation.",
    price: 649,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80"
    ],
    category: "Home & Living",
    stock: 55,
    rating: 4.6,
    reviewsCount: 610,
    highlights: [
      "24 Hrs Cold / 12 Hrs Hot Retention",
      "Rust-Free 304 Food-Grade Steel",
      "100% Leakproof Silicone-Seal Cap",
      "BPA-Free Powder Coated Grip"
    ],
    specifications: [
      { label: "Capacity", value: "1000 ml (1 Liter)" },
      { label: "Material", value: "304 Stainless Steel" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Memory Foam Neck Pillow",
    description:
      "Contoured high-density memory foam travel neck pillow with breathable washable cover and snap closure, providing 360-degree cervical support on long journeys.",
    price: 749,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80"
    ],
    category: "Home & Living",
    stock: 24,
    rating: 4.4,
    reviewsCount: 215,
    highlights: [
      "Slow-Rebound Memory Foam Core",
      "Removable Machine-Washable Cover",
      "360° Ergonomic Chin & Neck Support",
      "Includes Compact Drawstring Bag"
    ],
    specifications: [
      { label: "Core", value: "100% Viscoelastic Memory Foam" },
      { label: "Cover", value: "Soft Breathable Micro-Velvet" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Full-Stack React Guide",
    description:
      "Comprehensive hands-on paperback guide covering modern React hooks, routing, Express REST APIs, JWT authentication, and MongoDB database design.",
    price: 499,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80"
    ],
    category: "Books",
    stock: 50,
    rating: 4.8,
    reviewsCount: 540,
    highlights: [
      "Updated for React 19 & Node.js",
      "Complete MERN E-Commerce Walkthroughs",
      "Clear Architecture Diagrams",
      "Includes 120+ Coding Exercises"
    ],
    specifications: [
      { label: "Pages", value: "420 Pages" },
      { label: "Binding", value: "Paperback" },
      { label: "Language", value: "English" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Hardcover Leather Journal",
    description:
      "Executive A5 ruled notebook with 240 thick 100 GSM ivory pages that prevent ink bleed-through, finished with vegan leather hardcover, ribbon bookmark, and elastic band.",
    price: 399,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80"
    ],
    category: "Books",
    stock: 60,
    rating: 4.7,
    reviewsCount: 480,
    highlights: [
      "240 Ruled Cream Ivory Pages",
      "100 GSM Fountain-Pen Friendly Paper",
      "Water-Resistant Vegan Leather Cover",
      "180° Lay-Flat Thread Binding"
    ],
    specifications: [
      { label: "Size", value: "A5 (14.8 x 21 cm)" },
      { label: "Paper GSM", value: "100 GSM Acid-Free" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Bluetooth Mini Speaker",
    description:
      "Pocket-sized wireless Bluetooth speaker delivering punchy 10W 360-degree stereo sound, built-in hands-free mic, TF card slot, and 12-hour rechargeable battery.",
    price: 1299,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"
    ],
    category: "More",
    stock: 20,
    rating: 4.4,
    reviewsCount: 280,
    highlights: [
      "10W Dynamic Rich Bass Output",
      "12 Hours Continuous Playtime",
      "IPX5 Splashproof Design",
      "Bluetooth 5.3 + AUX + TF Card"
    ],
    specifications: [
      { label: "Output Power", value: "10W RMS" },
      { label: "Bluetooth", value: "v5.3" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Kids Toy Bike",
    description:
      "Sturdy die-cast miniature kids toy motorcycle with pull-back action, realistic headlight details, and smooth-rolling rubber tires for safe indoor play.",
    price: 799,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&q=80"
    ],
    category: "More",
    stock: 11,
    rating: 4.3,
    reviewsCount: 185,
    highlights: [
      "Durable Die-Cast Alloy Body",
      "Pull-Back Friction Motor",
      "Non-Toxic Child-Safe Paint",
      "Smooth Rubber Grip Tires"
    ],
    specifications: [
      { label: "Recommended Age", value: "3+ Years" },
      { label: "Material", value: "Die-Cast Metal & ABS" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Adventure Bike",
    description:
      "Detailed scale-model adventure cruiser bike collectible crafted with realistic suspension springs, metallic finish, and rotating handlebars.",
    price: 900,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80"
    ],
    category: "More",
    stock: 11,
    rating: 4.5,
    reviewsCount: 210,
    highlights: [
      "1:12 Precision Scale Model",
      "Working Rear Suspension Spring",
      "Steerable Front Wheel",
      "Ideal Desk & Shelf Collectible"
    ],
    specifications: [
      { label: "Scale", value: "1:12" },
      { label: "Material", value: "Alloy + ABS" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Turbo Sports Car",
    description:
      "High-speed remote-ready collectible turbo sports car model featuring sleek aerodynamic body, openable gull-wing doors, and glossy metallic finish.",
    price: 1599,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80"
    ],
    category: "More",
    stock: 12,
    rating: 4.6,
    reviewsCount: 340,
    highlights: [
      "Openable Doors & Hood",
      "Glossy Metallic Paint Finish",
      "Detailed Racing Interior",
      "Rubber Tires with Alloy Rims"
    ],
    specifications: [
      { label: "Scale", value: "1:18 Die-Cast" },
      { label: "Material", value: "Zinc Alloy + Rubber" }
    ],
    reviews: [],
    trending: false
  },
  {
    name: "Toy Car",
    description:
      "Classic racing toy car designed with rounded kid-safe edges, vibrant gloss finish, and fast free-wheel rolling axles for endless fun.",
    price: 899,
    originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&q=80"
    ],
    category: "More",
    stock: 12,
    rating: 4.4,
    reviewsCount: 195,
    highlights: [
      "Smooth Free-Wheel Action",
      "Child-Safe Rounded Edges",
      "Vibrant Fade-Resistant Finish",
      "Gift-Ready Packaging"
    ],
    specifications: [
      { label: "Recommended Age", value: "3+ Years" },
      { label: "Material", value: "ABS + Die-Cast" }
    ],
    reviews: [],
    trending: false
  }
];

async function syncCatalogProducts() {
  try {
    for (const item of CATALOG_PRODUCTS) {
      await Product.findOneAndUpdate(
        { name: item.name },
        { $setOnInsert: item },
        { upsert: true, returnDocument: "after" }
      );
    }
    const count = await Product.countDocuments();
    console.log(`MongoDB catalog ready (${count} products stored).`);
  } catch (err) {
    console.error("Catalog sync error:", err.message);
  }
}

// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});