import React, { useEffect, useState } from 'react'
import { assets } from "../assets/assets"

const Navbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    // Add scroll effect for navbar
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (showMobileMenu) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [showMobileMenu])

    return (
        <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}>
            <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32'>
                <img src={assets.logo} alt="Logo" className='h-8 w-auto' />
                
                {/* Desktop Navigation */}
                <ul className='hidden md:flex gap-8'>
                    {['Home', 'About', 'Projects', 'Testimonials'].map((item) => (
                        <a 
                            key={item}
                            href={`#${item}`} 
                            className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                                isScrolled 
                                    ? 'text-gray-700 hover:text-blue-600' 
                                    : 'text-white hover:text-blue-200'
                            } font-medium`}
                        >
                            {item}
                        </a>
                    ))}
                </ul>
                
                <button className={`hidden md:block px-6 py-2.5 rounded-full font-medium transition-all duration-200 border ${
                    isScrolled 
                        ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700' 
                        : 'bg-white/10 text-white border-white/30 hover:bg-white hover:text-gray-900 backdrop-blur-sm'
                }`}>
                    Get Started
                </button>
                
                {/* Mobile Menu Button */}
                <button 
                    onClick={() => setShowMobileMenu(true)}
                    className={`md:hidden p-2 rounded-lg transition-all ${
                        isScrolled ? 'bg-gray-100' : 'bg-white/10 backdrop-blur-sm'
                    }`}
                >
                    <img 
                        src={assets.menu_icon} 
                        className={`w-6 h-6 ${isScrolled ? 'filter invert-0' : 'filter invert'}`} 
                        alt="Menu" 
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
                showMobileMenu ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}>
                {/* Backdrop */}
                <div 
                    className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                        showMobileMenu ? 'opacity-50' : 'opacity-0'
                    }`}
                    onClick={() => setShowMobileMenu(false)}
                />
                
                {/* Menu Content */}
                <div className={`absolute top-0 right-0 h-full w-80 max-w-full bg-white transform transition-transform duration-300 ${
                    showMobileMenu ? 'translate-x-0' : 'translate-x-full'
                }`}>
                    <div className='flex justify-between items-center p-6 border-b'>
                        <img src={assets.logo} alt="Logo" className='h-7 w-auto' />
                        <button 
                            onClick={() => setShowMobileMenu(false)}
                            className='p-2 hover:bg-gray-100 rounded-lg transition-colors'
                        >
                            <img src={assets.cross_icon} className='w-5 h-5' alt="Close" />
                        </button>
                    </div>
                    
                    <ul className='flex flex-col p-6 gap-1'>
                        {['Home', 'About', 'Projects', 'Testimonials'].map((item) => (
                            <a 
                                key={item}
                                onClick={() => setShowMobileMenu(false)}
                                href={`#${item}`} 
                                className='px-4 py-3 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium'
                            >
                                {item}
                            </a>
                        ))}
                    </ul>
                    
                    <div className='absolute bottom-0 left-0 right-0 p-6 border-t'>
                        <button className='w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors'>
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar