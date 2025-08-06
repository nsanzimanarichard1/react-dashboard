import {React, useContext, useState} from 'react'
import { IoSettingsOutline, IoCube, IoCheckmarkCircleOutline  } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { GrPersonalComputer } from "react-icons/gr";
import { FaLayerGroup } from "react-icons/fa";
import { ImParagraphCenter } from "react-icons/im";
import { RxExclamationTriangle } from "react-icons/rx";
import RecentAddedProduct from '../components/RecentAddedProduct';
import { useUsers } from '../Hooks/useUsers';
import { userProducts } from '../Hooks/useProducts';
import UserTable from '../components/UserTable';
import { MyThemeContext } from '../components/theme/ToggleTheme';

const Dashboard = () => {
const {users} = useUsers();
const {productsList} = userProducts();
const {theme, toggleTheme} = useContext(MyThemeContext)


  return (
    <div className= {` ${theme === 'dark'? 'bg-gray-700 text-white': 'bg-white'} w-full lg:ml-70 mt-20`}>
        <div className='bg-blue-600 flex gap-3 rounded-xl border-b-blue-600 m-4 p-6 w-auto'>
            <div className=''>
                < IoCube className='text-3xl  text-white'/>
            </div>

            <div className='text-white'>
                <h1 className='font-bold mb-3'>iHUZA INVENTORY - System Overview</h1>
                <p className='mb-3'>Monitor your iHUZA product assigments in real time.</p>

                <div className='flex'>
                    <IoSettingsOutline className='mt-1'/>
                    <p className='ml-3'> All System operation</p>
                </div>
                
            </div>
        </div>

        <div className='grid  md:grid-cols-2 lg:grid-cols-4'>
            <div className='flex gap-3 p-5 border-amber-50 shadow-lg border  justify-center items-center rounded-2xl'>
                 <div className='bg-sky-100  shadow-2xl h-12 w-12 text-center p-2 rounded-lg m-2'>
                    <FiUsers className='text-blue-600 text-2xl'/>
                 </div>  
                 <div>
                    <h1 className='font-bold  text-2xl'>{users ? users.length : 0}</h1>
                    <h1 className='text-sm mr-3'>Total users</h1>
                    
                 </div> 
            </div>
            {/* product */}
            <div className='flex gap-3 p-5 border-amber-50 shadow-lg border justify-center items-center rounded-2xl'>
                 <div className='bg-sky-100 h-12 w-12 text-center p-2 rounded-lg m-2'>
                    <IoCube className='text-blue-600 text-2xl'/>
                 </div>  
                 <div>
                    <h1 className='font-bold  text-2xl'>{productsList ? productsList.length : 0}</h1>
                    <h1 className='text-sm mr-3'>Total Products</h1>
                    
                 </div> 
            </div>
            <div className='flex gap-3 p-5 border-amber-50 shadow-lg border justify-center items-center rounded-2xl'>
                 <div className='bg-green-100 h-12 w-12 text-center p-2 rounded-lg m-2'>
                    <IoCheckmarkCircleOutline  className='text-green-500 text-2xl'/>
                 </div>  
                 <div>
                    <h1 className='font-bold  text-2xl'>{productsList.filter(product => product.status === 'Assigned').length || 0}</h1>
                    <h1 className='text-sm mr-3'>Assigned Products</h1>
                    
                 </div> 
            </div>
            <div className='flex gap-3 p-5 border-amber-50 shadow-lg border justify-center items-center rounded-2xl'>
                 <div className='bg-amber-100 h-12 w-12 text-center p-3 rounded m-2'>
                    <RxExclamationTriangle  className='text-orange-300 text-2xl'/>
                 </div>  
                 <div>
                    <h1 className='font-bold  text-2xl'>{productsList?.filter(product => product.status === 'Un Assigned').length || 0}</h1>
                    <h1 className='text-sm mr-3'>UnAssigned Products</h1>
                    
                 </div> 
            </div>
            
        </div>

        <RecentAddedProduct/>
        <UserTable/>
    </div>
  )
}

export default Dashboard