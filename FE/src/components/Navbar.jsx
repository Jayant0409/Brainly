
import React, { useContext, useState } from 'react'
import Button from './Button'
import { Logo } from './Logo'
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';

export function Navbar() {
  const [open, setOpen] = useState(false)
  const {backendUrl} = useContext(AppContext)

  const navigate = useNavigate()

  const handleLogout = async ()=>{

    try {

       const logout = await axios.get(backendUrl + "/api/v1/logout" , {withCredentials: true })

    if(logout.data.success)
      navigate("/")
      

      
    } catch (error) {
      console.log("error frm logout function")

      
    }

   

  }

 

  const {userData } = useContext(AppContext);

  return (
    <div className="fixed top-0 left-0 w-full h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-50">

      <div className="flex gap-3 items-center text-xl font-bold text-blue-600">
        <Logo />
        <span className="text-gray-900">Brainly</span>
      </div>


<div className='relative'>
  
        {/* Avatar */}
    <div onClick={(e)=> setOpen(!open)}  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold cursor-pointer">
    <h2> {userData?.username?.[0]?.toUpperCase() || "U"} </h2>

    </div>


  {/* Dropdown Menu */}
        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50 animate-in fade-in zoom-in duration-200">
            
            {/* User Info Header */}
            <div className="px-4 py-2 border-b border-gray-100 mb-1">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {userData?.username || "User"}
              </p>
               <h3 className='text-gray-600'>{userData?.email}</h3>
              <p className="text-xs text-gray-500 truncate">Account Settings</p>
            </div>

            {/* Menu Items */}
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        )}
     </div>

    </div>
  );
}
export default Navbar