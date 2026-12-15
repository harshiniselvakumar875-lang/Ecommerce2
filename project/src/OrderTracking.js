import {React,useEffect,useState} from 'react'
import axios from 'axios';

const OrderTracking=()=> {
    const[order,setOrder]=useState([]);
    const [search,setSearch]=useState("");

useEffect(()=>{
    axios.get("http://localhost:5000/order")
    .then((res)=>{ setOrder(res.data)})

},[])
console.log(order);

// const poste=()=>{
//     axios.post("http://localhost:5000/contact",{
//         "name":"harshu",
//         "message":"hello"
//     })
// }
const filtervalue= order.filter((item)=>item.orderId.toString().includes(search));
  return (
    <div style={{textAlign:"center"}}>
        <input onChange={(e)=>setSearch(e.target.value)}/><br/><br/>
        {search}
        <h1>OrderTracking</h1>
        {/* <button onClick={poste}>Click me !!</button> */}
          { filtervalue.map((x)=>{
            return(
            <>
            <h2>{x.orderId}</h2>
            <h2>{x.orderPrice}</h2>
            <h2>{x.orderPay}</h2>
            <h2>{x.orderStatus}</h2>
            </>
  )}
           
       ) }
{/*         
        {
            order.map((i)=>{
                return(
                    <>
                   <p>{i.orderId}</p> 
                   <p>{i.orderLoc}</p>
                   <p>{i.orderStatus}</p>
                   <p>{i.orderPrice}</p>
                    </>
                )
            }) */}
        {/* }, */}
      
       {/* <button onClick={}>Click Me!</button> */}

    </div>
  )
}

export default OrderTracking