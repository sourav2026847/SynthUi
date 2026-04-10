import React from 'react'
import { AiToolsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'

const AiTools = () => {

    const navigate = useNavigate()
    const {user} = useUser()

  return (
    <div className='px-4 sm:px-20 xl:px-32 my-32 relative z-10'>
      
      {/* Background accents */}
      <div className="absolute left-0 top-1/3 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className='text-center mb-16'>
        <div className='inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-secondary/30 text-secondary text-sm font-medium'>
            Architecture APIs
        </div>
        <h2 className='text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 drop-shadow-md mb-6'>Core Intelligence Services</h2>
        <p className='text-gray-400 max-w-2xl mx-auto text-lg'>Build reliable intelligence integrations. Our pipelines abstract complex prompt engineering, embedding indexing, and scaling challenges completely.</p>
      </div>

      <div className='flex flex-wrap gap-8 justify-center mt-12'>
        {AiToolsData.map((tool, index)=>(
            <div key={index} className='card-3d group cursor-pointer w-full sm:w-[calc(50%-2rem)] lg:w-[calc(33%-2rem)] max-w-sm' onClick={()=> user && navigate(tool.path)}>
              <div className='card-3d-inner h-full p-8 rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent relative overflow-hidden'>
                {/* Hover gradient effect inside card */}
                <div className='absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                
                {/* Glowing border effect */}
                <div className='absolute -inset-0.5 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-500 -z-10' style={{backgroundImage: `linear-gradient(to bottom right, ${tool.bg.from}, ${tool.bg.to})`}}></div>
                
                <div className='relative z-10'>
                  <div className='w-14 h-14 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300' style={{background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})`}}>
                    <tool.Icon className='w-7 h-7 text-white drop-shadow-md'/>
                  </div>
                  <h3 className='mt-8 mb-3 text-xl font-bold text-white group-hover:text-primary transition-colors'>{tool.title}</h3>
                  <p className='text-gray-400 text-sm leading-relaxed'>{tool.description}</p>
                </div>
                
                {/* Next arrow indicating action */}
                <div className='absolute bottom-8 right-8 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300'>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default AiTools
