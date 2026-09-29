import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios"

export const AppContext = createContext()

export const AppContextProvider= ({children})=>{

    const backendUrl = import.meta.env.VITE_BACKEND_URL 

    const [userData, setUserData] =useState(null)
    const [filter , setfilter] = useState("All Content")

         // to get isAuthentication Detail, it is either True or False
     const getAuthState = async ()=>{
          try {

            axios.defaults.withCredentials = true;

            const {data} = await axios.get(backendUrl + '/api/v1/is-Auth')

            if(data.success){
            
              getUserData()
            }

            
          } catch (error) {
            toast.error(error.message)
            
          }
     }



  const getUserData = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(backendUrl + '/api/v1/data');

      if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(data.message || "Failed to get user data");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(()=>{
    getAuthState();
  },[])

      const value ={
        backendUrl,
        userData, setUserData,
        getUserData,
        filter, setfilter
      }

    return (
     <AppContext.Provider value={value}>
        {children}
        </AppContext.Provider>
    )
}