import {React, useContext, useState} from 'react'
import { FiUsers } from "react-icons/fi";
import { GrPersonalComputer } from "react-icons/gr";
import { FaLayerGroup } from "react-icons/fa";
import { ImParagraphCenter } from "react-icons/im";
import { IoCube } from "react-icons/io5";
import { LuSquareMenu } from "react-icons/lu";
import { userProducts } from '../../Hooks/useProducts'
import { useUsers } from '../../Hooks/useUsers';
import { NavLink } from 'react-router-dom';
import UserPage from '../../components/Page/UserPage';
import ProductPage from '../../components/Page/ProductPage';
import { MyThemeContext } from '../../components/theme/ToggleTheme';

function SiderBar() {
const { users } = useUsers();
const { productsList } = userProducts();
const {theme, toggleTheme} = useContext(MyThemeContext)

const [sideBar, setSideBar] = useState(false)


  return (
      <>
     
          <button onClick={() => setSideBar(!sideBar)} className='lg:hidden bg-blue-600 text-white text-sm font-bold rounded-md md:ml-55 ml-72 mt-1 md:mt-4  p-1 z-50 cursor-pointer fixed'>< LuSquareMenu className='text-sm'/></button>

        <div className=  {`${theme === 'dark'? 'bg-gray-700 text-white': 'bg-white'} fixed w-70 lg:translate-x-0 h-screen  shadow-xl/30 z-2 ${sideBar?'-translate-x-full ':'translate-x-0'}`} >

        <div className= {`${theme === 'dark'? 'bg-gray-700 text-white': 'bg-white'} flex gap-3 mt-3 `} >
                        <div className='ml-3 '>
                            <IoCube className='text-2xl text-blue-600'/>
                        </div>
                        
                        <div>
                            <h1 className='text-xl  font-bold'>iHUZA</h1>
                            <h1>INVENTORY</h1>
                        </div>
                        
        </div>
       <NavLink to="/dashboard"className={`flex gap-4  pl-3  hover:bg-blue-300`} onClick={() => setSideBar(!sideBar)}>
        <div className=''>
          <GrPersonalComputer className=' text-blue-600 text-2xl'/>
        </div>
        <div><h1 className='text-blue-600'>Dashboard</h1>
        </div>

      </NavLink>

        {/* users */}
      <NavLink to="/dashboard/users" className='flex justify-betweeen items-center p-7 mb-2  hover:bg-blue-300' onClick={() => setSideBar(!sideBar)}>
        <div className='-ml-4'> 
            <FiUsers className='text-2xl bg-gray-600  text-white'/>
        </div>

        <div className='text-xl ml-2 '><h1>Users</h1>
        </div>

        <div className='grid items-center ml-34 '>
          <div className='bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5 '>
            <h1 className=' text-sm font-bold text-center text-white '>
            {users.length}</h1>
          </div>
        </div>
     </NavLink>

     {/* product */}

     <NavLink to="/dashboard/products" className='flex justify-between mb-7  hover:bg-blue-300' onClick={() => setSideBar(!sideBar)} >
      <div className='-ml-6'>
          <IoCube className=' bg-gray-600 text-white text-2xl ml-9'/>
      </div>
      <div className=''>
          <h1 className='text-xl -ml-21'>Product</h1>
      </div>
      <div className='mr-5  hover:bg-blue-300'>
            <div className='bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5  mt-1'>
            <h1 className=' text-sm font-bold text-center text-white '>
            {productsList.length}</h1>
          </div>
      </div>
     </NavLink>

     {/* assigned product */}
     <NavLink to="/dashboard/assignment" className='flex justify-between gap-11 mt-5  hover:bg-blue-300' onClick={() => setSideBar(!sideBar)} >
        <div className='mt-1 ml-3'>
            <ImParagraphCenter className=' bg-gray-600 text-white text-2xl '/>
        </div>
        <div className='-ml-32'>
            <h1 className=' text-xl  '>Assigment</h1>
        </div>
        <div>
              <div className=' bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5 -ml-13 mt-1 '>
              <h1 className=' text-sm font-bold text-center text-white '>
              {productsList.filter((product) => product.status === 'Assigned').length}</h1>
            </div>
        </div>
     </NavLink>

     {/* categories */}

     <div className='flex gap-5 ml-4 mt-5  hover:bg-blue-300'>
      <div className='ml-3'>
        <FaLayerGroup className='text-2xl -m-4 mt-2'/>
      </div>
      <div>
        <h1 className='text-2xl '>Categories</h1>
      </div>
     </div>

    </div>
    </>
  )
}

export default SiderBar