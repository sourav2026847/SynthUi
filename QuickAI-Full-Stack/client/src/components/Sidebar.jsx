import { Protect, useClerk, useUser } from '@clerk/clerk-react'
import { Eraser, FileText, Hash, House, Image, LogOut, Scissors, SquarePen, Users } from 'lucide-react';
import React from 'react'
import { NavLink } from 'react-router-dom';

const navItems = [
    {to: '/ai', label: 'Dashboard', Icon: House},
    {to: '/ai/write-article', label: 'Write Article', Icon: SquarePen},
    {to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash},
    {to: '/ai/generate-images', label: 'Generate Images', Icon: Image},
    {to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser},
    {to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors},
    {to: '/ai/review-resume', label: 'Review Resume', Icon: FileText},
    {to: '/ai/community', label: 'Community', Icon: Users},
]

const Sidebar = ({ sidebar, setSidebar }) => {

    const {user} = useUser();
    const {signOut, openUserProfile} = useClerk()

  return (
    <div className={`w-64 bg-black/40 border-r border-white/5 flex flex-col justify-between items-center max-sm:absolute top-16 bottom-0 ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'} transition-all duration-300 ease-in-out glass-panel z-20`}>
      <div className='my-8 w-full'>
        <div className="relative w-14 h-14 mx-auto mb-3">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur-sm opacity-50"></div>
          <img src={user.imageUrl} alt="User avatar" className='w-full h-full rounded-full relative z-10 border border-white/20'/>
        </div>
        <h1 className='mt-2 text-center text-white font-medium'>{user.fullName}</h1>
        <div className='px-6 mt-8 text-sm text-gray-400 font-medium space-y-1'>
            {navItems.map(({to, label, Icon})=>(
                <NavLink key={to} to={to} end={to === '/ai'} onClick={()=> setSidebar(false)} className={({isActive})=> `px-4 py-3 flex items-center gap-3 rounded-lg transition-all ${isActive ? 'bg-gradient-to-r from-primary/80 to-secondary/80 text-white shadow-[0_0_15px_-3px_var(--color-primary)]' : 'hover:bg-white/5 hover:text-white'}`}>
                    {({ isActive })=>(
                        <>
                        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}` } strokeWidth={isActive ? 2.5 : 2} />
                        {label}
                        </>
                    )}
                </NavLink>
            ))}
        </div>
      </div>

      <div className='w-full border-t border-white/5 p-5 px-7 flex items-center justify-between bg-black/20'>
            <div onClick={openUserProfile} className='flex gap-3 items-center cursor-pointer group'>
                <img src={user.imageUrl} className='w-9 rounded-full border border-white/10 group-hover:border-primary/50 transition-colors' alt="" />
                <div>
                    <h1 className='text-sm font-medium text-white group-hover:text-primary transition-colors'>{user.fullName}</h1>
                    <p className='text-xs text-secondary/80 mt-0.5'>
                        <Protect plan='premium' fallback="Free">Premium</Protect> Plan
                    </p>
                </div>
            </div>
            <div className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={signOut}>
                <LogOut className='w-5 h-5 text-gray-400 hover:text-red-400 transition-colors'/>
            </div>
      </div>
    </div>
  )
}

export default Sidebar
