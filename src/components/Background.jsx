import React from "react";
import img1 from "../assets/6825086476a58e031cf28278_minutes-icon.avif";
import img2 from "../assets/682508921becac2ff658f730_days-icon.avif";
import img3 from "../assets/682508a5feb1f8706e0301cc_months-icon.avif";
import { motion } from "framer-motion";
const Item = ({ img, title, heading, points }) => (
  <div className="mt-10 border-b border-dashed border-white/90 pb-8">
    <div className="flex flex-row gap-6 items-start">
      <div className="shrink-0 rounded-full border border-white p-2">
        <img src={img} alt="" className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>
      <div className="flex flex-col gap-2 text-white">
        <h3 className="text-xl sm:text-base font-medium opacity-80">
          {title}
        </h3>
        <h2 className="text-lg sm:text-xl font-medium">
          {heading}
        </h2>
        <div className="text-sm sm:text-lg font-normal mt-2 space-y-1">
          {points.map((p, i) => (
            <p key={i}>• {p}</p>
          ))}
        </div>
      </div>
    </div>
  </div>
);
const Background = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#d8b48a,transparent_60%),radial-gradient(circle_at_70%_70%,#3b2417,transparent_55%),linear-gradient(135deg,#6b4a32,#cfa57a)] blur-2xl scale-110" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-white">
        <div className="border-b border-dashed border-white/90">
          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-medium leading-tight max-w-5xl mt-10 mb-10 lg:mb-20">
            <motion.span className="block">The most powerful health</motion.span>
            <motion.span className="block">platform ever built, designed</motion.span>
            <motion.span className="block">to evolve with you</motion.span>
          </h1>
        </div>
        <Item img={img1} title="Within Days" heading="Clarity kicks in."
          points={[
            "Notice clarity on key issues",
            "Add daily inputs for deeper insights",
            "Start understanding trends",
          ]}/>
        <Item img={img2} title="Within Months" heading="Get started."
          points={[
            "Platform adapts to your data",
            "Receive evolving recommendations",
            "See long-term, sustained progress",
          ]}/>
          <Item img={img3} title="Over Time" heading="Your health, in motion."
          points={[
            "Smarter insights as data grows",
            "Patterns become clearer",
            "Confidence in decisions",
          ]}/>
          </div>
    </section>
  );
};

export default Background;
