import { onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react'
import { __AUTH } from '../Backend/firebase';

export let AuthContextAPI=createContext();

let AuthContext = ({children}) => {

    let [authUser,setAuthUser]=useState(null)

    useEffect(()=>{
        onAuthStateChanged(__AUTH,(user)=>{
            // ? is used to check the operation
            console.log(user);
            if (user?.emailVerified && user) 
                {
                    setAuthUser(user)
                    window.localStorage.setItem("TOKEN",user?.accessToken)
            } 
            else {
                setAuthUser(null)
                window.localStorage.clear();
            }
            
        })
    },[])
  return <>
  <AuthContextAPI.Provider value={{authUser,setAuthUser}}>
    {children}
  </AuthContextAPI.Provider>
  </>
}

export default AuthContext