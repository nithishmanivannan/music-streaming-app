import React, { useState, useContext } from "react";
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword } from "firebase/auth";
import { AuthContextAPI } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Spinner from "../../helpers/Spinner";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const UpdatePassword = () => {
  let { authUser } = useContext(AuthContextAPI)
  let  navigate = useNavigate()
  
  let [currentPassword, setCurrentPassword] = useState("")
  let [newPassword, setNewPassword] = useState("")
  let [isLoading, setIsLoading] = useState(false)

  let [togglePassword,setTogglePassword]=useState(false)
  let [toggleNewPassword,setToggleNewPassword]=useState(false)
  

  let handleChange=(e)=>{
    let password=e.target.value
    setCurrentPassword(password)

  }
  let handleChange1=(e)=>{
    let password=e.target.value
    setNewPassword(password)

  }



  let handleSubmit = async (e) => {
    e.preventDefault()
                                                
    setIsLoading(true)
    try {
      const credential = EmailAuthProvider.credential(authUser.email, currentPassword);
      await reauthenticateWithCredential(authUser, credential);

      await updatePassword(authUser, newPassword);
      toast.success("Password updated successfully!");
      navigate("/user-profile"); 
    } catch (error) {

      toast.error(error.message);

    } finally {
      setIsLoading(false)

    }
  };
  
  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center">
      <article className="min-h-[300px] w-[40%] bg-slate-950 rounded-xl p-4">
        <h2 className="text-center text-2xl font-semibold">Update Password</h2>
        <form className="flex flex-col mt-5 gap-3" onSubmit={handleSubmit}>
          <div className='relative'>
          <label htmlFor="currentpassword" className='block text-l'>Current Password</label>
          <input
          id="currentpassword"
          type={togglePassword ? "text": "password"}
            placeholder="Enter current password"
            className="outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
            value={currentPassword}
            onChange={handleChange}
          />
          {togglePassword ? (
                   <FaEye className='absolute top-9 right-3' onClick={()=>setTogglePassword(!togglePassword)} />) :
                    (<FaEyeSlash  className='absolute top-9 right-3' onClick={()=>setTogglePassword(!togglePassword)}/>)}
          </div>
          <div className='relative'> 
          <label htmlFor="newpassword" className='block text-l'>New Password</label>
          <input
          id="newpassword"
          type={toggleNewPassword ? "text": "password"} 
            placeholder="Enter new password"
            className=" outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
            value={newPassword}
            onChange={handleChange1}
            
          />
          {toggleNewPassword ? (
                   <FaEye className='absolute top-9 right-3' onClick={()=>setToggleNewPassword(!toggleNewPassword)} />) :
                    (<FaEyeSlash  className='absolute top-9 right-3' onClick={()=>setToggleNewPassword(!toggleNewPassword)}/>
                  )}
          </div>
          <button className="bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-800 py-2 w-[100%] font-semibold">
          Update Password
          </button>
        </form>
      </article>
      {isLoading && <Spinner/> }

    </section>
  );
};

export default UpdatePassword;
