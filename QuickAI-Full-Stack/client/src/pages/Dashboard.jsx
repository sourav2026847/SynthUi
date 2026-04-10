import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets'
import { Gem, Sparkles } from 'lucide-react'
import { Protect, useAuth } from '@clerk/clerk-react'
import CreationItem from '../components/CreationItem'
import axios from 'axios'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Dashboard = () => {
 
  const [creations, setCreations] = useState([])
  const [loading, setLoading] = useState(true)
  const { getToken } = useAuth()

  const getDashboardData = async ()=>{
    try {
      const { data } = await axios.get('/api/user/get-user-creations', {
        headers : {Authorization: `Bearer ${await getToken()}`}
      })

      if (data.success) {
        setCreations(data.creations)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  useEffect(()=>{
    getDashboardData()
  }, [])

  return (
    <div className='h-full overflow-y-scroll p-6 text-slate-200 relative'>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className='flex justify-start gap-6 flex-wrap relative z-10'>
        {/* Total Creations Card  */}
        <div className='flex justify-between items-center w-80 p-6 glass-panel rounded-2xl border border-white/5 card-3d'>
          <div className='card-3d-inner w-full flex justify-between items-center'>
            <div className='text-slate-300'>
              <p className='text-sm font-medium tracking-wide opacity-80'>Total Creations</p>
              <h2 className='text-3xl font-bold mt-1 text-white'>{creations.length}</h2>
            </div>
            <div className='w-14 h-14 rounded-xl bg-gradient-to-br from-[#3588F2]/20 to-[#0BB0D7]/20 border border-[#3588F2]/30 text-white flex justify-center items-center shadow-[0_0_20px_-5px_#3588F2]'>
               <Sparkles className='w-7 text-[#0BB0D7] drop-shadow-lg' />
            </div>
          </div>
        </div>

        {/* Active Plan Card  */}
        <div className='flex justify-between items-center w-80 p-6 glass-panel rounded-2xl border border-white/5 card-3d'>
          <div className='card-3d-inner w-full flex justify-between items-center'>
            <div className='text-slate-300'>
              <p className='text-sm font-medium tracking-wide opacity-80'>Active Plan</p>
              <h2 className='text-2xl font-bold mt-1 text-white'>
                <Protect plan='premium' fallback="Free">Premium</Protect>
              </h2>
            </div>
            <div className='w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF61C5]/20 to-[#9E53EE]/20 border border-[#FF61C5]/30 text-white flex justify-center items-center shadow-[0_0_20px_-5px_#FF61C5]'>
              <Gem className='w-7 text-[#FF61C5] drop-shadow-lg' />
            </div>
          </div>
        </div>

      </div>

    {
      loading ? 
      (
        <div className='flex justify-center items-center h-[50vh] relative z-10'>
          <div className='animate-spin rounded-full h-12 w-12 border-[3px] border-primary border-t-transparent shadow-[0_0_15px_var(--color-primary)]'></div>
        </div>
      )
      :
      (
        <div className='space-y-4 mt-12 relative z-10'>
          <h3 className='text-lg font-semibold text-white mb-6 tracking-wide'>Recent Activity Overview</h3>
          {
            creations.length === 0 ? (
              <div className="glass-panel p-10 rounded-2xl text-center border border-white/5">
                 <p className="text-gray-500">No creations yet. Start synthesizing content from the menu.</p>
              </div>
            ) : creations.map((item)=> <CreationItem key={item.id} item={item}/>)
          }
        </div>
      )
    }
    

    </div>
  )
}

export default Dashboard
