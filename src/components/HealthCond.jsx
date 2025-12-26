import React from "react";
import img0 from "../assets/681a319a5a0a39830c93be78_icon-1.avif";
import img1 from "../assets/681a31a9f034b2996eb7f3c8_icon-2.avif";
import img2 from "../assets/681a31b3cecc9f04930bcebc_icon-3.avif";
import img3 from "../assets/681a31bfa09251741df1ca49_icon-4.avif";
import img4 from "../assets/681a31cb1f78f1d73ad1045e_icon-5.avif";
import img5 from "../assets/681a31cb1f78f1d73ad1045e_icon-5.avif";
import { motion } from "framer-motion";

const items = [
  { image: img1, title: "What's Healthy — Not Just What's Common", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
  { image: img2, title: "Instant Feedback. Anywhere. Anytime.", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
  { image: img3, title: "Your Health. Fully Mapped.", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
  { image: img0, title: "Real-Time Trends & Early Signals", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
  { image: img4, title: "One System. One Place. Any Scale.", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
  { image: img5, title: "Progress That Grows With You", desc: "Most reference ranges reflect population averages. We focus on what’s optimal for long-term health — not just statistically normal." },
];
const HealthCond = () => {
  return (
    <section className="font-inter w-full border-b border-dashed border-black/30 mt-24">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-1/2">
          <div className="relative lg:sticky lg:top-20 flex flex-col px-6 lg:px-10 py-10 lg:py-0">
            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-medium leading-tight">
              <motion.span initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: false }} className="block" >
                Designed for You.
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: false }} className="block">
                Built to Evolve with You
              </motion.span>
            </h1>
            <p className="mt-6 font-medium text-sm sm:text-base max-w-md">
              Your data, your input, your pace — all in one place.
              <br />
              Finally, care that fits how life actually works.
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 max-w-3xl flex flex-col space-y-5 lg:space-y-12 sm:space-y-16 lg:space-y-24 px-4 lg:px-10 lg:py-10 mb-10">
          {items.map((item, index) => (
            <div key={index} className="flex items-start gap-5 max-w-md">
              <img src={item.image} alt={item.title} className="h-8 w-8 object-contain mt-1 shrink-0"/>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-black">
                  {item.title}
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default HealthCond;
