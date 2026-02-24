import React, { useContext, useEffect, useState } from 'react'
import { AuthContextAPI } from '../../Context/AuthContext';
import Spinner from '../../Utilities/Spinner';
import { doc, setDoc } from 'firebase/firestore';
import { __DB } from '../../Backend/firebase';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';

const AddProfile = () => {

  let data = useLocation();

  let dataFromNavLink = data?.state;
 
  let initialUserdata = {
    dob:dataFromNavLink?.dob || "",
    contact:dataFromNavLink?.contact || "",
    gender:dataFromNavLink?.gender || "",
    address:dataFromNavLink?.address || "",
    language:dataFromNavLink?.language || "",
    role:"user"
  }

  let [userData, setUserdata]= useState(initialUserdata);

  let {authUser}=useContext(AuthContextAPI)
  let [isLoading,setIsloading]=useState(false)

  let {uid , email , displayName , photoURL}=authUser || {}

  let {dob,contact,gender ,address,language }=userData;

  let handleInputChange=(e)=>{
    let {name , value}= e.target;

    setUserdata({
      ...userData,[name]:value
    })
  }

  useEffect(()=>{
    console.log(authUser);
    
  },[authUser])

  let handleSubmit= async (e)=>{
    e.preventDefault();
    try{
      setIsloading(true);
      if(authUser!=null)
      {
        let payLoad = {...userData, uid, email,photoURL,displayName}
        let user_data_collection = await doc(__DB,"user_profile",uid);
        let storingDataInDB =await setDoc(user_data_collection,payLoad)  
        toast.success("Data has been submitted")      
        setUserdata(initialUserdata)
        // console.log(storingDataInDB); 
      }

    }
    catch(error)
    {
      toast.error(error.message)
    }
    finally{
      setIsloading(false)
    }
  }

  return <>
    <section className='h-full w-full flex justify-center items-center'>
    <article className='min-h-[400px] w-[55%] bg-slate-700 py-4 rounded-md px-6'>
      <header><h1 className='text-[24px] font-semibold text-center'>Add Profile</h1></header>
      <hr className='mt-1'/>
      <main className='mt-4'>
        <form action="" onSubmit={handleSubmit} className='flex flex-col gap-4'>
          {/*First row div*/}
          <div className='w-full flex gap-4'>
            {/* First row DOB */}
            <aside className='flex flex-col gap-1 w-[48%]'>
              <label htmlFor="dob">Date of Birth</label>
              <input type="date" name='dob' value={dob} placeholder='Enter Your DOB' onChange={handleInputChange} className='outline-none border py-2 px-2 rounded-md'/>
            </aside>
            {/* First row Contact */}
            <aside className='flex flex-col gap-1 w-[48%]'>
              <label htmlFor="contact">Contact:</label>
              <input type="text" name='contact' value={contact} placeholder='Enter Your Contact' onChange={handleInputChange} className='outline-none border py-2 px-2 rounded-md'/>
            </aside>
          </div>

          {/* Second row div */}
          <div className='w-full flex gap-4'>
            {/* Second row Gender */}
            <aside className='flex flex-col gap-1 w-[48%]'>
              <label htmlFor="gender">Gender</label>
                <div className='border py-2 px-2 rounded-md'>
                  Male<input type="radio" name="gender" value={"Male"} onChange={handleInputChange} 
                      className='outline-none border py-2 px-2 rounded-md mr-1'/>
                  Female<input type="radio" name="gender" value={"Female"} onChange={handleInputChange} 
                      className='outline-none border py-2 px-2 rounded-md mr-1'/>
                  Others<input type="radio" name="gender" value={"Others"} onChange={handleInputChange} 
                      className='outline-none border py-2 px-2 rounded-md mr-1'/>
                </div>
            </aside>
            {/* Second row languages */}
            <aside className='flex flex-col gap-1 w-[48%]'>
              <label htmlFor="language">Language:</label>
              <input type="text" name='language' value={language} placeholder='Enter Your Language' onChange={handleInputChange} className='outline-none border py-2 px-2 rounded-md'/>
            </aside>
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor="address">Address</label>
            <textarea name='address' id="address" onChange={handleInputChange} value={address} className='border py2 px-2 rounded-md outline-none'></textarea>
          </div>

          <div>
            <button className='bg-blue-500 hover:bg-blue-800 w-full py-2 rounded-md'>Submit</button>
          </div>
        </form>
      </main>
    </article>
    {isLoading && <Spinner/>}
    </section>
  </>
}

export default AddProfile