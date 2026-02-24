import {  signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { NavLink, useNavigate } from "react-router-dom"
import { __AUTH } from "../../Backend/firebase";
import Spinner from "../../Utilities/Spinner";
import toast from "react-hot-toast";

let Login = () => 
{
    let [isLoading,setIsLoading]=useState(false);
    let [passwordEye,setpasswordEye]=useState(false);
    let initialUserData=
    {
      email:"",
      password:""    
    }
    
    let [userData,setUserData]=useState(initialUserData);
    let {email,password}=userData;
    let navigate=useNavigate();

    let HandleInputChange=(e)=>
    {
        let {name,value}=e.target;
        setUserData({...userData, [name]:value})
    }

    let handleSubmit= async (e)=>
    {
      e.preventDefault();
      console.log(userData);  
      try
      {
        setIsLoading(true);

        let logindata = await signInWithEmailAndPassword(__AUTH,email,password);
        console.log(logindata);
        
        if(logindata?.user?.emailVerified)
        {
          toast.success("logged Successfully");
          navigate("/")
        }
        else{
          toast.error("verify Your Email");

        }
 

      }catch(error)
      
      {
        toast.error(error.message);
        
      } finally{
        setIsLoading(false);

      }

    }

    return <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
          <article className="w-[27%] bg-slate-700 py-4 px-6 rounded-md">
            <header><h1 className="text-center text-[24px] font-semibold">Login</h1></header>
            <main>
                <form action="" className="flex flex-col gap-2" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="block py-1">Email : </label>
                        <input type="email" onChange={HandleInputChange} value={email} placeholder="Enter Your Email" name="email" className="outline-none border-1 w-[100%] rounded-md pl-2 py-1"required/>
                    </div>
                    <div className="relative">
                        <label htmlFor="password" className="block py-1">Password : </label>
                        <input type={passwordEye ? "text" : "password"} value={password} onChange={HandleInputChange} placeholder="Enter Your Password" name="password" className="outline-none border-1 w-[100%] rounded-md pl-2 py-1"required/>
                        <span onClick={()=>setpasswordEye(!passwordEye)} className="absolute right-[15px] top-[39px] text-[20px]">{!passwordEye ? <FaEye /> : <FaEyeSlash/>}</span>
                    </div>
                    <div className="mt-3">
                        <button className="bg-blue-600 w-[100%] py-2 rounded-md cursor-pointer hover:bg-blue-800">Login</button>
                    </div>
                    <div className="flex justify-center flex-col items-center">
                        <NavLink to={"/register"} >Don't Have An Account ?</NavLink>
                        <NavLink to={"/reset-password"} >Reset Password ?</NavLink>

                    </div>
                </form> 
            </main>
            </article>
            {isLoading && <Spinner/>}
      </section>
  }
  
export default Login