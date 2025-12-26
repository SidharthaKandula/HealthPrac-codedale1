import React from "react";
import img1 from "../assets/681a308e538799ec583b2a02_side_image.avif";
import img2 from "../assets/682b814bdeffb8967268d701_df7b53c1c84b78d3c87737b173238bb7_UI_Ipad (1).avif";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
const EveryOne = () => {
  return (
    <>
      <section className="font-inter flex flex-col lg:flex-row w-full min-h-[600px]">
        <div className="w-full lg:w-1/2 min-h-[300px] lg:min-h-[600px]">
          <img src={img1} alt="hand_img" className="h-full w-full object-cover"/>
        </div>
        <div className="w-full lg:w-1/2 bg-[#e6d1b8] flex flex-col justify-between px-6 lg:px-12 py-10 lg:py-16">
          <motion.h1 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: false }} className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-black leading-tight">
            <span className="block">Everyone.</span>
            <span className="block">Everywhere.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: false }} className="text-lg sm:text-xl lg:text-3xl text-black leading-snug max-w-lg font-medium mt-26">
            <span className="block">Health shouldn't be limited by time,</span>
            <span className="block">location, or income. Health should</span>
            <span className="block">be in your hands.</span>
          </motion.p>
          <button className="mt-8 flex justify-between p-1 gap-4 w-full sm:w-fit rounded-full bg-black text-sm font-medium text-white hover:bg-black/80 transition">
            <span className="px-6 py-3">Join Waitlist</span>
            <span className="flex h-12 w-12  items-center justify-center rounded-full bg-white text-black">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </button>
        </div>
      </section>
      <div className="px-6 lg:px-0 lg:mt-20 mt-10">
        <div className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-center">
          <motion.span initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: false }} className="block">
            Your Health Hub
          </motion.span>
          <motion.span initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: false }} className="block" >
            Reimagined
          </motion.span>
        </div>
        <div className="font-medium mt-6 text-sm text-center sm:text-base max-w-[400px] sm:max-w-xl lg:max-w-3xl mx-auto">
          <span className="">
            MyHealthPrac brings together lab results, symptoms, and
          </span>
          <span className="">
            personalised insights in a single, easy-to-navigate dashboard.
          </span>
          <span className="">
            Track progress over time, identify key health priorities, and
          </span>
          <span className="">
            understand what truly matters — all at a glance
          </span>
        </div>
      </div>
      <section className="flex justify-center items-center mt-20 mb-20 px-6">
        <motion.div initial={{ filter: "blur(8px)", scale: 0.95 }} whileInView={{ filter: "blur(0px)", scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} viewport={{ once: false }} >
          <img src={img2} alt="big_image" className="w-full h-auto object-contain"/>
        </motion.div>
      </section>
    </>
  );
};
export default EveryOne;
