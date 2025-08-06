import React, { useContext } from 'react'
import { FaRegBell } from "react-icons/fa";
import { IoSettingsOutline, IoCube } from "react-icons/io5";
import { BsBrightnessHigh } from "react-icons/bs";
import { User } from 'lucide-react';
import { useLogin } from '../../Hooks/useLogin';
import { MyThemeContext } from '../../components/theme/ToggleTheme';
function Header() {
const {LoginUser} = useLogin();
const {theme, toggleTheme} = useContext(MyThemeContext);

const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

  return (
    <div className='h-20 fixed w-full shadow pr-10 bg-white'>
        <nav className={`${theme === 'dark'? 'bg-gray-700 text-white': 'bg-white '} `  }>  
            <ul>
                <div className='flex justify-between items-center'>

                  

                    <div className='md:ml-80'>
                        <h1 className='text-2xl font-bold'>Dashboard</h1>
                        <h2>Welcome Back, Admin</h2>
                    </div>
                        <div className='flex space-x-7'>
                  
                        <li className={`${theme === 'dark'? 'bg-gray-700 ': 'bg-white'} `  } onClick={toggleTheme}> 
                            <BsBrightnessHigh className='text-xl text-gray-500 m-2 cursor-pointer '/></li>

                        <li>< IoSettingsOutline className=' text-xl  text-gray-500 align-middle m-2 cursor-pointer'/></li>

                        <li> <FaRegBell className="text-xl text-gray-500 border-2 m-2 cursor-pointer  "/></li>
 
                        <h1 className='m-1'> {loggedInUser.email}</h1>

                        <div className='bg-blue-600 rounded-full h-12 w-12 justify-center items-centerm ml-7  p-3 '>
                            < User className='text-center text-white '/>
                        </div>
                        
                        
                      </div>

                </div>
                
                
            </ul>
        </nav>

    </div>
  )
}

export default Header