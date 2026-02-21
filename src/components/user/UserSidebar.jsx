import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { AiOutlinePicture } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { RiLockPasswordLine } from "react-icons/ri";
const UserSidebar = () => {

  return (
    <div className='h-[100%] w-[20%]  bg-slate-700 px-4 py-8 shrink-0 '>

                                   
        <ul className='flex flex-col gap-4'>
            <li>
                <NavLink to="/user-profile" 
                end
                className={(obj) => {
            let { isActive } = obj;
            return `w-[100%] flex items-center gap-2 py-2  hover:bg-blue-800 px-4 rounded-lg font-semibold  ${
              isActive && "bg-blue-600"
            }`; 
          }}  >
                <span><MdAccountBox /></span>
                <span>My Account</span>
                
                </NavLink>
            </li>
            <li><NavLink to="/user-profile/update-picture"    className={(obj) => {
            let { isActive } = obj;
            return `w-[100%] flex items-center gap-2 py-2  hover:bg-blue-800 px-4 rounded-lg font-semibold  ${
              isActive && "bg-blue-600"
            }`;
          }} >
            <span><AiOutlinePicture /></span>
                <span> Update Picture</span>
           </NavLink>
            </li>
            <li>
                <NavLink to="/user-profile/update-profile"    className={(obj) => {
            let { isActive } = obj;
            return `w-[100%] flex items-center gap-2 py-2  hover:bg-blue-800 px-4 rounded-lg font-semibold  ${
              isActive && "bg-blue-600"
            }`;
          }} >
                <span><CgProfile /></span>
                <span>Update Profile</span>
                </NavLink>
            </li>
            <li> 
                <NavLink to="/user-profile/update-password"   className={(obj) => {
            let { isActive } = obj;
            return `w-[100%] flex items-center gap-2 py-2  hover:bg-blue-800 px-4 rounded-lg font-semibold  ${
              isActive && "bg-blue-600"
            }`;
          }}  >
                <span><RiLockPasswordLine />
                </span>
                <span>Update Password</span>
                </NavLink>
            </li>
            <li> 
                <NavLink to="/user-profile/delete-user"   className={(obj) => {
            let { isActive } = obj;
            return `w-[100%] flex items-center gap-2 py-2  hover:bg-red-800 px-4 rounded-lg font-semibold  ${
              isActive && "bg-red-500"
            }`;
          }}  >
                
                <span>Delete User</span>
                </NavLink>
            </li>
        </ul>
    </div>
  )
}
export default UserSidebar