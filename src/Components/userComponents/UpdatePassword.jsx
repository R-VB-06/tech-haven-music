import { signOut, updatePassword } from "firebase/auth";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { NavLink, useNavigate } from "react-router-dom"
import { __AUTH } from "../../Backend/firebase";
import Spinner from "../../Utilities/Spinner";
import toast from "react-hot-toast";
import { AuthContextAPI } from "../../Context/AuthContext";

let UpdatePassword = () => {
    let {authUser, setAuthUser} = useContext(AuthContextAPI)
  
    let [isLoading,setIsLoading]=useState(false);

    let navigate=useNavigate()

    let initalState={
      newPassword:"",
      confirmNewPassword:""
    }

    let [passwordData , setPasswordData]= useState(initalState)

    let handleInputChange = (e)=>{
        let {name , value}=e.target;
        setPasswordData({
          ...passwordData , [name]:value
        })
        
    }

    let { newPassword , confirmNewPassword}=passwordData;

    let handleSubmit= async (e)=>{
        e.preventDefault();

       try {
            setIsLoading(true)
            // console.log(passwordData);
            

            if(newPassword==confirmNewPassword){
            await updatePassword(authUser,newPassword)
            toast.success("Password has been changed Successfully")
            signOut(__AUTH)
            setAuthUser(null);
            navigate("/login")
            }
            else{
              toast.error("New Password should match with confirm password")
            }

       } 
       catch (error) {
        toast.error(error.message)
        console.log(error);
        }  
       finally{
        setIsLoading(false)
       }
    }



    return <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
          <article className="w-[27%] bg-slate-700 py-4 px-6 rounded-md">
            <header><h1 className="text-center text-[24px] font-semibold">Update Password</h1></header>
            <main>
                <form action="" className="flex flex-col gap-2" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="newPassword" className="block py-1">New Password : </label>
                        <input type="text" name="newPassword" onChange={handleInputChange} value={newPassword} placeholder="Enter new Password" className="outline-none border-1 w-[100%] rounded-md pl-2 py-1"required/>
                    </div>
                    <div>
                        <label htmlFor="confirmNewPassword" className="block py-1">Confirm New Password : </label>
                        <input type="text" name="confirmNewPassword" onChange={handleInputChange} value={confirmNewPassword} placeholder="Confirm new Password" className="outline-none border-1 w-[100%] rounded-md pl-2 py-1"required/>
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
  
export default UpdatePassword;