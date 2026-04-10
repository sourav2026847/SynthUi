import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import {SignIn, useUser } from '@clerk/clerk-react'

const Layout = () => {

  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const {user} = useUser()

  return user ? (
    <div className='flex flex-col items-start justify-start h-screen bg-[#05050a] text-slate-200'>

      <nav className='w-full px-8 min-h-16 flex items-center justify-between border-b border-white/10 glass-panel z-10'>
        <img className='cursor-pointer w-32 sm:w-40 filter brightness-0 invert opacity-90' src={assets.logo} alt="" onClick={()=>navigate('/')} />
        {
          sidebar ? <X onClick={()=> setSidebar(false)} className='w-6 h-6 text-gray-400 sm:hidden'/>
          : <Menu onClick={()=> setSidebar(true)} className='w-6 h-6 text-gray-400 sm:hidden'/>
        }
      </nav>
      <div className='flex-1 w-full flex h-[calc(100vh-64px)] overflow-hidden relative'>
          {/* Background glow for Dashboard */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
          
          <Sidebar sidebar={sidebar} setSidebar={setSidebar}/>
          <div className='flex-1 bg-transparent relative z-10 overflow-y-auto'>
            <Outlet />
          </div>
      </div>
      
      
    </div>
  ) : (
    <div className='flex items-center justify-center h-screen'>
      <SignIn />
    </div>
  )
}

export default Layout
