import { useState,useEffect} from "react"
import React from 'react'
import axios from 'axios'

function Practice() {
  const [user,setUser]=useState("");

  function inc(){
    setUser(user + 1);
  }
  console.log(user);

  useEffect(()=>{
          axios.get("")
  })
  return (
    <div>
       <h1>Practice</h1>
       <button onClick={inc}>Increment 
       </button>
    </div>

  )
}

export default Practice