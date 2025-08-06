import React from 'react';
import { User } from 'lucide-react';
import { useUsers } from '../Hooks/useUsers';


const UserTable = () => {
  const {users} = useUsers();
  return(
    <div className='m-4 rounded-lg border border-gray-300  '>
      <div className='flex justify-between p-6'>
        <h1 className='text-xl font-bold ml-4'>Users</h1>
        <button className='bg-blue-600  text-white rounded-md p-2 mr-5'>Add User</button>
      </div>
      
      <div className='overflow-x-auto'>
  
      <table className='w-full  border border-gray-300   '>
        <thead className=''>
          
          <tr className='bg-sky-100   shadow-gray-300 h-15 ' >
            <th className='text-left px-10'>User</th>
            <th className='text-left p-3' >ROLE</th>
            <th className='text-left px-2'>STATUS</th>
            <th className='text-left px-1'>LAST LOGIN</th>
            <th className='text-left px-1'>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
         {
          users.map((user, index) => (
            <tr key={index} className='h-20'>
              <td className='border-b border-gray-300 '>
                <div className='flex gap-4'>
                  <div className='bg-[var(--primaryColor-50)] rounded-full h-12 w-12 justify-center items-centerm ml-7  p-3 '>< User className='text-center '/></div>
                  <div>
                    <h1 className='font-bold text-left'>{user.name}</h1>
                    <h1>{user.email}</h1>
                  </div>
                </div>

              </td>
              <td className='border-b border-gray-300'>
                <div className= { `${
                user.role === 'Staff'? 'bg-[var(--primaryColor-50)]': 
                user.role === 'Manager'? 'bg-blue-300 text-blue-600':
                user.role === 'Admin'? 'bg-pink-50':''
              } w-18 h-9 rounded-xl p-1 text-center`}>
                  {user.role}
                </div>
                
              </td>
              <td className='border-b border-gray-300'>
                <div className={`${
                  user.status === 'Active'? 'bg-green-200 text-green-500':
                  user.status === 'Inactive'? 'bg-rose-100 text-red-800': ''
                } w-18 h-9 rounded-xl p-1 text-center`}>
                  {user.status}
                </div>
                

              </td>
              <td className='border-b border-gray-300'>{user.lastLogin}</td>
              <td className='border-b border-gray-300'>
                <button className='text-[var(--primaryColor-200)] mr-5 font-bold text-sm'>Edit</button>
                <button className='text-red-400 font-bold text-sm'>Delete</button></td>
              
            </tr>
          ))
         }
        </tbody>
        
      </table>
         </div>
    </div>
  )

 
};

export default UserTable;