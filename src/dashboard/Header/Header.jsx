import React, { useContext } from 'react'
import { FaRegBell } from "react-icons/fa";
import { IoSettingsOutline, IoCube } from "react-icons/io5";
import { BsBrightnessHigh } from "react-icons/bs";
import { User } from 'lucide-react';
import { useLogin } from '../../Hooks/useLogin';
import { MyThemeContext } from '../../components/theme/ToggleTheme';
function Header() {
const {LoginUser} = useLogin();
const {theme, toggleTheme} = useContext(MyThemeContext)

  return (
    <div className='  h-20 '>
        <nav className='w-full'>  
            <ul>
                <div className='flex  justify-evenly '>

                    <div className='flex gap-3 mt-1 -ml-60 pt-2'>
                        <div className=' mt-1'>
                            <IoCube className='text-2xl text-blue-600'/>
                        </div>
                        <div>
                            <h1 className='text-xl  font-bold'>iHUZA</h1>
                            <h1>INVENTORY</h1>
                        </div>
                        
                    </div>

                    <div className='pt-2'>
                        <h1 className='text-2xl font-bold'>Dashboard</h1>
                        <h2>Welcome Back, Admin</h2>
                    </div>
                    
                    <div className='flex gap-9 p-2'>
                        <div className='p-5'>
                        <li className={`${theme === 'dark'? 'bg-gray-700 ': 'bg-white '} `  } onClick={toggleTheme}> <BsBrightnessHigh className='text-xl text-gray-500  '/></li>
                        </div>

                     <div className=''>
                        <li>< IoSettingsOutline className=' text-xl  text-gray-500 align-middle mt-5'/></li>
                     </div>

                     <div className='p-5'>
                        <li> <FaRegBell className="text-xl text-gray-500 border-2  "/></li>
                     </div>
                    </div>

                    {/* username */}

                    <div className='flex gap-4 -mr-56 pt-5'>
                        {LoginUser.map(login =>
                            (
                                <div key={login.email}>
                                 <h1 className=''>{login.email}</h1>

                                </div>
                            )
                        )}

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