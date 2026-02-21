import React, { useContext } from 'react'
import { UserContextAPI } from '../context/UserContext'
import { Navigate } from 'react-router-dom'

const AdminRoutes = (props) => {
    let {userProfile}=useContext(UserContextAPI)

    if(userProfile?.role === "admin"){
     return <Navigate to="/" />
    }else{
        return props.children 
    }
}

export default AdminRoutes