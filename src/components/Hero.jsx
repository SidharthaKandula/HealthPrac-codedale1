import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import heroVideo from "../assets/679d8b01c23ed7847fc5108f_681a5d6a393040f8a64f2175_topaz_hero-transcode.mp4";
import img1 from '../assets/6819ef2d5912b2e7787d5fa9_icon-1.avif';
import img3 from '../assets/6819ef3ae09da590eea4742b_icon-3.avif'
import img2 from '../assets/6819ef34807f6ccf9293bf6c_icon-2.avif'
const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden font-inter">
      <video src={heroVideo} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover brightness-125"/>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 absolute top-24 left-5">
        <h1 className="text-white/80 text-3xl sm:text-5xl lg:text-7xl font-semibold leading-tight w-full sm:max-w-sm lg:max-w-full block">
          <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeIn" }} className="block">See Beyond.</motion.span>
          <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeIn" }} className="block">Unlock Your Health</motion.span>
        </h1>
      </div>
      <div className="relative z-10 flex h-full w-full items-center px-4">
        <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-8">
          <div className="hidden sm:flex flex-col justify-center gap-4 font-normal text-white tracking-tighther max-w-md">
            <Feature
              img={img1}
              title="Real-Time Analysis"
              desc="Fast, actionable insights without long wait times."
            />
            <Feature
              img={img2}
              title="Personalized Health Insights"
              desc="Tailored recommendations based on your unique biomarkers."
            />
            <Feature
              img={img3}
              title="Holistic Health Monitoring"
              desc="Combining physical, nutritional, and mental data for a complete picture."
            />
          </div>
          <div className="flex flex-col justify-center text-white">
            <h1 className="mt-70 sm:mt-0 text-2xl lg:text-4xl font-normal tracking-tighther leading-[1.05]">
              <span className="block">
                Your body holds the answers
              </span>
              <span className="block">
                <span className="text-4xl mr-3 align-middle">—</span>
                we help you see them.
              </span>
            </h1>
            <button className="group mt-5 inline-flex items-center justify-between rounded-full bg-white text-black font-medium w-full sm:w-fit hover:bg-white/90 transition">
                <span className="px-6 py-3">
                  Join the Waitlist
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                  <ArrowUpRight size={16} />
                </span>
            </button>
          </div>
        </div>
      </div>
      <div className="fixed bottom-6 z-50 inset-x-0 px-6 sm:inset-auto sm:right-6 sm:w-fit">
        <button className="w-full sm:w-auto inline-flex justify-center items-center gap-3 font-extrabold rounded-full tracking-wider bg-black px-5 py-3 text-white text-sm shadow-lg hover:bg-black/90 transition">
          Join Our Referral Program
        </button>
      </div>
    </section>
  );
};
function Feature({ img, title, desc }) {
  return (
    <div className="flex items-start gap-5">
      <div className="h-15 w-13 font-normal flex items-center justify-center display-inline">
        <img src={img} alt={title} className="h-full w-full object-contain" />
      </div>
      <div className="display-inline">
        <h6 className="font-normal">{title}</h6>
        <p className="text-sm text-white/70 mt-1">{desc}</p>
      </div>
    </div>
  );
}
export default Hero;
