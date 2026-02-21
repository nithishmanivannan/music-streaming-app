import React, { useState } from 'react'
import Spinner from '../helpers/Spinner'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { sendPasswordResetEmail } from 'firebase/auth'
import { __AUTH } from '../backend/FirebaseConfig'

const ForgetPassword = () => {
    let [isLoading,setIsLoading]=useState(false)
let navigate=useNavigate()
    let [email,setEmail]=useState("")

const handleChange=(e)=>{
    setEmail(e.target.value)
}

const handleSubmit= async (e)=>{
    e.preventDefault()
    try{
        setIsLoading(true)


     await   sendPasswordResetEmail(__AUTH,email)
     toast.success("Reset link sent to mail")
     navigate("/auth/login")
    }catch (error){
        toast.success(error.message)
    } finally{
        setIsLoading(false)
    
      }
}   

  return (
<section className=' flex justify-center items-center h-[calc(100vh-70px)] w-[100%] bg-slate-900 '>
    <div className=' w-[25%] rounded-xl bg-slate-800 p-4 '>
<header>
    <h1 className='text-center text-2xl'>Reset Password</h1>
</header>
<main className='p-2'>
    <form className='flex flex-col gap-3 ' onSubmit={handleSubmit}>
      
        <div>
        <label htmlFor='email' className='block text-l'>Email</label>
        <input id='email' placeholder='Enter email' type="email" className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2 ' onChange={handleChange} name='email' value={email}/>
        </div>

       
        <div>
            <button className=' rounded-lg w-[100%] py-2 font-semibold mt-2  bg-blue-600 cursor-pointer  hover:bg-blue-800'>Reset Password</button>
            
        </div>
        <div className='mt-2 text-center'>
            <NavLink to="/auth/login"  className='w-[100%] bg-red-600 block py-2 rounded-lg font-semibold hover:bg-red-700'>Cancel</NavLink>

        </div>
        
    </form> 
</main>
    </div>
    {isLoading && <Spinner/> }
 </section>  )

}

export default ForgetPassword