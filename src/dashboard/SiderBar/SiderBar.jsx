import React from 'react'
import { FiUsers } from "react-icons/fi";
import { GrPersonalComputer } from "react-icons/gr";
import { FaLayerGroup } from "react-icons/fa";
import { ImParagraphCenter } from "react-icons/im";
import { IoCube } from "react-icons/io5";
import { userProducts } from '../../Hooks/useProducts'
import { useUsers } from '../../Hooks/useUsers';


function SiderBar() {
const { users } = useUsers();
const { productsList } = userProducts();

  return (
    <div className=' w-70 h-screen relative '>
      <div className='flex gap-4  pl-3  hover:bg-blue-300'>
        <div className=''>
          <GrPersonalComputer className=' text-blue-600 text-2xl'/>
        </div>
        <div><h1 className='text-blue-600'>Dashboard</h1>
        </div>

      </div>

        {/* users */}
      <div className='flex justify-betweeen items-center p-7 mb-2  hover:bg-blue-300'>
        <div className='-ml-4'> 
            <FiUsers className='text-2xl bg-gray-600  text-white'/>
        </div>

        <div className='text-xl ml-2 '><h1>Users</h1>
        </div>

        <div className='grid items-center ml-19 '>
          <div className='bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5 '>
            <h1 className=' text-sm font-bold text-center text-white '>
            {users.length}</h1>
          </div>
        </div>
     </div>

     <div className='flex justify-between mb-7  hover:bg-blue-300'>
      <div className='-ml-6'>
          <IoCube className=' bg-gray-600 text-white text-2xl ml-9'/>
      </div>
      <div className=''>
          <h1 className='text-xl -ml-13'>Product</h1>
      </div>
      <div className='mr-5  hover:bg-blue-300'>
            <div className='bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5  mt-1'>
            <h1 className=' text-sm font-bold text-center text-white '>
            {productsList.length}</h1>
          </div>
      </div>
     </div>

     {/* assigned product */}
     <div className='flex justify-between gap-11 mt-5  hover:bg-blue-300'>
      <div className='mt-1 ml-3'>
          <ImParagraphCenter className=' bg-gray-600 text-white text-2xl '/>
      </div>
      <div className='-ml-20'>
          <h1 className=' text-xl  '>Assigment</h1>
      </div>
      <div>
            <div className=' bg-gray-400 border-2 border-gray-400 rounded-xl w-8 h-5 -ml-13 mt-1 '>
            <h1 className=' text-sm font-bold text-center text-white '>
            {productsList.filter((product) => product.status === 'Assigned').length}</h1>
          </div>
      </div>
     </div>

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
  )
}

export default SiderBar