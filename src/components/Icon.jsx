import img4 from "../assets/681a2747c96dda65e2f9cdfc_icon-4.avif";
import img1 from "../assets/681a271e5aeec64b53b08982_icon-1.avif";
import img2 from "../assets/681a272d2f4f59c5a37717b1_icon-2.avif";
import img3 from "../assets/681a273bb4eef8d02b8b8db5_icon-3.avif";
import { motion } from "framer-motion";
const features = [
  {
    icon: img1,
    title: "No Appointments. No Waiting.",
    desc: "Get actionable insights in minutes — no needles, no labs, no delays.",
  },
  {
    icon: img2,
    title: "Smarter Than Guesswork",
    desc: "We process 2,000+ medical references and millions of data points to predict your health risks — clearly and intelligently.",
  },
  {
    icon: img3,
    title: "Tailored to You",
    desc: "Every scan adapts to your biofeedback, lifestyle and unique markers — not generic checklists.",
  },
  {
    icon: img4,
    title: "Always-On Awareness",
    desc: "With each scan, patterns emerge. You see what’s changing — and why it matters.",
  },
];
export default function Icon() {
  return (
    <section className="bg-[#e6e6e6] lg:px-6 md:px-12 py-20">
      <motion.h2 initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{duration:0.5,delay:0.2}} viewport={{once:false}} className="px-3 text-3xl lg:text-5xl md:text-4xl font-semibold text-black max-w-4xl leading-tight">
        Anyone. Anywhere.
        <br />
        500+ markers, 200+ patterns.
      </motion.h2>
      <div className="mt-14 border-t border-dashed border-black/20" />
      <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
        {features.map((item, index) => (
          <div key={index} className={`px-4 md:px-8 py-6 flex flex-col border-b border-dashed border-black/20 md:border-b-0${index !== features.length - 1 ? "md:border-r md:border-dashed md:border-black/20": ""}`}>
            <img src={item.icon} alt={item.title} className="w-10 h-10 lg:w-18 lg:h-18 mb-6 lg:mb-12 object-contain"/>
              <h3 className="text-lg lg:text-xl font-medium text-black lg:mb-2 mb-1">
              {item.title}
            </h3>
            <p className="text-sm text-black font-medium leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
