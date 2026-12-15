import Chip from '@mui/material/Chip'
import React,{useEffect, useState} from 'react'
import axios from 'axios';
import { textAlign } from '@mui/system';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Box from '@mui/material/Box'

function EWchip(){
const[value,setValue]=useState([]);
const[search,setSearch]=useState("")


const handleChange=(e)=>{
  setSearch(e.target.value)
}
useEffect(()=>{
  axios.get("http://localhost:5000/json")
  .then((res)=>setValue(res.data))
},[])
console.log(value);



const steps = [
  'Confirmed',
  'In-Transist',
  'Out of Delievery',
  'Delievered'
];
const addUser=()=>{
   axios.post("http://localhost:5000/user",
{
  name:"Harshu",
  class:5
}
   )
}

useEffect(()=>{
  axios.get("http://localhost:5000/star")
  .then((res)=>setValue(res.data))
},[])

const moons=()=>{
  axios.post("http://localhost:5000/moon",{
    light:"sun",
    km:125
  })
}

  return (
    <div style={{textAlign:"center",backgroundColor:"#2b8acaab",width:400,height:525,border:"3px solid black",borderRadius:"10px",margin:"100px 50px 40px 400px"}}>
      
    <h1>Tracker</h1>
    <hr/><br/>
    <button onClick={moons}>Post Method</button><br/>
    <input 
    placeholder="Enter your OrderID" 
    onChange={handleChange} /><br/>

  {search && value
  .filter((item)=>item.orderId.toString().includes(search))
  .map((pos)=>(
    <>
    <b>orderId:-</b>{pos.orderId}<br/>
    <b>OrderLocation:-</b>{pos.orderLoc}<br/>
    <b>OrderStatus:-</b>{pos.orderStatus}<br/>
    <b>OrderPay:-</b>{pos.orderPay}<br/>
    <b>OrderPrice:-</b>{pos.orderPrice}<br/>
    <b>OrderName:-</b>{pos.orderName}<br/>
    <b>OrderContact:-</b>{pos.orderContact}<br/>

    <br/>
    <Chip label="confirmed" style={pos.orderStatus=="confirmed"||pos.orderStatus=="in-transist"||pos.orderStatus=="out of delievery"||pos.orderStatus=="delievered"?{width:"100px",backgroundColor:"green",height:"20px"}:{width:"100px",height:"20px",backgroundColor:"grey"}}/><br/>
    <Chip label="in-transist" style={pos.orderStatus=="in-transist"||pos.orderStatus=="out of delievery"||pos.orderStatus=="delievered"?{width:"100px",backgroundColor:"green",height:"20px"}:{width:"100px",height:"20px",backgroundColor:"grey"}}/><br/>
    <Chip  label="out of delievery"style={pos.orderStatus=="out of delievery"||pos.orderStatus=="delievered"?{width:"100px",backgroundColor:"green",height:"20px"}:{width:"100px",height:"20px",backgroundColor:"grey"}}/><br/>
    <Chip label="Delievered"style={pos.orderStatus=="delievered"?{width:"100px",backgroundColor:"green",height:"20px"}:{width:"100px",height:"20px",backgroundColor:"grey"}} /><br/><br/>
    
     <Box sx={{ width: '100%' ,backgroundColor:'lightblue',height:'80px'}}>
      <Stepper activeStep={4} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <button onClick={addUser}>AddUser</button>
      <br/>
      
    </Box>

    </>

  ))
}
 
    </div>
  )
}

export default EWchip