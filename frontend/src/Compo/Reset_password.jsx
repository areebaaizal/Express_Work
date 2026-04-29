import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'

export default function Reset_password() {
    let [password ,setPassword] =useState("")
    let [cpassword ,setCpassword] =useState("")
    async function reset(){
        try {
            if(!password || !cpassword ){
                toast.error("All Fields Are Required")
                return
              } 
              if(password !== cpassword ){
                toast.error("Password must match")
                return
              } 
        } catch (error) {
            
        }
    }


  return (
    <div>
        <div className='container'>
        <ToastContainer/>
       <h1>Reset PASSWWORD</h1>
       <p>Enter Your New Password</p>
        <input type="password" className="form-control my-3" onChange={(e)=>setPassword(e.target.value)} value={password}/>

        <p>Enter Your Confirm Password</p>
        <input type="password" className="form-control my-3" onChange={(e)=>setCpassword(e.target.value)} value={cpassword}/>
    
        <button className="btn btn-primary my-3"onClick={reset}>Change password</button>
    
        


    </div>
    </div>
  )
}
