import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { __AUTH } from '../backend/FirebaseConfig';
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helpers/Spinner';


const Register = () => {
    let [data,setData]=useState({
        username:"",
        email:"",
        password:"",
        confirmpassword:""
    })
let {username,email,password,confirmpassword}=data;

    let [togglePassword,setTogglePassword]=useState(false)
    let [toggleConfirmPassword,setToggleConfirmPassword]=useState(false)

    let navigate=useNavigate()

    let [isLoading,setIsLoading]=useState(false)

    let handleChange=(e)=>{
        let value=e.target.value
        let key=e.target.name
        setData({...data,[key]:value})
    }

    let handleSubmit=async (e)=>{
        e.preventDefault()

        try{
            setIsLoading(true)
            if(password !== confirmpassword ){
                toast.error("Confirm password does not match")
                setData({...data,confirmpassword:""})
                
            }else{
             let obj=await createUserWithEmailAndPassword(__AUTH,email,password)
            let {user}=obj
           
            updateProfile(user,{
                displayName:username,
                photoURL:"https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg"
            })
            sendEmailVerification(user)
            toast("Verification Link Sent")     
            toast.success("User Registered")
            navigate("/auth/login")
            }
            


        }
        catch (error){
            toast.error(error.message)
            // toast.error(error.message.slice(22,error.message.length-2))
            

        }
        finally{
            setIsLoading(false)
        }
    }
    
  return (
 <section className=' flex justify-center items-center h-[calc(100vh-70px)] w-[100%] bg-slate-900 '>
    <div className=' w-[25%] rounded-xl bg-slate-800 p-4 '>
<header>
    <h1 className='text-center text-2xl'>Register</h1>
</header>
<main className='p-2'>
    <form className='flex flex-col gap-3 ' onSubmit={handleSubmit}>
        <div>
        <label htmlFor='username' className='block text-l'>Username</label>
        <input id='username' placeholder='Enter username' type="text" className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2 '  onChange={handleChange} name='username' value={username} />
        </div>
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


        <div className='relative' >
        <label htmlFor='confirmpassword' className='block text-l'>Confirm Password</label>
        <input id='confirmpassword' placeholder='Confirm password' type={toggleConfirmPassword ? "text": "password"} className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2 ' onChange={handleChange} name='confirmpassword' value={confirmpassword} />
        {toggleConfirmPassword ? (
         <FaEye className='absolute top-9 right-3' onClick={()=>setToggleConfirmPassword(!toggleConfirmPassword)} />) :
          (<FaEyeSlash  className='absolute top-9 right-3' onClick={()=>setToggleConfirmPassword(!toggleConfirmPassword)}/>
        )}
        </div>

        
        <div>
            <button className=' rounded-lg w-[100%] py-2 font-semibold mt-2  bg-blue-600 cursor-pointer'>Register</button>
            
        </div>
        <div className='mt-2 text-center'>
            <span>Already have an account ?</span>
            <NavLink to="/auth/login"  className='text-red-600'>Login</NavLink>
        </div>
    </form> 
</main>
    </div>
    {isLoading && <Spinner/> }
 </section>
)
}

export default Register