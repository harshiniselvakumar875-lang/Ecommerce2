

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import {
//   Box,
//   Card,
//   Typography,
//   Stack,
//   Chip,
//   Divider,
//   Stepper,
//   Step,
//   FormControl,
//   StepLabel,
//   InputLabel,
//   Select,
//   MenuItem
// } from "@mui/material";

// import {
//   ShoppingBag,
//   Person,
//   Phone,
//   LocationOn,
//   CalendarMonth,
//   LocalShipping,
//   Inventory,
//   Payments
// } from "@mui/icons-material";

// function App() {

//   const [orders, setOrders] = useState([]);
//   const [selectedId, setSelectedId] = useState("1");

//   useEffect(() => {

//     axios.get("http://localhost:5000/order")
//       .then((res) => {
//         setOrders(res.data);
//       })
//   }, []);


//   const order = orders.find(
//     (item) => item.orderId === selectedId
//   );

//   // CURRENT STATUS

//   const status = order?.orderStatus?.toLowerCase() || "";

//   let activeStep = 0;

//   if (status.includes("shipped")) {
//     activeStep = 1;
//   }

//   if (status.includes("transit")) {
//     activeStep = 2;
//   }

//   if (status.includes("out of delivery")) {
//     activeStep = 3;
//   }

//   if (status.includes("delivered")) {
//     activeStep = 4;
//   }

//   const steps = [
//     {
//       title: "Order Confirmed",
//       date: order?.orderDate,
//       time: order?.orderTime,
//       description: "Your order has been confirmed"
//     },
//     {
//       title: "Shipped from " + (order?.shippedLoaction || ""),
//       date: order?.shippedDate,
//       time: order?.shippedTime,
//       description: "Your order has been shipped"
//     },
//     {
//       title: "In Transit via " + (order?.TransitLocation || ""),
//       date: order?.TransitDate,
//       time: order?.TransitTime,
//       description: "Your order is in transit"
//     },
//     {
//       title: "Delivered",
//       date: order?.delieveredDate,
//       time: order?.delieveredTime,
//       description: "Your order has been delivered"
//     }
//   ];

//   // LOADING

//   // if (loading) {
//   //   return (
//   //     <Box sx={{ textAlign: "center", mt: 10 }}>
//   //       <CircularProgress />
//   //       <Typography mt={2}>Loading Orders...</Typography>
//   //     </Box>
//   //   );
//   // }

//   // ERROR

//   // if (orders.length === 0) {
//   //   return (
//   //     <Typography color="error" textAlign="center" mt={5}>
//   //       No orders found. Check your backend connection.
//   //     </Typography>
//   //   );
//   // }

//   return (

//     <Box sx={{
//       minHeight: "10%",
//       bgcolor: "#137bf1ab",
//       p: { xs: 3, md: 4 }
//     }}>


//       <Card sx={{
//         p: 2,
//         mb: 4,
//         borderRadius: 5,
//         boxShadow: 2
//       }}>

//         <Typography color="text.secondary">
//           Dashboard / Order History / #{selectedId}
//         </Typography>

//         <Stack
//           direction={{ xs: "column", md: "row" }}
//           justifyContent="space-between"
//           alignItems={{ xs: "flex-start", md: "center" }}
//           spacing={2}
//           mt={1}
//         >

//           <Box>
//             <Typography variant="h5" fontWeight="bold">
//               Order Details — #{selectedId}
//             </Typography>
// {/* 
//             <Typography color="text.secondary" mt={1}>
//               Placed on {order?.orderDate} at {order?.orderTime}
//             </Typography> */}
//           </Box>

//           <Stack direction="row" spacing={2} alignItems="center">

//             <Chip
//               label={order?.orderStatus}
//               color="success"
//               sx={{ fontWeight: "bold" }}
//             />
//           </Stack>

//         </Stack>
//         <Divider sx={{ my: 2 }} />

//         {/* ORDER SELECTION */}

//         <FormControl sx={{ minWidth: 180 }}>
//           <InputLabel>Select Order</InputLabel>

//           <Select
//             value={selectedId}
//             label="Select Order"
//             onChange={(e) => setSelectedId(e.target.value)}
//           >

//             {orders.map((item) => (
//               <MenuItem
//                 key={item.orderId}
//                 value={item.orderId}
//               >
//                 Order #{item.orderId}
//               </MenuItem>
//             ))}

//           </Select>
//         </FormControl>

//       </Card>


//       {/* MAIN CONTENT */}

//       <Box sx={{
//         display: "grid",
//         gridTemplateColumns: {
//           xs: "0fr",
//           md: "1.5fr 3fr"
//         },
//         gap: 1
//       }}>

//         {/* SHIPMENT TRACKING */}

//         <Card sx={{
//           p: 3,
//           borderRadius: 4,
//           boxShadow: 2,
//           bgcolor:"white"
//         }}>

//           {/* <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={3}
//           > */}

//             <Typography variant="h5" fontWeight="bold">
//               Shipment Tracking
//             </Typography><br/>

//             {/* <Chip
//               label="Live Updates"
//               color="success"
//               variant="outlined"
//             /> */}

//           {/* </Stack> */}

//           <Stepper
//             orientation="vertical"
//             activeStep={activeStep}
//           >

//             {steps.map((item, index) => (

//               <Step key={index}>

//                 <StepLabel
//                   StepIconComponent={
//                     index === 3 ? LocalShipping : undefined
//                   }
//                 >

//                   <Typography fontWeight="bold">
//                     {item.title}
//                   </Typography>

//                   <Typography
//                     variant="body2"
//                     color="text.secondary"
//                     mt={0.5}
//                   >
//                     {item.date} {item.time}
//                   </Typography>

//                   <Typography
//                     variant="body2"
//                     color="text.secondary"
//                   >
//                     {item.description}
//                   </Typography>

//                 </StepLabel>

//               </Step>

//             ))}

//           </Stepper>

//         </Card>


//         {/* RIGHT SIDE */}

//         <Box sx={{
//           display: "flex",
//           flexDirection: "column",
//           gap: 3
//         }}>

//           {/* PRODUCT DETAILS */}

//           <Card sx={{
//             p: 3,
//             borderRadius: 3,
//             boxShadow: 2
//           }}>

//             <Typography variant="h5" fontWeight="bold" mb={3}>
//               Product Details
//             </Typography><br/>

//             <Stack direction="row" spacing={2} alignItems="center">

//               <Box sx={{
//                 p: 2,
//                 borderRadius: 2
//               }}>

//                 <ShoppingBag
//                   sx={{ fontSize: 50, color: "#4c66f8ff" }}
//                 />

//               </Box>

//               <Box>
//                 <Typography variant="h6" fontWeight="bold">
//                   {order?.productDetails}
//                 </Typography>

//                 <Typography variant="h5" color="primary" fontWeight="bold">
//                   ₹{Number(order?.orderPrice)}
//                 </Typography>

//                 <Typography color="text.secondary">
//                   Order ID: #{order?.orderId}
//                 </Typography>
//               </Box>

//             </Stack>

//             <Divider sx={{ my:2}} />

//             <Stack direction="row" spacing={2}>
//               <Payments color="primary" />
//               <Typography>
//                 Payment Mode: {order?.orderPay}
//               </Typography>
//             </Stack>

//             <Stack direction="row" spacing={2} mt={2}>
//               <Inventory color="primary" />
//               <Typography>
//                 Product: {order?.productDetails}
//               </Typography>
//             </Stack>

//           </Card>


//           {/* DELIVERY INFORMATION */}

//           <Card sx={{
//             p: 2,
//             borderRadius: 3,
//             boxShadow: 2
//           }}>

//             <Typography variant="h5" fontWeight="bold" mb={3}>
//               Delivery Information
//             </Typography><br/>

//             <Stack spacing={3}>

//               <Stack direction="row" spacing={2}>
//                 <Person color="primary" />

//                 <Box>
//                   <Typography color="text.secondary">
//                     Customer Name
//                   </Typography>

//                   <Typography fontWeight="bold">
//                     {order?.orderName}
//                   </Typography>
//                 </Box>
//               </Stack>

//               <Stack direction="row" spacing={2}>
//                 <Phone color="primary" />

//                 <Box>
//                   <Typography color="text.secondary">
//                     Contact
//                   </Typography>

//                   <Typography fontWeight="bold">
//                     {order?.orderContact}
//                   </Typography>
//                 </Box>
//               </Stack>

//               <Stack direction="row" spacing={2}>
//                 <LocationOn color="primary" />

//                 <Box>
//                   <Typography color="text.secondary">
//                     Destination
//                   </Typography>

//                   <Typography fontWeight="bold">
//                     {order?.orderLoc}
//                   </Typography>
//                 </Box>
//               </Stack>

//               <Stack direction="row" spacing={2}>
//                 <CalendarMonth color="primary" />

//                 <Box>
//                   <Typography color="text.secondary">
//                     Order Date
//                   </Typography>

//                   <Typography fontWeight="bold">
//                     {order?.orderDate} - {order?.orderTime}
//                   </Typography>
//                 </Box>
//               </Stack>

//             </Stack>

//           </Card>

//         </Box>

//       </Box>

//     </Box>

//   );

// }

// export default App;





// // import React from "react";
// // import EWchip from "./EWchip.js";
// // import OrderTracking from "./OrderTracking.js";

// // function App(){
// //   return(
// //   <div >
// //     {/* <EWchip/> */}
// //     <OrderTracking/>
// //   </div>
// //   )
// // }
// // export default App



// // import {useEffect,React,useState} from 'react'
// // import axios from 'axios'
// // import StudentList from './StudentList'
// // import Paper from '@mui/material/Paper'
// // import Button from '@mui/material/Button'

// // function App() {
// //   const[name,setName]=useState('')
// //   //     {
// //   //     id: 101,
// //   //     name: "Alex Smith",
// //   //     age: 21,
// //   //     skills: ["React", "JavaScript", "CSS"],
// //   //     address: { street: "123 Main St", city: "Tech City" }
// //   //   }
// //   // ])
// //   const[data,setdata]=useState('')
// //   const[userName,setuserName]=useState('')
// //   const[email,setEmail]=useState('')
// //   const[address,setAddress]=useState('')
// //      useEffect(()=>{
// //       axios.get('https://jsonplaceholder.typicode.com/users')
// //       .then((res)=>{
// //         console.log(res.data);
// //       }) .catch((err)=>{
// //         console.log('error',err)
// //       })
// //      },[])
// //      const handleSubmit=(e)=>{
// //       e.preventDefault();
// //       const body={
// //         Name:name,
// //         UserName:userName,
// //         Email:email,
// //         Address:address
// //       }
// //       console.log(body);
// //      }
    
// //   return (
// //     <div style={{backgroundColor:'lavender',width:'100%',height:'1000%'}}>
      
// //       <center>
// //       <h1>StudentTask Form </h1>
// //        <StudentList />
// //        <Paper style={{border:'5px solid black', height:'250px',width:'400px',boxShadow:'10px 10px 10px 10px grey',margin:'20px',padding:'10px',borderRadius:'20px', justifyContent:'center',
// //           backgroundColor:'lightblue'
// //        }}>
// //       <form>
// //         <label>Name: </label>
// //         <input required type='text' value={name} onChange={(e)=>setName(e.target.value)}/><br/><br/>
// //         <label>UserName: </label>
// //         <input required type='text' value={userName} onChange={(e)=>setuserName(e.target.value)}/><br/><br/>
// //         <label>Email: </label>
// //         <input required type='text' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
// //         <label>Address: </label>
// //         <input  required type='text' value={address} onChange={(e)=>setAddress(e.target.value)}/><br/><br/>
// //         <Button variant='contained' type='submit' onClick={handleSubmit}>Submit</Button>
// //         </form>
// //         </Paper>
// //         </center>
// //     </div>
// //   )
// // }

// // export default App

// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import Dashboard from "./Dashboard";
// // import Paper from "@mui/material/Paper";
// // import Rating from '@mui/material/Rating';
// // import Stack from '@mui/material/Stack';
// // import Box from '@mui/material/Box';
// // import StarIcon from '@mui/icons-material/Star';

// // function App() {
// //   const [products, setProducts] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     axios
// //       .get("https://fakestoreapi.com/products")
// //       .then((response) => {
// //         setProducts(response.data);
// //       })
// //       .catch((error) => {
// //         console.log(error);
// //       })
// //       .finally(() => {
// //         setLoading(false);
// //       });
// //   }, []);
// //   console.log(products);


// //   return (
// //     <>
   
// //     <Paper style={{border:'2px solid black',flexDdirection:'column',width:'100%' ,backgroundColor:'lavender',borderRadius:'20px'}}>
// //     <center>
// //     <Dashboard products={products} />
// //     </center>
// //     </Paper>
// //     </>
// //   );
// // }

// // export default App;






// // import UserList from "./UserList";
// // import axios from "axios";

// // const API_URL = "https://jsonplaceholder.typicode.com/users";

// // export async function getUsers() {
// //   const response = await axios.get(API_URL);
// //   return response.data;
// // }

// // function App() {
// //   return (
// //     <center>
// //     <div >
// //       <h1>User Directory</h1>
// //       <UserList />
// //     </div>
// //     </center>
// //   );
// // }

// // export default App;

// // import EmployeePage from "./EmployeePage";
// // import Paper from '@mui/material/Paper';
// // import IconButton from '@mui/material/IconButton';
// // import Badge from '@mui/material/Badge';
// // import MailIcon from '@mui/icons-material/Mail';

// // function App() {
// //   const employee = {
// //     name: "Priya",
// //     role: "Frontend Developer",
// //     salary: 30000,
// //     skills: ["React", "JavaScript", "CSS"]
// //   }

// //   return (
// //     <center><br/>
// //    <IconButton aria-label="show 4 unread messages">
// //   <Badge badgeContent={4} color="primary">
// //     <MailIcon />
// //   </Badge>
// // </IconButton>
// // <br/> <br/>
// //   <div style={{marginLeft:'10px'}}>
   
// //     <Paper style={{border:'2px solid black',width:'400px',height:'360px' ,backgroundColor:'lightblue',borderRadius:'20px', display:'flex',justifyContent:'center',boxShadow:"10px 10px 10px 10px grey"}}>
// //   <EmployeePage employee={employee} />
// //   </Paper>
 
// //   </div>
// //   </center>
// //   );
// // }

// // export default App;


// // import Parent from "./Parent";
// // import Paper from '@mui/material/Paper';

// // function App() {
// //   const student = {
// //     name: "Arun",
// //     department: "MERN Stack"
// //   };

// //   return (
// //   <div style={{marginLeft:'500px'}}>
// //     <Paper style={{height:150,width:400,border:"2px solid black"}}>
// //   <Parent student={student} />
// //   </Paper>
// //   </div>
// //   );
// // }

// // export default App;

// // import React, { useEffect } from 'react'
// // import Counter from './Counter.js'
// // import GetData from './GetData.js'
// // import axios from 'axios'
// // import Assessment from './Assessment.js'
// // import Form from './Form.js'
// // import Button from '@mui/material/Button';
// // import Switch from '@mui/material/Switch';
// // import TextField from '@mui/material/TextField';
// // import Paper from '@mui/material/Paper';
// // import LockIcon from '@mui/icons-material/Lock';
// // import Typography from '@mui/material/Typography'


// // function App() {
// //   return (
// //     <div style={{marginLeft:'500px'}}>
// //       <Paper style={{border:'2px solid black', width:'200px',height:'350px',padding:'20px'}}>
// //       <h1>Login Page</h1>
// //       <LockIcon sx={{color:'black',fontSize:40}}></LockIcon>
// //       <Typography>Welcome Back !!!</Typography>
// //       <TextField required  variant="outlined"  label="UserName"  type="Name" onChange={(e)=>console.log(e.target.value)}/><br/><br />
// //       <TextField required variant="outlined" label ="Password" type="Password" onChange={(e)=>console.log(e)}/><br/><br/>
// //       <Button variant={'contained'}>Sign Up</Button>
// // </Paper>
// //     </div>
// //   )
// // }

// // export default App

// // const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };
// // function App(){
// //   return(
// // <>
// //        <h1>Material UI</h1>
// //       <TextField id="outlined-basic" label="Outlined" variant="outlined" /><br/>
// //       <TextField id="filled-basic" label="Filled" variant="filled" /><br/>
// //       <TextField id="standard-basic" label="Standard" variant="standard" /><br/>
// //        <Switch {...label} defaultChecked /><br/>
// // <Button variant="contained">Hello world</Button><br/>
// // <div style={{ border:'2px solid black',borderRadius:'12px',gap:'30%'}}>
// //   <h1>Login Page</h1>
// //    <TextField
// //           required
// //           id="standard-required"
// //           label="Name"
// //           variant="standard"
// //           helperText="Name is required"
// //         />
// //         <br/>
// //   <TextField
// //   required
// //           id="standard-password-input"
// //           label="Password"
// //           type="password"
// //           autoComplete="current-password"
// //           variant="standard"
// //           helperText="Password is required"
// //         />

// // </div>
// // </>
// //   )
// // }
// // export default App


// // function App() {
// //   // useEffect(()=>{
// //   //   axios.get("http://localhost:4000/weather")
// //   //   .then((res)=>console.log(res.data))
// //   // },[])
// //   return (
// //     <div>
// //         {/* <Counter/> */}
// // {/* <GetData/> */}
// // {/* <Form/> */}
// // {/* <Assessment/> */}
// //     </div>
// //   )
// // }

// // export default App
// // import React from "react";
// // import {Routes,Route,Navigate,Link } from "react-router";
// // import Login from "./Login.js";
// // import Product from './Product.js';
// // import Home from './Home.js';
// // import Contact from './Contact.js';


// // function App() {
// //   return (
// //     <div>
// //       <Link to='/home'>Home</Link><br/>
// //       <Link to='/contact'>Contact</Link><br/>
// //       <Link to='/accordian'>Accordian</Link><br/>
    
// //       <Routes>
// //         <Route path='/home' element={<Home/>}/>
// //         <Route path="/admission" element={<Login />} />
// //         <Route path="/product" element={<Product/>}/>
// //        </Routes>
      
// //     </div>
// //   )
// // }

// // export default App








// // // // import logo from './logo.svg';
// // // // // import './App.css';
// // // // import axios from 'axios';
// // // // import { useState } from "react";
// // // // import images from './asset/pres.webp'

// // // // import Header from './Header'
// // // // import ArrowFunction from './ArrowFunction';
// // // // import ObjectExample from './ObjectExample'
// // // // import Project from './Project'
// // // // import Accordion from './Accordion';
// // // // import ModalBox from './ModalBox';
// // // // import ObjectDemo from './ObjectDemo';
// // // // import ErrorHandling from './ErrorHandling';
// // // import { Routes,Route,Link } from 'react-router';
// // // import Home from './Home';
// // // import Product from './Product';
// // // function App() {
// // //   const productObj = [{
// // //     name: "Adidas",
// // //     price: "3000",
// // //     strikePrice: "5000",

// // //   },
// // //   {
// // //     name: "Puma",
// // //     price: "2500",
// // //     strikePrice: "3500",

// // //   },
// // //   {
// // //     name: "Nike",
// // //     price: "4000",
// // //     strikePrice: "6000",

// // //   }]
// // //   const productSOCK = [{
// // //     name: "Cotton SOCKS",
// // //     price: "3000",
// // //     strikePrice: "5000",

// // //   },
// // //   {
// // //     name: "LINEN",
// // //     price: "2500",
// // //     strikePrice: "3500",

// // //   },
// // //   {
// // //     name: "VELVET",
// // //     price: "4000",
// // //     strikePrice: "6000",

// // //   }]
// // //   return (
// // //     <div className="App">

// // //       {/* <Header />x */}
// // //       {/* <ArrowFunction /> */}
// // //       {/* <ObjectExample /> */}
// // //       {/* <Project />  */}
// // //       {/* <Accordion /> */}
// // //       {/* <ModalBox/> */}
// // //       {/* <ObjectDemo /> */}
// // //       {/* <ErrorHandling data={obj} /> */}
// // //       {/* <Product productObj={productObj} />
// // //       <Product productObj={productSOCK} /> */}

// // // <Routes>
// // //   <Route path='/' element={<Home/>}/>
// // //        <Route path='/product' element={<Product productObj={productObj}/>}/>
// // //        <Route path='/productsock' element={<Product productObj={productSOCK}/>}/>
       

// // // </Routes>
// // // <Link to='/'>Home</Link>
// // // <Link to='/product'>productObj</Link>
// // // <Link to='/product'>productSOCK</Link>
// // // <Home/>



// // //     </div>
// // //   );
// // // }

// // // export default App;





// // // // //import logo from './logo.svg';
// // // // import './App.css';
// // // // import Header from'./Header'
// // // // import ObjectExample from './ObjectExample';
// // // // // import Project from './Project'
// // // // import Taskmanager from './Taskmanager'
// // // // import Task from'./Task';
// // // // import Accordion from'./Accordion';
// // // // import ModalBox from './ModalBox';
// // // // import Object from './Object'
// // // // import Student from './Student';
// // // // import Product from './Product';


// // // // function App() {
  
// // // //   return (
// // // //     <div className="App">
// // // //      <Product/>
      
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;





// // //       {/* <header className="App-header">
// // //         <img src={logo} className="App-logo" alt="logo" />
// // //         <p>
// // //           Edit <code>src/App.js</code> and save to reload.
// // //         </p>
// // //         <a
// // //           className="App-link"
// // //           href="https://reactjs.org"
// // //           target="_blank"
// // //           rel="noopener noreferrer"
// // //         >
// // //           Learn React
// // //         </a>
// // //       </header> */}
      


import React from 'react'
import OrderTracking from './OrderTracking';
import MongoData from './MongoData.js';
import RegisterPage from './RegisterPage.js';
import DataSharing from './DataSharing.js'
import LoginPage from './LoginPage.js'
import Ecommerce from './Ecommerce.js'
function App() {
  return (
    <div>
      {/* <OrderTracking/>  */}
      {/* <MongoData/>
      {/* <RegisterPage/> */}
      <DataSharing/>
      {/* <Ecommerce/> */}
    </div>
  )
}

export default App


// import {useState,useEffect} from 'react'

// function App(){
//   const[name,setName]=useState('')
  
// return(
//   <div>
//     <h1>Just for an practice</h1>
//   </div>
// )
// }
// export default App