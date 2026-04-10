import { FileText, Sparkles, Copy, Download } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const ReviewResume = () => {

    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const {getToken} = useAuth()
      
    const onSubmitHandler = async (e)=>{
          e.preventDefault();
          try {
            setLoading(true)

              const formData = new FormData()
              formData.append('resume', input)

              const { data } = await axios.post('/api/ai/resume-review',formData, {headers: {Authorization: `Bearer ${await getToken()}`}})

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
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00DA83]/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* left col */}
      <form onSubmit={onSubmitHandler} className='w-full md:w-1/2 p-6 glass-panel rounded-2xl border border-white/10 relative z-10 transition-all hover:bg-white/[0.04]'>
          <div className='flex items-center gap-3 mb-8 pb-4 border-b border-white/10'>
            <div className="w-10 h-10 rounded-lg bg-[#00DA83]/20 flex items-center justify-center border border-[#00DA83]/30 shadow-[0_0_15px_-3px_#00DA83]">
              <Sparkles className='w-5 text-[#00DA83]'/>
            </div>
            <h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400'>Resume Analyzer</h1>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className='text-sm font-semibold text-gray-300 block mb-3'>Upload Resume</label>
              <div className="relative">
                <input onChange={(e)=>setInput(e.target.files[0])} type="file" accept='application/pdf' className='w-full p-4 outline-none text-white bg-black/40 rounded-xl border border-white/10 focus:border-[#00DA83] focus:ring-1 focus:ring-[#00DA83] focus:bg-black/60 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#00DA83]/20 file:text-[#00DA83] hover:file:bg-[#00DA83]/30 shadow-inner' required/>
              </div>
              <p className='text-xs text-gray-500 font-medium mt-2 ml-1'>Supports PDF format only.</p>
            </div>
          </div>
          
          <button disabled={loading} className='w-full mt-10 flex justify-center items-center gap-3 bg-gradient-to-r from-[#00DA83] to-[#009BB3] hover:shadow-[0_0_25px_-5px_#00DA83] text-white font-bold px-6 py-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed'>
            {loading ? <span className='w-5 h-5 rounded-full border-[3px] border-white/30 border-t-white animate-spin'></span> : <FileText className='w-5'/>}
            {loading ? 'Analyzing...' : 'Review Resume'}
          </button>
      </form>

      {/* Right col */}
      <div className='w-full md:w-1/2 p-6 glass-panel rounded-2xl flex flex-col border border-white/10 relative z-10 min-h-[500px] h-full'>

            <div className='flex items-center gap-3 mb-6 pb-4 border-b border-white/10'>
              <div className="w-10 h-10 rounded-lg bg-[#009BB3]/20 flex items-center justify-center border border-[#009BB3]/30">
                <FileText className='w-5 h-5 text-[#009BB3]' />
              </div>
              <h1 className='text-xl font-bold text-white'>Analysis Output</h1>
            </div>

            {content && (
                <div className="flex items-center gap-2 mb-4 absolute right-10 top-10 z-20">
                  <button onClick={() => {
                    navigator.clipboard.writeText(content);
                    toast.success('Copied to clipboard!');
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#009BB3]/20 text-gray-400 hover:text-[#009BB3] transition-all border border-transparent hover:border-[#009BB3]/30" title="Copy content">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={() => {
                    const blob = new Blob([content], { type: 'text/markdown' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'synthui-resume-analysis.md';
                    a.click();
                    URL.revokeObjectURL(url);
                    toast.success('Downloaded as Markdown!');
                  }} className="p-2 rounded-lg bg-white/5 hover:bg-[#009BB3]/20 text-gray-400 hover:text-[#009BB3] transition-all border border-transparent hover:border-[#009BB3]/30" title="Download Markdown">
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
                      <FileText className='w-8 h-8 text-gray-400' />
                    </div>
                    <p className="font-medium tracking-wide">Awaiting document input...</p>
                  </div>
                </div>
              ) :
              (
                <div className='flex-1 p-6 h-full overflow-y-auto text-base text-gray-300 bg-black/30 rounded-xl border border-white/5 shadow-inner custom-scrollbar relative'>
                  <div className='reset-tw max-w-none prose prose-invert prose-p:leading-relaxed prose-headings:text-white prose-a:text-[#00DA83]'>
                    <Markdown>{content}</Markdown>
                  </div>
                </div>
              )
            }
            
      </div>
    </div>
  )
}

export default ReviewResume
