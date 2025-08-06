import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header/Header';
import SiderBar from './SiderBar/SiderBar';


export default function userDashboard() {
  return (
    <div>
        <Header />
        <SiderBar />
        {/* content */}
        <div className='flex  p-6'>
           <Outlet />
         
        </div>

    </div>
  )
}
