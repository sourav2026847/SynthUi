import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {useClerk, UserButton, useUser} from '@clerk/clerk-react'

const Navbar = () => {

    const navigate = useNavigate()
    const {user} = useUser()
    const { openSignIn } = useClerk()


  return (
    <div className='fixed top-0 z-50 w-full glass-panel border-b border-white/5 flex justify-between items-center py-4 px-4 sm:px-20 xl:px-32 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'>
      <div className='flex items-center gap-2 cursor-pointer group' onClick={()=> navigate('/')}>
        <img src={assets.logo} alt="logo" className='w-32 sm:w-40 filter brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity'/>
      </div>

      {
        user ? (
          <div className='glass-panel p-1 rounded-full border border-white/10'>
            <UserButton appearance={{elements: {avatarBox: "w-9 h-9 border border-white/20"}}}/> 
          </div>
        )
        : 
        (
          <button onClick={openSignIn} className='flex items-center gap-2 rounded-full text-sm font-semibold cursor-pointer bg-primary/90 hover:bg-primary shadow-[0_0_20px_-5px_var(--color-primary)] text-white px-8 py-2.5 transition-all hover:scale-105 active:scale-95'>
            Sign up / Login 
            <ArrowRight className='w-4 h-4'/> 
          </button>
        )
      }
      
    </div>
  )
}

export default Navbar
