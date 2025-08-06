import React from 'react'
import { IoSettingsOutline, IoCube, IoCheckmarkCircleOutline  } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { GrPersonalComputer } from "react-icons/gr";
import { FaLayerGroup } from "react-icons/fa";
import { ImParagraphCenter } from "react-icons/im";
import { RxExclamationTriangle } from "react-icons/rx";
import { userProducts } from '../../Hooks/useProducts';
import RecentAddedProduct from '../RecentAddedProduct';


const ProductPage = () => {

    const {productsList} = userProducts();
  return (
    <div className='w-full lg:ml-80 mt-20 justify-center items-center text-center'>
        <h1 className='text-2xl font-bold text-blue-500 uppercase' >product page rounting</h1>

        {/* product page */}
        <div className='grid md:grid-cols-3 justify-between md:m-4 '>
                    {/* <div className='flex gap-3 p-5 border-amber-50 shadow-lg border  justify-center items-center rounded-2xl'>
                         <div className='bg-sky-100  shadow-2xl h-12 w-12 text-center p-2 rounded-lg m-2'>
                            <FiUsers className='text-blue-600 text-2xl'/>
                         </div>  
                         <div>
                            <h1 className='font-bold  text-2xl'>{users ? users.length : 0}</h1>
                            <h1 className='text-sm mr-3'>Total users</h1>
                            
                         </div> 
                    </div> */}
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
        
    </div>
  )
}

export default ProductPage