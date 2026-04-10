import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 w-full text-gray-400 mt-20 relative glass-panel border-t border-white/10 z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-primary/20 rounded-[100%] blur-[80px] -z-10 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row justify-between w-full gap-12 border-b border-white/10 pb-12">
            <div className="md:max-w-md">
                <img className="h-10 filter brightness-0 invert opacity-90" src={assets.logo} alt="logo"/>
                <p className="mt-8 text-sm leading-relaxed opacity-80">
                    Experience the next generation of artificial intelligence with Synth.ui. <br />Transform your workflow with immersive 3D tools, generative capabilities, and a premium creation suite designed for professionals.
                </p>
            </div>
            <div className="flex-1 flex items-start md:justify-end gap-16 md:gap-24">
                <div>
                    <h2 className="font-bold mb-6 text-white text-lg">Platform</h2>
                    <ul className="text-sm space-y-4">
                        <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Features</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Pricing</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Community</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Documentation</a></li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold text-white mb-6 text-lg">Stay Updated</h2>
                    <div className="text-sm space-y-4">
                        <p className="opacity-80">Early access drops and feature updates weekly.</p>
                        <div className="flex items-center gap-2 pt-2 relative">
                            <input className="bg-black/50 border border-white/20 placeholder-gray-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none w-full max-w-64 h-11 rounded-lg px-4 text-white transition-all shadow-inner" type="email" placeholder="Email address" />
                            <button className="bg-primary/90 hover:bg-primary shadow-lg shadow-primary/30 h-11 px-6 font-semibold text-white rounded-lg cursor-pointer transition-all hover:scale-105 active:scale-95">Join</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs opacity-60">
            <p>© 2026 Synth.ui Platform. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
        </div>
    </footer>
  )
}

export default Footer
