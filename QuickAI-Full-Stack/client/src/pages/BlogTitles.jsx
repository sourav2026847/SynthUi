import { useAuth } from '@clerk/clerk-react';
import { Hash, Sparkles, Copy, Download } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'
import axios from 'axios'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BlogTitles = () => {

  const blogCategories = ['General',  'Technology', 'Business', 'Health', 'Lifestyle', 'Education', 'Travel', 'Food']
  
    const [selectedCategory, setSelectedCategory] = useState('General')
    const [input, setInput] = useState('')

    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const {getToken} = useAuth()
  
    const onSubmitHandler = async (e)=>{
      e.preventDefault();
      try {
         setLoading(true)
         const prompt = `Generate 5 catchy, high-converting blog titles for the topic/keyword "${input}". The style, tone, and audience should perfectly align with the "${selectedCategory}" category. Return the titles as a cleanly formatted markdown list.`

         const { data } = await axios.post('/api/ai/generate-blog-title', {prompt}, {headers: {Authorization: `Bearer ${await getToken()}`}})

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
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* left col */}
      <form onSubmit={onSubmitHandler} className='w-full md:w-1/2 p-6 glass-panel rounded-2xl border border-white/10 relative z-10 transition-all hover:bg-white/[0.04]'>
          <div className='flex items-center gap-3 mb-8 pb-4 border-b border-white/10'>
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_-3px_var(--color-primary)]">
              <Sparkles className='w-5 text-[#8E37EB]'/>
            </div>
            <h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400'>Title Synthesizer</h1>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Keyword</label>
              <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" className='w-full p-4 outline-none text-white bg-black/40 rounded-xl border border-white/10 focus:border-[#8E37EB] focus:ring-1 focus:ring-[#8E37EB] focus:bg-black/60 transition-all placeholder-gray-600 shadow-inner' placeholder='The future of artificial intelligence is...' required/>
            </div>

            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Category</label>
              <div className='flex gap-3 flex-wrap'>
                {blogCategories.map((item)=>(
                  <span onClick={()=> setSelectedCategory(item)} 
                  className={`text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-all font-medium ${selectedCategory === item ? 'bg-[#8E37EB] text-white shadow-[0_4px_15px_-3px_#8E37EB] border border-[#8E37EB]/50' : 'bg-black/30 text-gray-400 border border-white/10 hover:border-white/20 hover:text-white'}`} key={item}>{item}</span>
                ) )}
              </div>
            </div>
          </div>
          
          <button disabled={loading} className='w-full mt-10 flex justify-center items-center gap-3 bg-gradient-to-r from-[#C341F6] to-[#8E37EB] hover:shadow-[0_0_25px_-5px_#8E37EB] text-white font-bold px-6 py-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed'>
            {loading ? <span className='w-5 h-5 rounded-full border-[3px] border-white/30 border-t-white animate-spin'></span> : <Hash className='w-5'/>}
            {loading ? 'Synthesizing...' : 'Generate Titles'}
          </button>
      </form>

      {/* Right col */}
      <div className='w-full md:w-1/2 p-6 glass-panel rounded-2xl flex flex-col border border-white/10 relative z-10 min-h-[500px] h-full'>

            <div className='flex items-center gap-3 mb-6 pb-4 border-b border-white/10'>
              <div className="w-10 h-10 rounded-lg bg-[#8E37EB]/20 flex items-center justify-center border border-[#8E37EB]/30">
                <Hash className='w-5 h-5 text-[#8E37EB]' />
              </div>
              <h1 className='text-xl font-bold text-white'>Output Console</h1>
            </div>

            {content && (
                <div className="flex items-center gap-2 mb-4 absolute right-10 top-10 z-20">
                  <button onClick={() => {
                    navigator.clipboard.writeText(content);
                    toast.success('Copied to clipboard!');
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#8E37EB]/20 text-gray-400 hover:text-[#8E37EB] transition-all border border-transparent hover:border-[#8E37EB]/30" title="Copy content">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={() => {
                    const blob = new Blob([content], { type: 'text/markdown' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'synthui-titles.md';
                    a.click();
                    URL.revokeObjectURL(url);
                    toast.success('Downloaded as Markdown!');
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#8E37EB]/20 text-gray-400 hover:text-[#8E37EB] transition-all border border-transparent hover:border-[#8E37EB]/30" title="Download Markdown">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
            )}
            {
              !content ? (
                <div className='flex-1 flex justify-center items-center bg-black/20 rounded-xl border border-dashed border-white/10'>
                  <div className='text-sm flex flex-col items-center gap-4 text-gray-500'>
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
                      <Hash className='w-8 h-8 text-gray-400' />
                    </div>
                    <p className="font-medium tracking-wide">Awaiting parameters...</p>
                  </div>
                </div>
              ) : (
                <div className='flex-1 p-6 h-full overflow-y-auto text-base text-gray-300 bg-black/30 rounded-xl border border-white/5 shadow-inner custom-scrollbar relative'>
                  <div className='reset-tw max-w-none prose prose-invert prose-p:leading-relaxed prose-headings:text-white prose-a:text-[#8E37EB]'>
                    <Markdown>{content}</Markdown>
                  </div>
                </div>
              )
            }
            
      </div>
    </div>
  )
}

export default BlogTitles
