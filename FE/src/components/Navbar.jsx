
import React, { useContext, useState } from 'react';
import Button from './Button';
import { Logo } from './Logo';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Navigate, useNavigate } from 'react-router-dom';

import { PlusIcons } from '../icons/PlusIcons';
import { ShareIcons } from '../icons/ShareIcons';

export function Navbar({ onOpenModal, onShareBrain }) {
  const [open, setOpen] = useState(false);
  const { backendUrl, userData, setUserData } = useContext(AppContext);

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const logout = await axios.post(
        backendUrl + "/api/v1/logout",
        {},
        { withCredentials: true }
      );

      if (logout.data.success) {
        setUserData(null);
        navigate("/signin");
      }
    } catch (error) {
      console.log("error from logout function", error);
    }
  };

  return (
    <div className="sticky top-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-30 shadow-xs w-full">
      
      {/* Search Input Bar (Matches Reference Screenshot) */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search your links..."
            className="w-full py-2 pl-10 pr-4 text-xs bg-gray-50 border border-gray-200 rounded-xl transition focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Right Controls: Action Buttons + Notifications + User Avatar */}
      <div className="flex items-center gap-3">
        
        {/* Action Buttons in Navbar */}
        {onOpenModal && (
          <Button
            text="Add Link"
            variant="primary"
            startIcon={<PlusIcons />}
            onClick={onOpenModal}
          />
        )}

        {onShareBrain && (
          <Button
            text="Share Brain"
            variant="secondary"
            startIcon={<ShareIcons />}
            onClick={onShareBrain}
          />
        )}

        {/* Notifications Icon */}
        <button
          type="button"
          onClick={() => toast.info("No new notifications")}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition ml-1"
          title="Notifications"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        {/* User Profile Avatar & Dropdown */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-sm cursor-pointer shadow-sm shadow-blue-500/20 hover:scale-105 transition"
          >
            {userData?.username?.[0]?.toUpperCase() || "U"}
          </div>

          {/* Dropdown Menu */}
          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in duration-150">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-bold text-gray-900 truncate">
                  {userData?.username || "User"}
                </p>
                <p className="text-xs text-gray-500 truncate mt-0.5 font-medium">
                  {userData?.email || "No email registered"}
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-semibold rounded-md border border-green-100">
                  {userData?.isAccountVerified ? "Verified Account" : "Unverified Account"}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition flex items-center gap-2 mt-1"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
export default Navbar