import React from 'react'
import {PricingTable} from '@clerk/clerk-react'

const Plan = () => {
  return (
    <div className='max-w-4xl mx-auto z-20 my-32 relative'>
      
      {/* Glow effect behind pricing */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className='text-center mb-16'>
        <div className='inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-medium'>
            Infrastructure Tiers
        </div>
        <h2 className='text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 drop-shadow-md mb-6'>Scalable Compute Pricing</h2>
        <p className='text-gray-400 max-w-lg mx-auto text-lg'>Choose an allocation that fits your system's load. From shared exploratory instances to dedicated, secure inference clusters.</p>
      </div>

      <div className='mt-14 max-sm:mx-4 p-4 md:p-8 rounded-3xl glass-panel relative overflow-visible card-3d'>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-bl from-primary to-secondary rounded-full blur-2xl opacity-50 animate-pulse"></div>
        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-secondary to-blue-500 rounded-full blur-2xl opacity-50 animate-pulse" style={{animationDelay: '1s'}}></div>
        
        <div className="relative z-10 card-3d-inner bg-black/40 rounded-2xl overflow-hidden shadow-2xl border border-white/5">
          <PricingTable />
        </div>
      </div>

    </div>
  )
}

export default Plan
