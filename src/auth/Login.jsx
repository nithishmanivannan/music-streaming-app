import React, { useContext, useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helpers/Spinner';
import toast from 'react-hot-toast';
import { sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import { __AUTH } from '../backend/FirebaseConfig';
import { AuthContextAPI } from '../context/AuthContext';



const Login = () => {
let [data,setData]=useState({                                                                                                                                                             
  email:"",
  password:""
})


    let [isLoading,setIsLoading]=useState(false)

let {email,password}=data;
    let [togglePassword,setTogglePassword]=useState(false)

    let navigate=useNavigate()
let {setAuthUser}=useContext(AuthContextAPI)


  let handleChange=(e)=>{
    let value=e.target.value
    let key=e.target.name
    setData({...data,[key]:value})
}

let handleSubmit=async (e)=>{
  e.preventDefault()

  try{
    setIsLoading(true)

 let obj=await signInWithEmailAndPassword(__AUTH,email,password)
  //  console.log(obj);
  let { user }=obj;
  console.log(user);
  if(user.emailVerified === true){
    toast.success("Login Successful")
    setAuthUser(user)
navigate("/");

  }else {
    toast.error("Verify your email")
    sendEmailVerification(user)
  }
  
  }catch (error){
    toast.error(error.message)
  }
  finally{
    setIsLoading(false)
}

}

  return (
<section className=' flex justify-center items-center h-[calc(100vh-70px)] w-[100%] bg-slate-900 '>
    <div className=' w-[25%] rounded-xl bg-slate-800 p-4 '>
<header>
    <h1 className='text-center text-2xl'>Login</h1>
</header>
<main className='p-2'>
    <form className='flex flex-col gap-3 ' onSubmit={handleSubmit}>
      
        <div>
        <label htmlFor='email' className='block text-l'>Email</label>
        <input id='email' placeholder='Enter email' type="email" className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2 ' onChange={handleChange} name='email' value={email}/>
        </div>

        <div className='relative'>
        <label htmlFor='password' className='block text-l'>Password</label>
        <input id='password' placeholder='Enter Password' type={togglePassword ? "text": "password"}  className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2 ' onChange={handleChange} name='password' value={password} />
       {togglePassword ? (
         <FaEye className='absolute top-9 right-3' onClick={()=>setTogglePassword(!togglePassword)} />) :
          (<FaEyeSlash  className='absolute top-9 right-3' onClick={()=>setTogglePassword(!togglePassword)}/>)}
        </div>
        
        <div>
            <button className=' rounded-lg w-[100%] py-2 font-semibold mt-2  bg-blue-600 cursor-pointer'>Login</button>
            
        </div>
        <div className='mt-2 text-center'>
            <span>Dont have an account ?</span>
            <NavLink to="/auth/register"  className='text-red-600'>Register</NavLink>
        </div>
        <div className='mt-2 text-center'>
            <NavLink to="/auth/forget-password"  className=''>Forget Password ?</NavLink>
        </div>
    </form> 
</main>
    </div>
    {isLoading && <Spinner/> }
 </section>  )
}

export default Login