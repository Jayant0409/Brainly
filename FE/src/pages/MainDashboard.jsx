import React, { useContext, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { SideBar } from '../components/SideBar';
import Dashboard from './Dashboard';
import { AppContext } from '../context/AppContext';

const MainDashboard = () => {
  const [openModal, setOpenModal] = useState(false);
  const { backendUrl } = useContext(AppContext);

  // Share Brain handler
  const handleShareBrain = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/v1/brain/share`,
        { share: true },
        { withCredentials: true }
      );

      if (response.data.hash) {
        // const shareUrl = `${backendUrl}/api/v1/brain/${response.data.hash}`;

        const shareUrl = `${window.location.origin}/share/${response.data.hash}`;
        await navigator.clipboard.writeText(shareUrl);

         alert(`Your Share Brain URL:\n\n${shareUrl}`);
         
        toast.success("Share link copied to clipboard!");
      }
    } catch (error) {
      console.error("Failed to share brain", error);
      toast.error("Failed to generate share link");
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* 1. Left Fixed Sidebar */}
      <SideBar />

      {/* 2. Right Main Area */}
      <div className="ml-64 flex-1 flex flex-col min-h-screen bg-gray-50/50">
        {/* Top Navbar inside right column */}
        <Navbar
          onOpenModal={() => setOpenModal(true)}
          onShareBrain={handleShareBrain}
        />

        {/* Dashboard Content inside right column below Navbar */}
        <Dashboard
          openModal={openModal}
          onCloseModal={() => setOpenModal(false)}
        />
      </div>
    </div>
  );
};

export default MainDashboard;