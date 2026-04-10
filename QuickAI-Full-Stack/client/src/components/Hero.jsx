import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {

    const navigate = useNavigate()

  return (
    <div className='px-4 sm:px-20 xl:px-32 relative flex flex-col w-full items-center justify-center min-h-[110vh] bg-mesh overflow-hidden pt-20'>
        
        {/* Glowing floating orbs for background 3D effect */}
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow z-0"></div>
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-secondary/20 rounded-full blur-[120px] animate-pulse-glow z-0" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-[40%] right-[30%] w-40 h-40 bg-blue-500/15 rounded-full blur-[80px] animate-float z-0"></div>

        <div className='text-center mb-10 z-10 relative mt-24'>
            <div className='inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full glass-panel border border-primary/30 text-white/90 text-sm font-medium animate-float' style={{animationDuration: '4s'}}>
              <span className='w-2 h-2 rounded-full bg-primary animate-pulse'></span>
              Synth.ui Version 3.0 Live
            </div>
            <h1 className='text-5xl sm:text-6xl md:text-7xl 2xl:text-8xl font-extrabold mx-auto leading-[1.1] tracking-tight drop-shadow-xl'>
              Scalable multi-modal inference <br/> via <span className='text-gradient'>Unified API</span>
            </h1>
            <p className='mt-8 max-w-lg sm:max-w-2xl 2xl:max-w-3xl m-auto text-lg md:text-xl text-gray-400 font-light leading-relaxed'>
              A robust, enterprise-ready unified dashboard connecting you to high-performance AI models. Process text, synthesize images, and automate complex workflows with secure, low-latency infrastructure.
            </p>
        </div>

        <div className='flex flex-wrap justify-center gap-6 text-base max-sm:text-sm z-10'>
            <button onClick={()=> navigate('/ai')} className='bg-primary/90 glow-primary text-white font-semibold px-10 py-4 rounded-xl hover:-translate-y-2 hover:bg-primary hover:shadow-[0_0_50px_-10px_var(--color-primary)] active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 border border-primary/50'>
              Initialize Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
            </button>
        </div>
        
        {/* 3D Dashboard Mockup Element */}
        <div className='mt-20 w-full max-w-5xl mx-auto z-10 card-3d'>
            <div className='card-3d-inner glass-panel rounded-3xl w-full aspect-video border border-white/10 flex flex-col pt-4 px-4 bg-black/40 overflow-hidden relative shadow-2xl'>
               {/* Browser mock header */}
               <div className='flex items-center gap-2 mb-4 px-4'>
                 <div className='w-3 h-3 rounded-full bg-red-500/80'></div>
                 <div className='w-3 h-3 rounded-full bg-yellow-500/80'></div>
                 <div className='w-3 h-3 rounded-full bg-green-500/80'></div>
                 <div className='flex-1 ml-4 h-6 glass-panel rounded-md opacity-20'></div>
               </div>
               {/* Holographic scanning effect inside */}
               <div className='absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent z-0'></div>
               <div className='absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 animate-float' style={{animationDuration: '3s'}}></div>
               
               <div className="flex-1 bg-[#111118]/80 rounded-t-xl border border-white/5 border-b-0 flex items-center justify-center p-8">
                 <div className="w-full h-full border border-dashed border-white/10 rounded-lg flex items-center justify-center relative overflow-hidden group">
                     {/* 3D abstract sphere representation using CSS */}
                     <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-primary to-secondary blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-1000 animate-pulse-glow"></div>
                     <div className="absolute w-64 h-64 border border-white/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                     <div className="absolute w-56 h-56 border border-primary/30 rounded-full animate-[spin_7s_linear_infinite_reverse]"></div>
                     <span className="absolute font-bold text-white/50 tracking-widest uppercase mb-6">SynthOS Core Engine</span>
                     <div className="absolute flex flex-col gap-2 mt-12 text-xs font-mono text-primary/70">
                       <p>&gt; Initializing neural pathways...</p>
                       <p>&gt; Connection secure: 14ms latency</p>
                       <p>&gt; Models active: Gemini-2, SDXL, Fast-ViT</p>
                     </div>
                 </div>
               </div>
            </div>
        </div>
      
    </div>
  )
}

export default Hero
