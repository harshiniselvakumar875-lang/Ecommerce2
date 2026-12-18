// // 
// const express=require('express');
// const cors=require('cors');
// const mongoose=require('mongoose');
// require('dotenv').config();
// console.log(process.env.NAME);

// const PORT=process.env.PORT;
// const app=express();//innnoru varilableaa expressaa store panirukkanga
// app.listen(PORT);
// app.use(cors())

// app.get('/',(req,res)=>{
// res.send("This is response from user")
// })

// mongoose.connect(process.env.MONGO_URI)
// .then((res)=>console.log("MONGODB is connected"))
//     .catch((err)=>(console.log(err)))

// // app.get('/user',(req,res)=>{
// // res.send("This is response from user")
// // })

// // app.get('/weather',(req,res)=>{
// //     res.json([{
// //         city:"hyderabad",
// //         temp:"25",
// //         description:"sunny"
// //     },{
// //         city:"mumbai",
// //         temp:"32",
// //         description:"cloudy"
// //     }
// // ])
// // })





// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');

// require('dotenv').config();

// console.log(process.env.NAME);

// const PORT = 5000;
// const app = express();
// app.use(express.json())
// app.use(cors());
// app.listen(PORT, (req, res) => {
//   console.log(`Server is running ${PORT}`)
// })

// app.post('/less',(req,res)=>{
//     console.log(req.body)
//     res.send(req.body);
//  })

// const value=mongoose.model("values",{name:String})
// app.post('/name',(req,res)=>{
//     const newItems=value.create(req.body)
//     res.json(newItems)
//     console.log(req.body);
// })

// app.post('/email',(req,res)=>{
//     const newEmail=mail.create(req.body)
//     res.json(newEmail)
//     console.log(req.body);
// })

// app.post('/password',(req,res)=>{
//     const newPassword=password.create(req.body)
//     res.json(newPassword)
//     console.log(req.body);
// })

// const userSchema={
//     name:String,
//     email:String,
//     pass:Number
// }
// const All=mongoose.model("All",userSchema)
// app.use(express.json())
// app.post('/add',(req,res)=>{
//     const newItem=All.create(req.body)
//     res.json(newItem);
//     console.log(req.body)
// })

// app.get('/json', (req, res) => {
//     res.json([ 
//     {
//     "orderId":"1234",
//     "orderLoc":"salem",
//     "orderStatus":"confirmed",
//     "orderPay":"online",
//     "orderPrice":"100 ",
//     "orderName":"kishore ",
//    "orderContact":"+914455667332"
// },{
//      "orderId":"2345",
//     "orderLoc":"Chennai",
//     "orderStatus":"in-transist",
//     "orderPay":"online",
//     "orderPrice":"1500 ",
//     "orderName":"balu",
//    "orderContact":"+914455667782 "
// },{
//      "orderId":"3456",
//     "orderLoc":"mumbai",
//     "orderStatus":"out of delievery",
//     "orderPay":"online",
//     "orderPrice":" 1300",
//     "orderName":"ravi ",
//    "orderContact":" +91234562781"
// },{ "orderId":"4567",
//     "orderLoc":"banglore",
//     "orderStatus":"delievered",
//     "orderPay":"COD",
//     "orderPrice":"3500 ",
//     "orderName":"Arun",
//    "orderContact":" +91220759456"
// }
// ]);
// });
// app.use(express.json());
// app.post('/user',(req,res)=>{
//     console.log(req.body)
// })
// app.get('/star',(req,res)=>{
//     res.json([{
//         "name":"harshu",
//         "age":10,
//         "city":"namakkal"
//     },{
//         "name":"selva",
//         "age":8,
//         "city":"salem"
//     },{
//         "name":"mouni",
//         "age":17,
//         "city":"namakkal"
//     },{
//         "name":"nesi",
//         "age":6,
//         "city":"kerala"
//     }
// ])
// })
// app.use=(express.json());
// app.post('/moon',(req,res)=>{
//  console.log(req.body);
// })





