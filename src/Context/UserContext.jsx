import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthContextAPI } from './AuthContext'
import { doc, onSnapshot } from 'firebase/firestore';
import { __DB } from '../Backend/firebase'
import toast from 'react-hot-toast';


export let UserContextAPI = createContext(null);


const UserContext = ({children}) => {
  let {authUser} = useContext(AuthContextAPI)

  let [userDataFromDB,setUserDataFromDB]=useState(null)  

  let fetchDataFromDB = async()=>{

    if(authUser!=null){
        try {
            let userDataReference = doc(__DB,"user_profile",authUser?.uid)

            onSnapshot(userDataReference,(user)=>{

                if (user.exists){
                    // console.log(user?.data());
                    setUserDataFromDB(user?.data())
                    
                }
            })
        } 
        catch (error) {
          toast.error(error.message)  
            
        }
    }
  }

 useEffect(()=>{
    fetchDataFromDB()
 },[authUser])

  return <UserContextAPI.Provider value={{userDataFromDB}}>
  {children}
  </UserContextAPI.Provider>
}

export default UserContext