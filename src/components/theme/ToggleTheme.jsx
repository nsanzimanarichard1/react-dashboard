import {React, useState, useEffect, createContext, useContext} from "react";

export const MyThemeContext = createContext();

 export const ThemechangerProvider = ({children}) =>{
    const [theme, setTheme] = useState('light')

    const toggleTheme = () =>{
        setTheme((prevThem) => (prevThem === 'light' ? 'dark': 'light'))
    }

    useEffect(()=>{
        document.body.className = '';
        const bgClass =  theme === 'dark'? 'bg-gray-700':'bg-white';
        const textColor= theme  === 'light'? false: 'text-black'
        

        document.body.classList.add(
            
            bgClass, textColor

        );

        
    },[theme])

 return(
    <MyThemeContext.Provider value={{theme, toggleTheme}}>
    {children}
</MyThemeContext.Provider> 
 )    
  
}



