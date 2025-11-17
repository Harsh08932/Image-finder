import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();
const getInitialDarkMode = () =>{
    const preferDarkMode = window.matchMedia('(prefers-color-scheme:dark)').matches;
    const storedDarkMode = localStorage.getItem('darkTheme') === 'true';
    return storedDarkMode || preferDarkMode;
}
export const AppProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode());
  const [searchTerm, setSearchTerm] = useState("cat");

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
   
   
  };
  
  useEffect(()=>{
     const body = document.querySelector("body");
     body.classList.toggle("dark-theme", isDarkMode);
     localStorage.setItem("darkTheme", isDarkMode);
  },[isDarkMode])

  return (
    <AppContext.Provider
      value={{ isDarkMode, toggleDarkMode, searchTerm, setSearchTerm }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(AppContext);
};
