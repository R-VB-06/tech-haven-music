import React, { useContext } from 'react'
import { AuthContextAPI } from '../Context/AuthContext'
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PrivateRoutes = ({children}) => {
    let { authUser }=useContext(AuthContextAPI);

    if(authUser == null){
        toast.error("Please Login First")
       return <><Navigate to={"/login"}/></> 
    }
    else{
        return<>{children}</>
    }
}

export default PrivateRoutes