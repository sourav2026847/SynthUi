import { Image, Sparkles, Copy, Download } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {

  const imageStyle = ['Realistic', 'Ghibli style', 'Anime style', 'Cartoon style', 'Fantasy style', 'Realistic style', '3D style', 'Portrait style']
    
      const [selectedStyle, setSelectedStyle] = useState('Realistic')
      const [input, setInput] = useState('')
      const [publish, setPublish] = useState(false)
      const [loading, setLoading] = useState(false)
      const [content, setContent] = useState('')

      const {getToken} = useAuth()
    
      const onSubmitHandler = async (e)=>{
        e.preventDefault();
        try {
          setLoading(true)

          const prompt = `Generate an image of ${input} in the style ${selectedStyle}`

          const { data } = await axios.post('/api/ai/generate-image', {prompt, publish}, {headers: {Authorization: `Bearer ${await getToken()}`}})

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
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00AD25]/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* left col */}
      <form onSubmit={onSubmitHandler} className='w-full md:w-1/2 p-6 glass-panel rounded-2xl border border-white/10 relative z-10 transition-all hover:bg-white/[0.04]'>
          <div className='flex items-center gap-3 mb-8 pb-4 border-b border-white/10'>
            <div className="w-10 h-10 rounded-lg bg-[#00AD25]/20 flex items-center justify-center border border-[#00AD25]/30 shadow-[0_0_15px_-3px_#00AD25]">
              <Sparkles className='w-5 text-[#04FF50]'/>
            </div>
            <h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400'>Vision Studio</h1>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Describe Your Image</label>
              <textarea onChange={(e)=>setInput(e.target.value)} value={input} rows={4} className='w-full p-4 outline-none text-white bg-black/40 rounded-xl border border-white/10 focus:border-[#00AD25] focus:ring-1 focus:ring-[#00AD25] focus:bg-black/60 transition-all placeholder-gray-600 shadow-inner resize-none' placeholder='A futuristic sprawling metropolis bathed in neon cyberpunk glow...' required/>
            </div>

            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Aesthetic Style</label>
              <div className='flex gap-3 flex-wrap'>
                {imageStyle.map((item)=>(
                  <span onClick={()=> setSelectedStyle(item)} 
                  className={`text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-all font-medium ${selectedStyle === item ? 'bg-[#00AD25] text-white shadow-[0_4px_15px_-3px_#00AD25] border border-[#00AD25]/50' : 'bg-black/30 text-gray-400 border border-white/10 hover:border-white/20 hover:text-white'}`} key={item}>{item}</span>
                ) )}
              </div>
            </div>
          </div>

          <div className='my-8 p-4 bg-black/30 rounded-xl border border-white/5 flex items-center gap-4'>
              <label className='relative cursor-pointer flex items-center'>
                <input type="checkbox" onChange={(e)=>setPublish(e.target.checked)} checked={publish} className='sr-only peer' />
                <div className='w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00AD25] shadow-inner'></div>
              </label>
              <p className='text-sm font-medium text-gray-300'>Make this image Public</p>
          </div>

          <button disabled={loading} className='w-full flex justify-center items-center gap-3 bg-gradient-to-r from-[#00AD25] to-[#04FF50] hover:shadow-[0_0_25px_-5px_#00AD25] text-white font-bold px-6 py-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed'>
            {loading ? <span className='w-5 h-5 rounded-full border-[3px] border-white/30 border-t-white animate-spin'></span> : <Image className='w-5'/>}
            {loading ? 'Rendering...' : 'Generate Image'}
          </button>
      </form>

      {/* Right col */}
      <div className='w-full md:w-1/2 p-6 glass-panel rounded-2xl flex flex-col border border-white/10 relative z-10 min-h-[500px] h-full'>

            <div className='flex items-center gap-3 mb-6 pb-4 border-b border-white/10'>
              <div className="w-10 h-10 rounded-lg bg-[#00AD25]/20 flex items-center justify-center border border-[#00AD25]/30">
                <Image className='w-5 h-5 text-[#00AD25]' />
              </div>
              <h1 className='text-xl font-bold text-white'>Output Canvas</h1>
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
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#00AD25]/20 text-gray-400 hover:text-[#00AD25] transition-all border border-transparent hover:border-[#00AD25]/30" title="Copy Image">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={async () => {
                    try {
                      const response = await fetch(content);
                      const blob = await response.blob();
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'synthui-generated.png';
                      a.click();
                      URL.revokeObjectURL(url);
                      toast.success('Downloaded Image!');
                    } catch(err){
                      toast.error('Download failed.');
                    }
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#00AD25]/20 text-gray-400 hover:text-[#00AD25] transition-all border border-transparent hover:border-[#00AD25]/30" title="Download Image">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
            )}
            <div className="hidden">
            </div>
            {
              !content ? (
                <div className='flex-1 flex justify-center items-center bg-black/20 rounded-xl border border-dashed border-white/10'>
                  <div className='text-sm flex flex-col items-center gap-4 text-gray-500'>
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
                      <Image className='w-8 h-8 text-gray-400' />
                    </div>
                    <p className="font-medium tracking-wide">Awaiting parameters...</p>
                  </div>
                </div>
              ) : (
                <div className='mt-3 h-full flex items-center justify-center rounded-xl overflow-hidden shadow-2xl relative group'>
                  <div className="absolute inset-0 bg-[#00AD25]/20 animate-pulse mix-blend-overlay pointer-events-none"></div>
                  <img src={content} alt="Generated UI" className='w-full h-auto max-h-full object-contain rounded-xl relative z-10 transition-transform duration-500 group-hover:scale-[1.03]'/>
                </div>
              )
            }
            
      </div>
    </div>
  )
}

export default GenerateImages
