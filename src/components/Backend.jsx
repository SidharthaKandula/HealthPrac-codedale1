import React from "react";
import bgimg from "../assets/6824fdec131ae13dc2118401_cta_photo.avif";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
const Backend = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img src={bgimg} alt="Hero background" className="absolute inset-0 h-full w-full object-cover brightness-125"/>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full items-center px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl text-white">
          <motion.h1 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }} viewport={{ once: false }} className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight">
            Backed by Data.
            <br />
            Built for Complexity.
            <br />
            Designed for You.
          </motion.h1>
          <p className="mt-6 text-sm text-white/50 font-thin max-w-sm">
            Join the waitlist for early access, founding member benefits,
            and exclusive launch offers.
          </p>
          <button className="mt-8 flex w-full sm:w-fit items-center justify-between gap-6 rounded-full bg-white text-black text-sm font-light tracking-wide hover:bg-white/90 transition-all duration-300 group">
            <span className="px-6 py-3">Join Watchlist</span>
            <span className="m-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
export default Backend;
