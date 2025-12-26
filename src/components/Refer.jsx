import React from "react";
import bgImg from "../assets/681b84cfb2c626858778b8a1_a36f79db72f3cbcd266117dbe37e3429_unlicensed_stills_294380_sophia-sinclair-min.jpg";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
const Refer = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <img src={bgImg} alt="Hero background" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 flex min-h-screen w-full flex-col lg:flex-row px-6 sm:px-10 lg:px-12 py-12 lg:py-16 text-white/90">
        <div className="w-full lg:w-1/2 flex flex-col justify-start">
          <h1 className="max-w-md text-2xl sm:text-3xl font-medium leading-snug">
            Choose what you need,
            <br />
            when you need it
          </h1>
          <div className="mt-6 flex flex-wrap gap-2 max-w-md">
            {[
              "Practice Tools",
              "Guided",
              "Tracking",
              "Insight Builder",
              "Self-Care",
            ].map((item) => (
              <span key={item} className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-black">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-center mt-50 lg:mt-0">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: false }} className="max-w-xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            No matter who you’re
            <br />
            caring for — you’re in
            <br />
            the right place
          </motion.h2>
          <button className="mt-8 flex w-full sm:w-fit items-center justify-between gap-6 rounded-full bg-white text-black font-medium hover:bg-white/90 transition">
            <span className="px-6 py-3 text-sm">
              Join Watchlist
            </span>
            <span className="m-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Refer;
