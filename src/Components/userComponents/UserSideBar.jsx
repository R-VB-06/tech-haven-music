import React from 'react'
import { FaRegPenToSquare } from 'react-icons/fa6'
import { IoPersonAddOutline } from 'react-icons/io5'
import { MdAccountBalanceWallet } from 'react-icons/md'
import { RiDeleteBinLine } from 'react-icons/ri'
import { TbPasswordFingerprint } from 'react-icons/tb'
import { VscAccount } from 'react-icons/vsc'
import { NavLink } from 'react-router-dom'

const UserSideBar = () => {
  return <>
    <section className='p-7'>
        <article>
          <ul className='flex flex-col gap-4'>
            <li>
                <NavLink end to={"/user-profile"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><VscAccount/></span>
                    <span>My Account</span>
                </NavLink>
            </li>
            <li>
                <NavLink to={"update-profile"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><FaRegPenToSquare/></span>
                    <span>Update Profile</span>
                </NavLink>
            </li>  
            <li>
                <NavLink to={"add-profile"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><IoPersonAddOutline/></span>
                    <span>Add Profile</span>
                </NavLink>
            </li> 
            <li>
                <NavLink to={"update-password"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><TbPasswordFingerprint/></span>
                    <span>Update Password</span>
                </NavLink>
            </li>
            <li>
                <NavLink to={"delete-account"} className={({isActive})=>`${isActive && "bg-red-600"} flex items-center  gap-2 px-2 py-1 rounded-md`}>
                    <span><RiDeleteBinLine/></span>
                    <span>Delete Account</span>
                </NavLink>
            </li>
          </ul>
        </article>
    </section>
  </>
}

export default UserSideBar