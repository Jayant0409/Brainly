import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ContentContext = createContext();

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export function ContentProvider({ children }) {

  const [contents, setContents] = useState([]);

  async function refresh() {
    try {
      const response = await axios.get(
        `${BACKEND_URL}/api/v1/get-Content`,
        {
          withCredentials: true // sends cookies automatically
        }
      );

      
          setContents(response.data.content || []);
    } catch (error) {
      console.error("Failed to fetch content");
    }
  }

  useEffect(() => {
    refresh();

    const interval = setInterval(refresh, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ContentContext.Provider value={{ contents, refresh }}>
      {children}
    </ContentContext.Provider>
  );
}