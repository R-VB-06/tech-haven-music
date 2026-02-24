import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Login from '../Auth/Login'
import { AuthContextAPI } from '../../Context/AuthContext'
import { signOut } from 'firebase/auth'
import { __AUTH } from '../../Backend/firebase'
import toast from 'react-hot-toast'

let Menu = () => {

  let {authUser,setAuthUser}=useContext(AuthContextAPI);
  // console.log(authUser.photoURL);

  let navigate=useNavigate()

  let handleLogout=async ()=>{
    console.log("Logout function")
    try {
      await signOut(__AUTH);
      setAuthUser(null)
      window.localStorage.clear();
      toast.success("Logout Successfully")
      navigate("/")
    } catch (error) {
      toast.error(error.message) 
    }
  }
  

  return <aside>

    <ul className='flex gap-3'>
        <li><NavLink to={"/"} className={({isActive})=>`${isActive && "bg-blue-600"} py-2 px-4 rounded-md`}>Home</NavLink></li>
        {authUser==null ? <>
      <li><NavLink to={"register"} className={({isActive})=>`${isActive && "bg-blue-600"} py-2 px-4 rounded-md`}>Register</NavLink></li>
      <li ><NavLink to={"login"} className={({isActive})=>`${isActive && "bg-blue-600"} py-2 px-4 rounded-md`}>Login</NavLink></li>
    
    </> :
    <>
      <li><NavLink onClick={handleLogout} className={({isActive})=>`${isActive && "bg-blue-600"} py-2 px-4 rounded-md`}>Logout</NavLink></li>
      <li><NavLink to={"/user-profile"}>
        <picture>
          <img src={authUser.photoURL} alt="" className="h-[35px] w-[35px] rounded-full" />
        </picture>
        </NavLink></li>
    
    </>
    }
        </ul>
   
  </aside>
}

export default Menu