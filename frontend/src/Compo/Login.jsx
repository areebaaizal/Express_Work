import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'

export default function Login() {
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let chalo = useNavigate()
    async function login_func(){
        try {
           if(!email ||!password){
            toast.error("All fields are required")
            return
           } 
           let res = await axios.post("http://localhost:5003/log",{
            email:email,
            password:password
           })
           localStorage.setItem("user_data",JSON.stringify({"token":res.data.token, "user_info": res.data.user}))
           toast.success(res.data.msg)
           chalo("/ge")
        } catch (error) {
            toast.error(error.response?.data.msg)
        }
    }
  return (
    <div className='container'>
        <ToastContainer/>

       <p>Enter Your Email</p>
        <input type="email" className="form-control my-3" onChange={(e)=>setEmail(e.target.value)} value={email}/>

        <p>Enter Your password</p>
        <input type="password" className="form-control my-3" onChange={(e)=>setPassword(e.target.value)} value={password}/>
    
        <button className="btn btn-primary my-3"onClick={login_func} >Login</button>
        <br/>
        <Link to="/cr">Create your account</Link>
        <br/>
        <Link to="/fp" className='btn btn-danger'>Forget Password</Link>


    </div>
  )
}
