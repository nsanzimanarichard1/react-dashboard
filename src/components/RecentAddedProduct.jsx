import React from 'react'
import { ProductProvider } from '../Provider/productProvider'
import { userProducts } from '../Hooks/useProducts'
const RecentAddedProduct = () => {
    const { productsList } = userProducts();
  return (
    <div className=' m-4 p-4 rounded-lg  border-gray-300 shadow-sm border-1 '>
       <h1 className=' py-5 mb-3 text-xl font-bold border-b-1 -mx-4 border-gray-300 drop-shadow-neutral-300 px-8'>Recent Added Product</h1>
       {/* <hr className=' border-gray-300 shadow-sm  border-1 w-full -mx-4'/> */}
        <div className='m-4'>
            <div className='grid lg:grid-cols-3 gap-3'>
             {productsList.map((products,index) =>(
                <div key={index} className=' border-gray-300 shadow-sm border-1 p-4 rounded-lg h-auto '>
                  <div className='flex justify-between'>
                     <p className='font-bold'>{products.name}</p>
                <p className={ ` 
                ${ products.status === 'In Stock' ? 'bg-green-300' : 
                   products.status === 'Assigned' ? 'bg-red-400':
                   products.status === 'Un Assigned'? 'bg-indigo-400':
                   products.status === 'Low Stock' ? 'bg-pink-400':''
                }
                rounded-2xl text-sm h-10 w-25 text-center p-2  `}>
                    {products.status}</p>
                  </div>
                <p className='text-sm'>{products.date}</p>
                </div>
             ))}
            </div>
        </div>
        
    </div>
  )
}

export default RecentAddedProduct