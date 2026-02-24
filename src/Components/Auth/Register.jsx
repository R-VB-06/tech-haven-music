import { createUserWithEmailAndPassword,sendEmailVerification, updateProfile } from 'firebase/auth'
import React, { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'
import { __AUTH } from '../../Backend/firebase'
import toast from 'react-hot-toast'
import Spinner from '../../Utilities/Spinner'

const Register = () => {

let [isLoading,setIsLoading]=useState(false);

let [passwordEye,setPasswordEye]=useState(false)
let [confirmpasswordEye,confirmsetPasswordEye]=useState(false)

let initialUserData = 
{
  username:"",
  email:"",
  password:"",
  confirmPassword:"",
}

let [userData,setUserData]=useState(initialUserData)

let{username,email,password,confirmPassword}=userData;

let handleInputChange=(e)=>{
  let {name,value}=e.target;
  // console.log(name,value);
  setUserData({
    ...userData,[name]:value
  })  
}

let handleSubmit = async(e)=>{
  e.preventDefault();
  console.log(userData);


   
  if (password==confirmPassword) {
    setIsLoading(true)
    try {
      let registerData = await createUserWithEmailAndPassword(__AUTH,email,password)
      setUserData(initialUserData)
      await sendEmailVerification(registerData.user)
    toast.success(`Email verification link has been send to ${email}`)
    updateProfile(registerData.user,{
      displayName:username,
      photoURL:"https://i.ibb.co/fdjdkDLz/user-White.png"
    })

       console.log(registerData);
       toast.success("login success");
     } 
    catch (error) {
       toast.error(error.message)
        }
    finally{
          setIsLoading(false)
        }
  } else {
    toast.error("Password mismatch")
  }
}

  return <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
    <article className='w-[27%] bg-slate-700 py-4 px-6'>
      <header><h1 className='text-center text-[24px] font-semibold'>Register</h1></header>
      <main>
        <form onSubmit={handleSubmit} action="" className='flex flex-col gap-2' >
          <div>
            <label htmlFor='username' className="block py-1">Name :</label>
            <input onChange={handleInputChange} type='text' placeholder='Enter Your Name' name='username' value={username} required className='outline-none border-1 w-[100%] rounded-md pl-2 py-1'></input>
          </div>
          <div>
            <label htmlFor='email' className="block py-1">Email :</label>
            <input  onChange={handleInputChange} type='email' placeholder='Enter Your Email' name='email' value={email} required className='outline-none border-1 w-[100%] rounded-md pl-2 py-1'></input>
          </div>
          <div className='relative'>
            <label htmlFor='password' className="block py-1">Password :</label>
            <input onChange={handleInputChange} type={passwordEye?"text":"password"}  value={password} placeholder='Enter Your Password' name='password' required className='outline-none border-1 w-[100%] rounded-md pl-2 py-1'></input>
            <span onClick={()=>setPasswordEye(!passwordEye)} className='absolute right-[15px] top-[39px] text-[20px]'>{!passwordEye ? <FaEye /> : <FaEyeSlash/>}</span>          
          </div>
          <div className='relative'>
            <label htmlFor='confirmPasswors' className="block py-1">Confirm Password :</label>
            <input onChange={handleInputChange} type={confirmpasswordEye?"text":"password"} value={confirmPassword} placeholder='Confirm Your Password' name='confirmPassword' required className='outline-none border-1 w-[100%] rounded-md pl-2 py-1'></input>
            <span onClick={()=>confirmsetPasswordEye(!confirmpasswordEye)} className='absolute right-[15px] top-[39px] text-[20px]'>{!confirmpasswordEye ? <FaEye /> : <FaEyeSlash/>}</span>                    
          </div>
          <div className='mt-3'>
            <button className='bg-blue-600 w-[100%] py-2 rounded-md cursor-pointer hover:bg-blue-800'>Submit</button>
          </div>
          <div className='flex justify-center'>
            <NavLink to={"/login"}>Already Have An Account?</NavLink>
          </div>
        </form>
      </main>
    </article>
    {isLoading && <Spinner/>}
  </section>
}

export default Register