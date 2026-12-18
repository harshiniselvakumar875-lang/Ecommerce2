

import React,{useState,useEfect} from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const DataSharing=()=> {
const [storage,setStorage]=useState({
  id:sessionStorage.getItem("id")|| "",
  name:sessionStorage.getItem("name")||"",
  price:sessionStorage.getItem("price") || "",
  desc:sessionStorage.getItem("desc")|| "",
})
 const handleChange=(e)=>{
  // e.preventDefult();
 setStorage({...storage,[e.target.name]:e.target.value})
 sessionStorage.setItem(e.target.name,e.target.value)
 }

  const postData=()=>{
      axios.post('http://localhost:5000/addproducts',storage)
    }
    useEffect(()=>{
      axios.get('http://localhost:5000/addproducts')
      .then(res=>console.log(res.data))
    })
//  const putData=()=>{
//   axios.put('http://localhost:5000/addProduct',storage)
//  }
    // const[name,setName]=useState(sessionStorage.getItem("name"||""))
    //     const[age,setAge]=useState(sessionStorage.getItem("age"||""))
    //         const[mail,setMail]=useState(sessionStorage.getItem("mail"||""))
    // const handleChange=(e)=>{
    //     localStorage.setItem("name",e.target.value)
    //     console.log(localStorage.getItem("name"))
    // }
    // const handleChange=(e)=>{
    //   setName(e.target.value)
    //   sessionStorage.setItem("name",e.target.value)
    // }

    //  const handleChangeAge=(e)=>{
    //   setAge(e.target.value)
    //   sessionStorage.setItem("age",e.target.value)
    // }
    //  const handleChangeMail=(e)=>{
    //   setMail(e.target.value)
    //   sessionStorage.setItem("mail",e.target.value)
    // }
   
  return (
    <div>
      <center>
        <h1>DataSharing</h1>
        <form onSubmit={postData}>
            {/* <input name="name" onChange={handleChange} value={localStorage.getItem("name")}/> */}
            ID: <input name="id" onChange={handleChange} value={storage.id}/><br/>
          Name:    <input name="name" onChange={handleChange} value={storage.name}/><br/>
             Price:  <input name="price" onChange={handleChange} value={storage.price}/><br/>
             Description:  <input name="desc" onChange={handleChange} value={storage.desc}/><br/>
             <button type='submit' >POST</button>
        </form>
        </center>
    </div>
  )
}

export default DataSharing