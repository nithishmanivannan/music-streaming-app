import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { NavLink } from 'react-router-dom'
import { UserContextAPI } from '../../context/UserContext'
import Spinner from '../../helpers/Spinner'

const UserAccount = () => {

  let {authUser}=useContext(AuthContextAPI)
  let {userProfile,isLoading}=useContext(UserContextAPI)
  return (
    <section className='h-[100%] w-[100%]   flex items-center justify-center'>
      <article className='min-h-[300px] w-[40%] bg-slate-950 rounded-xl p-4'  >
<header className='h-[100px] w-[100%] bg-slate-600 rounded-t-xl flex flex-col items-center '>
<img src={authUser?.photoURL} alt="im"  className='h-25 w-25 rounded-full -mt-18'/>
<h2>{authUser?.displayName}</h2>
<p>{authUser?.email}</p>
</header>
{userProfile ? <div className='mt-2'>
  <h2 className='text-xl text-purple-600'>Personal Info </h2>
  <article className='flex flex-wrap gap-4 mt-2'>
    <div className='w-[48%] bg-slate-700 py-2 px-4 rounded-lg'> 
      <h3 className='text-purple-500 font-semibold'>Phone Number</h3>
      <p>{userProfile?.phoneNumber}</p>
    </div>
    <div className='w-[48%] bg-slate-700 py-2 px-4 rounded-lg'>
      <h3 className='text-purple-500 font-semibold'>Date of Birth</h3>
      <p>{userProfile?.dateOfBirth}</p>
    </div>
    <div className='w-[48%] bg-slate-700 py-2 px-4 rounded-lg'>
      <h3 className='text-purple-500 font-semibold'>Languages</h3>
      <p>{userProfile?.languages}</p>
    </div>
    <div className='w-[48%] bg-slate-700 py-2 px-4 rounded-lg'>
      <h3 className='text-purple-500 font-semibold'>Gender</h3>
      <p>{userProfile?.gender}</p>
    </div>
    <div className='w-[100%] bg-slate-700 py-2 px-4 rounded-lg'>
      <h3 className='text-purple-500 font-semibold'>Address</h3>
      <p>{userProfile?.address}</p>
    </div>
  </article>
</div> : <>
<div className='h-[150px] w-[100%] flex items-center justify-center flex-col gap-4 '>
<h2 className='text-xl'>  User data not present</h2>
<NavLink to="" className='py-1 px-4 bg-blue-600 rounded-lg' >Add User data</NavLink>
</div> 
</>}
      </article>
      {isLoading && <Spinner/>}

    </section>
  )
}

export default UserAccount
