import { useState,createContext } from "react";
export const ThemeContext=createContext();
export const ThemeProvider=({children})=>{
    const [isDark,setIsdark]=useState(false);
    const ToggleTheme=()=>setIsdark((prev)=>!prev)
    return(
        <ThemeContext.Provider value={{isDark,ToggleTheme}}>
            {children}
            </ThemeContext.Provider>
    )
}
export default ThemeContext;