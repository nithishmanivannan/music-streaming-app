import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext';
import { doc, setDoc } from 'firebase/firestore';
import { __DB } from '../../backend/FirebaseConfig';
import toast from 'react-hot-toast';
import Spinner from '../../helpers/Spinner';
import { useNavigate } from 'react-router-dom';
import { UserContextAPI } from '../../context/UserContext';

const UpdateProfile = () => {
  let {authUser}=useContext(AuthContextAPI)
  let navigate=useNavigate()
  let [isLoading,setIsLoading]=useState(false)
let {userProfile}=useContext(UserContextAPI)

let [data,setData]=useState(
  
  {
    phoneNo:userProfile?.phoneNumber,
    dob:userProfile?.dateOfBirth,
    languages:userProfile?.languages,
    gender:userProfile?.gender,
    address:userProfile?.address,
    // role:userProfile?.role

  }

);

let {phoneNo,dob,languages,gender,address}=data;

let handleChange=(e)=>{
let key=e.target.name
let value=e.target.value
setData({...data,[key]:value})
}

let handleSubmit= async (e)=>{
  e.preventDefault()    
  // console.log(data);
  let {displayName,email,photoURL,uid}=authUser
  let payload={
    name:displayName,
    email:email,
    photo:photoURL,
    id:uid,
    phoneNumber:phoneNo,
    dateOfBirth:dob,
    gender:gender,
    languages:languages,
    address:address,
    role:"user"
  }
  try{
    setIsLoading(true)

    console.log(payload);
    
let user_collection=doc(__DB,"user_profile",uid)
await setDoc(user_collection,payload)
toast.success("Details Added")
navigate("/user-profile")


  }catch(error){
toast.error(error.message)
  }
  // console.log(payload);
  finally{
    setIsLoading(false)

  }
  
};


  return (
<section className="h-[100%] w-[100%]   flex items-center justify-center">
  <article className="min-h-[400px] w-[60%] bg-slate-950 rounded-xl p-4  ">
<h2 className='text-center text-2xl'>Upload Profile Data</h2>
<form  className='flex flex-col gap-4' onSubmit={handleSubmit}>
  <article className='flex gap-2 '>
  <div className='flex gap-2 flex-col w-[48%]'>
    <label htmlFor="phoneNo" className='block text-[18px]'>Phone Number</label>
    <input type="tel" id='phoneNo' placeholder='Enter phone number' className='outline-none bg-white py-2 px-4 rounded-lg text-black'  onChange={handleChange} name='phoneNo' value={phoneNo}/>
  </div>
  <div className='flex gap-2 flex-col w-[48%]'>
    <label htmlFor="dob" className='block text-[18px]'>Date Of Birth</label>
    <input type="date" id='dob' placeholder='Enter date of birth' className='outline-none bg-white py-2 px-4 rounded-lg text-black'  onChange={handleChange} name='dob' value={dob} />
  </div>
  </article>
  <article className='flex gap-2  '>
  <div className='flex gap-2 flex-col w-[48%]'>
    <label htmlFor="languages" className='block text-[18px]'>Languages</label>
    <input type="" id='languages' placeholder='Enter Languages' className='outline-none bg-white py-2 px-4 rounded-lg text-black'  onChange={handleChange} name='languages' value={languages}/>
  </div>
  <div className='flex gap-2 flex-col w-[48%]'>
    <label   className='block text-[18px]'>Gender</label>
    <div className='flex gap-2 font-semibold text-lg'>
    <input type="radio"   onChange={handleChange} name='gender' value="male"  checked={gender==="male"} /><span>Male</span>
    <input type="radio"   onChange={handleChange} name='gender' value="female" checked={gender==="female"} /><span>Female</span>
    <input type="radio"  onChange={handleChange} name='gender' value="others" checked={gender==="others"}  /><span>others</span>
    </div>
  </div>  
  </article>
  <article>
  <div className='flex gap-2 flex-col w-[100%]'>
    <label htmlFor="address" className='block text-[18px]'>Address</label>
    <textarea type='text' placeholder='Enter address' id='address' className='outline-none bg-white py-2 px-4 rounded-lg text-black'  onChange={handleChange} name='address' value={address}></textarea>
  </div>
  <div className='text-center text-lg mt-5' >
    <button className='py-2 w-[100%] bg-blue-600 rounded-lg  '>
Submit
    </button>
  </div>
  </article>
</form>
  </article>
  {isLoading && <Spinner/>}

</section>  )
}

export default UpdateProfile