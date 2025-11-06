import React from 'react'
import Navbar from './Navbar'
import { motion } from "framer-motion"

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center bg-no-repeat
    flex items-center w-full overflow-hidden relative' 
    style={{ backgroundImage: "url('/header_img.png')" }} id='Header'>
      
      {/* Gradient Overlay */}
      <div className='absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/10'></div>
      
      <Navbar/>
      
      <motion.div 
        initial={{ opacity: 0, y: 80 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 
        text-white relative z-10'
      >
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-4xl sm:text-5xl md:text-7xl lg:text-[82px] inline-block 
          max-w-4xl font-bold pt-20 leading-tight md:leading-[1.1]'
        >
          These are the homes that fit your <span className='text-blue-200'>dreams</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mt-8 md:mt-12 leading-relaxed'
        >
          Discover exceptional properties crafted to match your vision and elevate your lifestyle
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='flex flex-col sm:flex-row gap-4 justify-center items-center mt-12 md:mt-16'
        >
          <a 
            href="#Projects" 
            className='border-2 border-white/80 text-white px-8 py-4 rounded-full 
            font-medium hover:bg-white hover:text-gray-900 transition-all duration-300 
            hover:scale-105 backdrop-blur-sm min-w-[160px] text-center'
          >
            View Projects
          </a>
          <a 
            href="#Contact" 
            className='bg-blue-600 text-white px-8 py-4 rounded-full font-medium 
            hover:bg-blue-700 transition-all duration-300 hover:scale-105 
            shadow-lg hover:shadow-blue-600/25 min-w-[160px] text-center'
          >
            Contact Us
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className='absolute bottom-8 left-1/2 transform -translate-x-1/2'
        >
          <div className='w-6 h-10 border-2 border-white/60 rounded-full flex justify-center'>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className='w-1 h-3 bg-white/60 rounded-full mt-2'
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Header