import React from 'react'
import { CgAlbum } from 'react-icons/cg'
import { FaRegPenToSquare } from 'react-icons/fa6'
import { IoPersonAddOutline } from 'react-icons/io5'
import { MdAccountBalanceWallet, MdSpaceDashboard } from 'react-icons/md'
import { RiAlbumFill, RiDeleteBinLine } from 'react-icons/ri'
import { TbPasswordFingerprint } from 'react-icons/tb'
import { VscAccount } from 'react-icons/vsc'
import { NavLink } from 'react-router-dom'

const AdminSideBar = () => {
  return <>
    <section className='p-7'>
        <article>
          <ul className='flex flex-col gap-4'>
            <li>
                <NavLink end to={"/admin"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><MdSpaceDashboard/></span>
                    <span>DashBoard</span>
                </NavLink>
            </li>
            <li>
                <NavLink to={"/admin/create-album"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><RiAlbumFill/></span>
                    <span>Create Album</span>
                </NavLink>
            </li>  
            <li>
                <NavLink to={"/admin/all-albums"} className={({isActive})=>`${isActive && "bg-blue-600"} flex items-center gap-2 px-2 py-1 rounded-md`}>
                    <span><CgAlbum/></span>
                    <span>Add Albums</span>
                </NavLink>
            </li>
          </ul>
        </article>
    </section>
  </>
}

export default AdminSideBar;