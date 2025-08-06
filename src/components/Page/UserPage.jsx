import React from 'react'
import UserTable from '../UserTable'
// import { User } from 'lucide-react';
// import { useUsers } from '../Hooks/useUsers';
const UserPage = () => {
  return (
    <div className='w-wrap overflow-x-auto md:w-full lg:ml-90 mt-20 justify-center text-center'>
        <h1 className='text-2xl font-bold text-blue-500 m-5 uppercase'>User Routing Page</h1>
        < UserTable/>
    </div>
  )
}

export default UserPage