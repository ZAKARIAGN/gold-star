import React from 'react'
import SideBarAdmin from '../Components/navbar&sidebar/SideBarAdmin'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div className='h-screen bg-gray-100 flex'>
        <SideBarAdmin/>
        <div className='flex-1 ml-0 overflow-y-auto p-5 bg-[var(--mainBg)] text-white'>
            <Outlet/>
        </div>
    </div>
  )
}

export default AdminLayout