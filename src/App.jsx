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
    
    const [theme, setTheme] = useState(
        // Initialize state from localStorage, defaulting to 'light'
        localStorage.getItem('theme') || 'light' 
    );

   
    useEffect(() => {
        const root = document.documentElement;

        if (theme === 'dark') {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]); // Dependency array ensures it runs on initial load and theme change

    return(
        // This class handles the app's overall background color based on the 'dark' class applied by useEffect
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