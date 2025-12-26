import React from 'react'
import { motion } from 'framer-motion';
import { ArrowUpRight } from "lucide-react";
const ADHD = () => {
  return (
    <>
    <div className='ml-3 mr-2 lg:ml-10 mb-20'>
    <div className='text-2xl sm:text-3xl lg:text-5xl font-medium mt-25'>
      <h1><motion.span initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.2}} viewport={{once:false}} className='block'>From ADHD to Autoimmunity</motion.span>
      <motion.span initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.4}} viewport={{once:false}} className='block'>We help you make sense of </motion.span>
      <motion.span initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.6}} viewport={{once:false}} className='block'>happening and what to do next.</motion.span> 
      </h1>
      </div>
      <div className='mt-15'>
       <button className="flex w-full sm:w-fit items-center justify-between gap-6 rounded-full bg-black text-white font-medium hover:bg-black/90 transition">
        <div className="px-6 py-3">
          <span className="text-sm">
            Full List (Upcoming)
          </span>
        </div>
        <div className="p-1">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
            <ArrowUpRight size={18} strokeWidth={2} />
          </span>
        </div>
       </button>
      </div>
      </div>
    </>
  )
}
export default ADHD
