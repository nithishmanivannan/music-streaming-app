import { deleteUser } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { AuthContextAPI } from '../../context/AuthContext'
import { deleteDoc, doc } from 'firebase/firestore'
import { __DB } from '../../backend/FirebaseConfig'
import { useNavigate } from 'react-router-dom'


const DeleteUser = () => {
    let [text,setText]=useState("")
    let {authUser}=useContext(AuthContextAPI)

    let navigate=useNavigate()
    let handleChange=(e)=>{
    setText(e.target.value)
    }
    
let handleSubmit= async (e)=>{
    e.preventDefault()
    try{
        if(text.toLowerCase().trim()==="delete account"){
            let user_collection=doc(__DB,"user_profile",authUser?.uid)

           await deleteUser(authUser)
      await deleteDoc(user_collection)
            toast.success("Account Deleted")
            navigate("/auth/register")
        }
        else{
            toast.error("Invalid input ")
        }

    }catch(error){
        toast.error(error.message)
    }
}
  return (

<section className="h-[100%] w-[100%] flex items-center justify-center">
    <article className="min-h-[300px] w-[40%] bg-slate-950 rounded-xl p-4">
        <h2 className='text-center text-2xl'>Delete Account</h2>
        <form  className='mt-6 flex flex-col' onSubmit={handleSubmit}>
            <div>
                <h3>Are you sure you want to delete your account ?</h3>
                <h3>If yes, Enter delete account!</h3>
            </div>
            <input type="text" placeholder='Delete Account' className='outline-none w-full bg-white py-2 px-4 rounded-lg text-black mt-4' onChange={handleChange}/>
            <button className='rounded-lg w-[100%] bg-red-600  mt-3 py-2 ' >Delete Account</button>
        </form>
    </article>
</section>
)
}

export default DeleteUser