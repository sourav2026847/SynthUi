import { Eraser, Sparkles, Copy, Download } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveBackground = () => {

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const {getToken} = useAuth()
    
  const onSubmitHandler = async (e)=>{
        e.preventDefault();
        try {
          setLoading(true)

          const formData = new FormData()
          formData.append('image', input)

          const { data } = await axios.post('/api/ai/remove-image-background',formData, {headers: {Authorization: `Bearer ${await getToken()}`}})

         if (data.success) {
          setContent(data.content)
         }else{
          toast.error(data.message)
         }
        } catch (error) {
          toast.error(error.message)
        }
        setLoading(false)
      }

  return (
    <div className='h-full overflow-y-scroll p-6 flex flex-col md:flex-row items-start gap-6 text-slate-200 relative'>
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#FF4938]/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* left col */}
      <form onSubmit={onSubmitHandler} className='w-full md:w-1/2 p-6 glass-panel rounded-2xl border border-white/10 relative z-10 transition-all hover:bg-white/[0.04]'>
          <div className='flex items-center gap-3 mb-8 pb-4 border-b border-white/10'>
            <div className="w-10 h-10 rounded-lg bg-[#FF4938]/20 flex items-center justify-center border border-[#FF4938]/30 shadow-[0_0_15px_-3px_#FF4938]">
              <Sparkles className='w-5 text-[#FF4938]'/>
            </div>
            <h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400'>Background Removal</h1>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Upload Image</label>
              <div className="relative">
                <input onChange={(e)=>setInput(e.target.files[0])} type="file" accept='image/*' className='w-full p-4 outline-none text-white bg-black/40 rounded-xl border border-white/10 focus:border-[#FF4938] focus:ring-1 focus:ring-[#FF4938] focus:bg-black/60 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#FF4938]/20 file:text-[#FF4938] hover:file:bg-[#FF4938]/30 shadow-inner' required/>
              </div>
              <p className='text-xs text-gray-500 font-medium mt-2 ml-1'>Supports JPG, PNG, and other standard formats.</p>
            </div>
          </div>
          
          <button disabled={loading} className='w-full mt-10 flex justify-center items-center gap-3 bg-gradient-to-r from-[#F6AB41] to-[#FF4938] hover:shadow-[0_0_25px_-5px_#FF4938] text-white font-bold px-6 py-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed'>
            {loading ? <span className='w-5 h-5 rounded-full border-[3px] border-white/30 border-t-white animate-spin'></span> : <Eraser className='w-5'/>}
            {loading ? 'Processing...' : 'Remove Background'}
          </button>
      </form>

      {/* Right col */}
      <div className='w-full md:w-1/2 p-6 glass-panel rounded-2xl flex flex-col border border-white/10 relative z-10 min-h-[500px] h-full'>

            <div className='flex items-center gap-3 mb-6 pb-4 border-b border-white/10'>
              <div className="w-10 h-10 rounded-lg bg-[#FF4938]/20 flex items-center justify-center border border-[#FF4938]/30">
                <Eraser className='w-5 h-5 text-[#FF4938]' />
              </div>
              <h1 className='text-xl font-bold text-white'>Processed Output</h1>
            </div>

            {content && (
                <div className="flex items-center gap-2 mb-4 absolute right-10 top-10 z-20">
                  <button onClick={async () => {
                    try {
                      const response = await fetch(content);
                      const blob = await response.blob();
                      const item = new ClipboardItem({ [blob.type]: blob });
                      await navigator.clipboard.write([item]);
                      toast.success('Image copied to clipboard!');
                    } catch(err){
                      toast.error('Failed to copy image. Try downloading.');
                    }
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#FF4938]/20 text-gray-400 hover:text-[#FF4938] transition-all border border-transparent hover:border-[#FF4938]/30" title="Copy Image">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={async () => {
                    try {
                      const response = await fetch(content);
                      const blob = await response.blob();
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'synthui-bg-removed.png';
                      a.click();
                      URL.revokeObjectURL(url);
                      toast.success('Downloaded Image!');
                    } catch(err){
                      toast.error('Download failed.');
                    }
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#FF4938]/20 text-gray-400 hover:text-[#FF4938] transition-all border border-transparent hover:border-[#FF4938]/30" title="Download Image">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
            )}
            <div className="hidden">
            </div>

            {
              !content ?
              (
                <div className='flex-1 flex justify-center items-center bg-black/20 rounded-xl border border-dashed border-white/10'>
                  <div className='text-sm flex flex-col items-center gap-4 text-gray-500'>
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
                      <Eraser className='w-8 h-8 text-gray-400' />
                    </div>
                    <p className="font-medium tracking-wide">Awaiting media input...</p>
                  </div>
                </div>
              ) :
              (
                <div className='flex-1 flex items-center justify-center rounded-xl overflow-hidden shadow-2xl relative bg-black/40 border border-white/5'>
                  {/* Checkerboard pattern for transparent images */}
                  <div className="absolute inset-0 z-0" style={{ backgroundImage: 'linear-gradient(45deg, #1a1a24 25%, transparent 25%), linear-gradient(-45deg, #1a1a24 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a1a24 75%), linear-gradient(-45deg, transparent 75%, #1a1a24 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }}></div>
                  <img src={content} alt="Processed UI" className='w-full h-auto max-h-full object-contain relative z-10'/>
                </div>
              )
            }
            
      </div>
    </div>
  )
}

export default RemoveBackground