// mongoose.connect(process.env.MONGO_URI)
//     .then(() => {
//         console.log("MONGODB is connected");
//          })
//     .catch((err) => {
//         console.log("MongoDB Error:", err);
//     });

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });




// const express=require('express')
// const cors=require('cors')

// require('dotenv').config()
// const PORT=process.env.PORT
// const app=express();















// const express=require('express')
// const cors=require('cors')
// const path=require('path')

// require('dotenv').config();

// const PORT=process.env.PORT;

// const app=express();
// app.use(cors());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



// // app.get("/",(req,res)=>{
// //     res.send("app is working");
// // })

// // app.get('/status',(req,res)=>{
// //     res.send("App is runing in the status");
// // })
// // app.get('/json',(req,res)=>{
// //     res.json([{
// //         "name":"selva",
// //         "job":"developer"
// //     },{
// //         "name":"mouni",
// //         "job":"tester"
// //     },{
// //         "name":"nesi",
// //         "job":"engineer"
// //     }
// // ])
// // })
// const Database=
// [{"orderId":"1",
//         "orderLoc":"Namakkal",
//         "orderStatus":"shipped",
//         "orderPay":"COD",
//         "orderPrice":"5000",
//         "orderName":"selva",
//         "orderContact":"+91223345678",
//         "productDetails":"Groceries",
//         "product-image":"http://localhost:5000/uploads/fruits_combo.jpg",
//         "orderDate":"20/12/2025",
//         "orderTime":"05:15 pm",
//         "shippedDate":"12/10/2025",
//         "shippedTime":"3:30 pm",
//         "delieveredTime":"08:15",
//         "delieveredDate":"12/11/2025",
//         "shippedLoaction":"Chennai",
//         "TransitLocation":"cannada",
//         "TransitTime":"07-45pm",
//         "TransitDate":"20/10/2025"
//     },{
//         "orderId":"2",
//         "orderLoc":"Chennai",
//         "orderStatus":"out of delievery",
//         "orderPay":"Delievered",
//         "orderPrice":"50000",
//         "orderName":"selva",
//         "orderContact":"+91822534675",
//         "productDetails":"Berries",
//         "product-image":"http://localhost:5000/uploads/berries.jpg",
//         "orderDate":"20/8/2025",
//         "orderTime":"05:15 pm",
//         "shippedDate":"12/9/2025",
//         "shippedTime":"3:30 pm",
//         "delieveredTime":"08:15",
//         "delieveredDate":"12/10/2025",
//         "shippedLoaction":"Covai",
//         "TransitLocation":"cannada",
//         "TransitTime":"07-30am",
//         "TransitDate":"19/10/2025"
//     },{
//         "orderId":"3",
//         "orderLoc":"Kannada",
//         "orderStatus":"confirmed",
//         "orderPay":"COD",
//         "orderPrice":"5000",
//         "orderName":"selva",
//         "orderContact":"+91223345678",
//         "productDetails":"Groceries",
//         "product-image":"http://localhost:5000/uploads/fruits_combo.jpg",
//         "orderDate":"20/12/2025",
//         "orderTime":"05:15 pm",
//         "shippedDate":"12/10/2025",
//         "shippedTime":"3:30 pm",
//         "delieveredTime":"08:15",
//         "delieveredDate":"12/11/2025",
//         "shippedLoaction":"Chennai",
//         "TransitLocation":"cannada",
//         "TransitTime":"07-45pm",
//         "TransitDate":"20/10/2025"
//     }]

//      app.get('/order',(req,res)=>{
//     res.json(Database);
// })


// //     app.use(express.json())
// // app.post('/contact',(req,res)=>{
// //    console.log(req.body);
// // })



// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // 1. Connect to MongoDB
// mongoose.connect('mongodb://127.0.0.1:27017/auth_demo')
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((err) => console.error('MongoDB connection error:', err));

