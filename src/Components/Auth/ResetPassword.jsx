import {  sendPasswordResetEmail } from "firebase/auth";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { NavLink, useNavigate } from "react-router-dom"
import { __AUTH } from "../../Backend/firebase";
import Spinner from "../../Utilities/Spinner";
import toast from "react-hot-toast";

let ResetPassword = () => 
{
    let [isLoading,setIsLoading]=useState(false);

    let navigate=useNavigate()

    let [email,setEmail]=useState();

    let handleInputChange = (e)=>{
        setEmail(e.target.value)
        
    }

    let handleSubmit= async (e)=>{
        e.preventDefault();

       try {
            setIsLoading(true)

            await sendPasswordResetEmail(__AUTH,email)

            toast.success(`Reset link has sent to ${email} successfully`)

            setIsLoading(false)

            navigate("/login")
       } 
       catch (error) {
        console.log(error.message);
        
       }
        

    }



    return <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
          <article className="w-[27%] bg-slate-700 py-4 px-6 rounded-md">
            <header><h1 className="text-center text-[24px] font-semibold">Reset Password</h1></header>
            <main>
                <form action="" className="flex flex-col gap-2" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="block py-1">Email : </label>
                        <input type="email" onChange={handleInputChangeandleInputChange} value={email} placeholder="Enter Your Email" name="email" className="outline-none border-1 w-[100%] rounded-md pl-2 py-1"required/>
                    </div>
                    <div className="mt-3">
                        <button className="bg-blue-600 w-[100%] py-2 rounded-md cursor-pointer hover:bg-blue-800">Reset Password</button>
                    </div>
                   <NavLink to={"/login"}> <div className="mt-3">
                        <button className="bg-red-600 w-[100%] py-2 rounded-md cursor-pointer hover:bg-red-800">Cancel</button>
                    </div></NavLink>
                </form> 
            </main>
            </article>
            {isLoading && <Spinner/>}
      </section>
  }
  
export default ResetPassword;