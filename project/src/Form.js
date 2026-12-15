import {React,useState,useEffect} from 'react'
import axios from 'axios'
import  './Form.css'

function Form() {
    const[Name,setName]=useState("")
    const[password,setpassword]=useState("")


    const handleSubmit=(e)=>{
      e.preventDefault()
  if(Name==='gmailTest'&& password==='admin123'){
        axios.get("https://dummyjson.com/c/e2d7-5698-4370-bbf7")
          .then((res)=>{
           alert('Login successfull')
          })
        }
        else{
          alert('Login failed!!!')
        }
      }
  return (
    <div>
        <h1>Login Form</h1>  
        <form onSubmit={handleSubmit}>
            Name:<input  type="text" placeholder="Enter your name" value={Name} onChange={(e)=>setName(e.target.value)}/><br/><br/>
            Password:<input  type="password" placeholder='Enter your password' value={password}onChange={(e)=>setpassword(e.target.value)}/><br/><br/>
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Form
//  https://dummyjson.com/c/e2d7-5698-4370-bbf7