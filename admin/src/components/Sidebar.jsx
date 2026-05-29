import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/admin_assets/assets.js'

const Sidebar = () => {
   return (
      // Sets the width of the sidebar to 18% of the parent/container width.
      <div className='w-[18%] min-h-screen border-r-1'>
         <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rpunded-l' to="/add">
               <img className='w-5 h-5' src={assets.add_icon} alt="" />
               <p className='hidden md:block'> Add Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rpunded-l' to="/list">
               <img className='w-5 h-5' src={assets.order_icon} alt="" />
               <p className='hidden md:block'> List Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rpunded-l' to="/order">
               <img className='w-5 h-5' src={assets.order_icon} alt="" />
               <p className='hidden md:block'> Orders</p>
            </NavLink>

         </div>
      </div>
   )
}

export default Sidebar