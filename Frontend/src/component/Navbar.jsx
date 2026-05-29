// eslint-disable-next-line no-unused-vars
import React, { useContext, useState, useEffect } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext.jsx'

const Navbar = () => {
    const { getCartCount, navigate, setToken, token } = useContext(ShopContext)
    const [visible, setVisible] = useState(false);

    const logout = () => {
        try {
            navigate('/login')
            localStorage.removeItem('token')
            setToken('')
            setCartItems({})

        } catch (error) {
            console.log(error)
        }

    }

    // navbar open scoll disable mobile screen
    useEffect(() => {
        if (visible) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }

        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [visible])



    return (
        <div className='flex items-center justify-between py-5 font-medium'>

            <Link to='/'>
                <img className='w-12' src={assets.logo} alt="" />
            </Link>

            <ul className='hidden sm:flex gap-5 text-sm text-gray-700 '>

                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <p>HOME</p>
                </NavLink>
                <NavLink to='/collection' className='flex flex-col items-center gap-1'>
                    <p>SHOES</p>
                </NavLink>
                <NavLink to='/orders' className='flex flex-col items-center gap-1'>
                    <p>ORDERS</p>
                </NavLink>
                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <p>ABOUT</p>
                </NavLink>
                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <p>CONTACT</p>
                </NavLink>
            </ul>
            <div className='flex items-center gap-6'>




                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} className='w-5 min-w-5' alt="cart icon" />
                    <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
                </Link>

                <button
                    onClick={() => token ? logout() : navigate('/login')}
                    className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-blue-600 text-white px-6 sm:px-10 py-2.5'
                >
                    {token ? 'Logout' : 'Login'}
                </button>

                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='cursor-pointer w-5 sm:hidden' alt="" />
            </div>

            {/* Sidebar Menu For Small Screens */}
            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden z-10 bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
                        <p>Back</p>

                    </div>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 ' to='/'>
                        HOME
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 ' to='/collection'>
                        SHOES
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 ' to='/orders'>
                        ORDERS
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 ' to='/'>
                        ABOUT
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 ' to='/'>
                        CONTACT
                    </NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar