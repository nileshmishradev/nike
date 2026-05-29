import React from 'react'
import { assets } from '../assets/admin_assets/assets.js'
import { Link } from 'react-router-dom'
const Navbar = ({ setToken }) => {
  return (
    <div className='flex items-center py-2 px-[4%] justify-between border-b'>
      <Link to='/add'>
        <img className='w-12' src={assets.logo} alt="" />
      </Link>
      <button onClick={() => setToken('')} className='bg-blue-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logout</button>
    </div>
  )
}

export default Navbar