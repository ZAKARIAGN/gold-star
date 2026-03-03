import React from 'react'
import NavBarClient from '../Components/navbar&sidebar/NavBarClient'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'

const UserLayout = () => {
  return (
    <div className='h-screen bg-gray-100 relative'>
        <NavBarClient/>
        <div className='flex-1 ml-0 overflow-y-auto p-5 bg-[var(--mainBg)] text-white'>
            <Outlet/>
        </div>
        <Footer/>

    </div>
  )
}

export default UserLayout