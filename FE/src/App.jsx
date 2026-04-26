import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Signin } from "./pages/Signin"

import {ToastContainer} from "react-toastify"
import { Signup } from "./pages/Signup"
import { SidebarItems } from "./components/SidebarItems"
import { SideBar } from "./components/SideBar"
import { CreateContentModal } from "./components/CreateContentModal"
import Dashboard from "./pages/Dashboard"
import MainDashboard from "./pages/MainDashboard"
import VerifyEmail from "./pages/VerifyEmail"
import { ProtectedRoute } from "./components/ProtectedRoute"
import Home from "./pages/Home"

function App() {
  

  return (
    <>
    <div>
       
<ToastContainer autoClose={2000}  />       
    <BrowserRouter>
     <Routes>
          <Route path= "/" element={<Home/>} />
        <Route path="/signup" element={<Signup/>} />
      <Route path="/signin" element={<Signin/>} />
        <Route path="/verify-Email" element={<VerifyEmail/>} />
        <Route path = "/MainDashboard" element = {<ProtectedRoute> <MainDashboard/> </ProtectedRoute>}/> 
        {/* <Route path="/share/:shareId" element={<SharedBrain />} /> */}

     </Routes>
    </BrowserRouter>
    </div>
      
    </>
  )
}

export default App
