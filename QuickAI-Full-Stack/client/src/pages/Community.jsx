import { useAuth, useUser } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'
import { dummyPublishedCreationData } from '../assets/assets'
import { Heart } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Community = () => {

  const [creations, setCreations] = useState([])
  const {user} = useUser()
  const [loading, setLoading] = useState(true)
  const { getToken } = useAuth()

  const fetchCreations = async ()=>{
    try {
      const {data} = await axios.get('/api/user/get-published-creations', {
        headers : {Authorization: `Bearer ${await getToken()}`}
      })
      if (data.success){
        setCreations(data.creations)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  const imageLikeToggle = async (id)=>{
    try {
      const {data} = await axios.post('/api/user/toggle-like-creation', {id}, {
        headers : {Authorization: `Bearer ${await getToken()}`}
      })

      if (data.success){
        toast.success(data.message)
        await fetchCreations()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(user){
      fetchCreations()
    }
  },[user])

  return !loading ? (
    <div className='flex-1 h-full flex flex-col gap-6 p-6 text-slate-200 relative'>
      {/* Decorative glow */}
      <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0 translate-x-1/2"></div>
      
      <div className='flex items-center gap-3 relative z-10'>
        <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center border border-pink-500/30 shadow-[0_0_15px_-3px_rgb(236,72,153)]">
           <Heart className='w-5 text-pink-500'/>
        </div>
        <h1 className='text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 tracking-wide'>Community Gallery</h1>
      </div>

      <div className='glass-panel h-full w-full rounded-2xl overflow-y-scroll border border-white/5 p-4 custom-scrollbar relative z-10 custom-scroll shadow-2xl'>
        {creations.length === 0 ? (
           <div className="flex justify-center items-center h-full text-gray-500 flex-col gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                 <Heart className='w-8 h-8 text-gray-600' />
              </div>
              <p>No creations published to the community yet.</p>
           </div>
        ) : creations.map((creation, index)=> (
          <div key={index} className='relative group inline-block p-3 w-full sm:max-w-1/2 lg:max-w-1/3 xl:max-w-1/4 transition-transform duration-300'>
            <div className="rounded-xl overflow-hidden shadow-lg border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all bg-black/40 h-full">
              <img src={creation.content} alt="" className='w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500'/>

              <div className='absolute bottom-3 top-3 right-3 left-3 flex gap-2 items-end justify-end group-hover:justify-between p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                <p className='text-sm hidden group-hover:line-clamp-2 max-w-[80%] drop-shadow-md'>{creation.prompt}</p>
                <div className='flex gap-1.5 items-center glass-panel px-3 py-1.5 rounded-full border border-white/20 shadow-xl'>
                  <p className="font-semibold text-sm">{creation.likes.length}</p>
                  <Heart onClick={()=> imageLikeToggle(creation.id)} className={`w-4 h-4 cursor-pointer transition-transform hover:scale-125 ${creation.likes.includes(user.id) ? 'fill-pink-500 text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]' : 'text-white'}`}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className='flex justify-center items-center h-[50vh]'>
      <div className='animate-spin rounded-full h-12 w-12 border-[3px] border-primary border-t-transparent shadow-[0_0_15px_var(--color-primary)]'></div>
    </div>
  )
}

export default Community