// // 2. Define Mongoose Schema & Model
// const userSchema = new mongoose.Schema({
//   fullName: { type: String, required: true, trim: true },
//   email: { type: String, required: true, unique: true, lowercase: true },
//   password: { type: String, required: true, minlength: 8 },
//   createdAt: { type: Date, default: Date.now }
// });

// const User = mongoose.model('User', userSchema);

// // 3. Registration POST Route (Without bcrypt)
// app.post('/api/register', async (req, res) => {
//   try {
//     const { fullName, email, password } = req.body;

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: 'Email is already registered.' });
//     }

//     // Save new user directly to MongoDB
//     const newUser = new User({
//       fullName,
//       email,
//       password
//     });
//     await newUser.save();

//     res.status(201).json({ message: 'Account created successfully!' });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// });

// app.listen(5000, () => console.log('Server running on http://localhost:5000'));


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config()
const PORT=process.env.PORT

const app = express();
app.use(cors());
app.use(express.json());

app.listen(PORT,(req,res)=>{
    console.log(`Server is running http://localhost:${PORT}`)
})

mongoose.connect(process.env.Mongo_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err)=> console.error("MongoDB is not connected:",err));

// const userSchema = new mongoose.Schema({
//   stud_id: {
//     type: Number,
//     required: false,
//     unique: true
//   },
//   name: { type: String, default: 'name' },
//   email: { type: String, lowercase: false },
//   password: Number,
//   status: Boolean
// });
// const Item = mongoose.model("items", userSchema)
// app.post('/add', async (req, res) => {
//   console.log(req.body);
//   const user = await Item.create(req.body);
// })
// app.get('/add/:id',async(req,res)=>{
// const users=await Item.findOne({stud_id:req.params.id})
// res.send(users);
// });

// app.get('/add',async(req,res)=>{
//   const users=await Item.find();
//   res.send(users);
// })
const ProductSchema=new mongoose.Schema({
  id:Number,
  name:String,
  price:Number,
  desc:String
})
const Product=mongoose.model("Product",ProductSchema)
app.post('/addproducts',(req,res)=>{
  const post=Product.create(req.body);
})

app.get('/addproducts',(req,res)=>{
  const prod=Product.find(req.body);
})
// app.get('/addProduct/:id',async(req,res)=>{
//   const prod=await Product.findOne({id:req.params.id})
//   res.send(prod)
// })
// app.put('addproduct/:id',async(req,res)=>{
//   const prod=await Product.findOneAndUpdate
// })

// const register=mongoose.model("register",userSchema)
// app.post('/name',async(req,res)=>{
//   const user=await register.create(req.body);
// })
// app.get('/name',async(req,res)=>{
//   const users=await register.find();
//   res.send(users);
// })






// app.get('/products',(req,res)=>{
// res.json([
//     {
//      "id": 1,
//       "name": "Wireless Headphones",
//       "category": "Electronics",
//      " price": 1499,
//       "oldPrice": 2499,
//      " rating": 4.5,
//      " image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
//     },
//     {
//       "id": 2,
//       "name": "Smart Watch",
//       "category": "Electronics",
//       "price": 2499,
//      "oldPrice": 3999,
//       "rating": 4.6,
//       "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//     },
//     {
//       "id": 3,
//       "name": "Running Shoes",
//      "category": "Fashion",
//       "price": 1999,
//       "oldPrice": 2999,
//      "rating": 4.7,
//       "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
//     },
//     {
//       id: 4,
//      "name": "Backpack",
//       "category": "Accessories",
//       "price": 999,
//       "oldPrice": 1499,
//       "rating": 4.5,
//       "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
//     }
//   ])
// })

// const User = mongoose.model("User", {
//   email: String,
//   password: String
// })


// app.post("/register", async (req, res) => {
//   const user = new User(req.body);
//   await user.save();
//   res.json({ message: "Registered Successfully" });
// });


// app.post("/login", async (req, res) => {
//   const user = await User.findOne(req.body);

//   if (!user)
//     return res.status(401).json({ message: "Invalid Login" });

//   res.json({ message: "Login Successful" });
// });

// app.listen(5000, () => console.log("Server Running"));
