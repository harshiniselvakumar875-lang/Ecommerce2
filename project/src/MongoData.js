import { useState } from 'react'
import { Button } from '@mui/material'
import axios from 'axios'

const MongoData = () => {
    const [name, setName] = useState({name:'' ,email:"",pass:0,status:"",id:0})
    const handleChange=(e)=>{
        setName({...name,[e.target.name]:e.target.value})
    }
    //  const [email, setEmail] = useState('')//{name:'' ,email:"",password:0}
    // const handleChange=(m)=>{
    //     setEmail({...email,[m.target.email]:e.target.value})
    // }
    
    // const[email,setEmail]=useState('')
    // const[password,setPassword]=useState('')


    // const addItem = () => {
    //     axios.post("http://localhost:5000/name", { name })
    //      axios.post("http://localhost:5000/email", { email})
    //       axios.post("http://localhost:5000/password", { password})
    // }

    const addItem=()=>{
        axios.post("http://localhost:5000/add",name)
        //console.log(name);
    }

    // const modeItem=()=>{
    //     axios.post('http://localhost:5000/mode',name)
    // }
    return (
        <div style={{border:'2px solid black',width:600,margin:80,padding:2}}>
            <center>
            {/* Name:<input onChange={(e) => setName(e.target.value)} />
            Email:<input onChange={(e) => setEmail(e.target.value)} />
            Password:<input onChange={(e) => setPassword(e.target.value)} />
            <button onClick={addItem}>POST</button> */}

{/* Mode:<input onChange={handleChange}name='mode'/>
<button onClick={modeItem}>Item</button> */}
            Id:<input type='number' onChange={handleChange} name="stud_id"/><br/>
            Name:<input onChange={handleChange} name="name"/><br/>
            Email:<input onChange={handleChange} name="email"/><br/>
            Password:<input onChange={handleChange} name="pass" /><br/>
            Status:<input onChange={handleChange} name="status"/>
            <br/>
            <button onClick={addItem}>POST</button>
</center>
        </div>
    )
}
export default MongoData
