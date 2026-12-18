import React,{useState} from 'react'
import axios from 'axios'
function AdminPage() {
    const[state,setState]=useState('')
  return (
    <div>
        <h1>This is my Admin Page</h1>
<input type="text" onChange={(e)=>setState(e.target.value)}/>
<button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default AdminPage