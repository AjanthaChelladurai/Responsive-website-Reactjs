 useEffect(()=>{
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
  },[])

  useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem('theme',theme)
}, [theme]);

  


import React, {useState,useEffect} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'


const App = () => {
  const [theme,setTheme]=useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
return(
    <div className="bg-white dark:bg-black min-h-screen relative">
      <Toaster
      position="top-center"
      toastOptions={{
      success: {
      style: { background: "#10B981", color: "white" }
       },
      error: {
      style: { background: "#EF4444", color: "white" }
    }
    }}/>
       <Navbar theme={theme} setTheme={setTheme}/>
       <Hero/>
      <TrustedBy/>
      <Services/>
      <OurWork/>
      <Teams/>
      <ContactUs/>
      <Footer theme={theme}/>
    </div>
  )
}
export default App;







import React, { useState } from 'react'
import assets from '../assets/assets'

const Navbar = ({ theme, setTheme }) => {
  const [sidebaropen, setSidebaropen] = useState(false)

  return (
    <div className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-2 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70">
      {/* Logo */}
      <img
        src={theme === 'dark' ? assets.logo_dark : assets.logo}
        className="w-32 sm:w-40"
        alt="Logo"
      />

      {/* Sidebar / Menu Links */}
      <div
        className={`text-gray-700 dark:text-white sm:text-sm ${
          !sidebaropen
            ? 'max-sm:w-0 overflow-hidden'
            : 'max-sm:w-60 max-sm:pl-10'
        } max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}
      >
        <img
          src={assets.close_icon}
          alt="close"
          className="w-5 absolute right-4 top-4 sm:hidden cursor-pointer"
          onClick={() => setSidebaropen(false)}
        />
        <a onClick={()=>setSidebaropen(false)} href="#" className="sm:hover:border-b">
          Home
        </a>
        <a onClick={()=>setSidebaropen(false)}href="#services" className="sm:hover:border-b">
          Services
        </a>
        <a onClick={()=>setSidebaropen(false)}href="#our-work" className="sm:hover:border-b">
          Our Work
        </a>
        <a onClick={()=>setSidebaropen(false)}href="#contact-us" className="sm:hover:border-b">
          Contact Us
        </a>
      </div>

      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="p-2 rounded-full bg-gray-300 dark:bg-gray-700"
      >
      {theme === "light" ? "🌙" : "🌞"}
      </button>
        
        <img
          src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon}
          alt="menu"
          onClick={() => setSidebaropen(true)}
          className="w-8 sm:hidden cursor-pointer"
        />
        <a
          href="#contact-us"
          className="text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all"
        >
          Connect <img src={assets.arrow_icon} width={14} alt="arrow" />
        </a>
      </div>
    
  )
}



