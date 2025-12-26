import React from "react";
import img5 from "../assets/681a2619e6b380d91859ec5a_icon_shape.png";
import "./Include.css";
import im1 from "../assets/681a25a5651630a268124930_img-6.avif";
import im2 from "../assets/681a25ad9bc1289ebc041551_img-7.avif";
import im3 from "../assets/681a258f30b844b6520f952f_img-4.avif";
import im4 from "../assets/681a259ccbaacfcd008617b1_img-5.avif";
import im5 from "../assets/681a2587b78e8466c32b8746_img-3.avif";
import im6 from "../assets/681a257450f2076081065e54_img-1.avif";
import im7 from "../assets/681a257e3c7c3f92bca7ee7d_img-2.avif";
import { motion } from "framer-motion";
const cardData = [
  {
    image: im1,
    value: "74",
    unit: "ng/mL",
    title: "Ferritin",
    subtitle: "Serum Ferritin",
    description:
      "Reflects how much usable iron your body has stored — affecting energy, concentration, and thyroid function.",
  },
  {
    image: im2,
    value: "5.6",
    unit: "%",
    title: "HbA1c",
    subtitle: "Blood Sugar",
    description:
      "Shows your average blood glucose levels over the past 2–3 months.",
  },
  {
    image: im3,
    value: "110",
    unit: "mg/dL",
    title: "LDL",
    subtitle: "Cholesterol",
    description:
      "Indicates low-density lipoprotein levels linked to heart health.",
  },
  {
    image: im4,
    value: "98",
    unit: "%",
    title: "SpO₂",
    subtitle: "Oxygen Saturation",
    description:
      "Measures how efficiently oxygen is delivered throughout your body.",
  },
  {
    image: im5,
    value: "72",
    unit: "bpm",
    title: "Heart Rate",
    subtitle: "Resting",
    description:
      "Tracks your resting heart beats per minute.",
  },
  {
    image: im6,
    value: "21",
    unit: "kg/m²",
    title: "BMI",
    subtitle: "Body Mass Index",
    description:
      "Evaluates body weight relative to height.",
  },
  {
    image: im7,
    value: "7.4",
    unit: "hrs",
    title: "Sleep",
    subtitle: "Average",
    description:
      "Tracks your average sleep duration and quality.",
  },
];
const HealthCard = ({ image, value, unit, title, subtitle, description }) => {
  return (
    <div className="relative w-[260px] h-[380px] sm:w-[360px] sm:h-[500px] lg:w-[480px] lg:h-[600px] rounded-xl overflow-hidden shrink-0">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover"/>
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute top-6 left-4 right-4 text-white">
        <div className="flex items-start justify-between">
          <div className="border-r border-white pr-4">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl lg:text-6xl font-medium">
                {value}
              </span>
              <span className="text-sm opacity-80">{unit}</span>
            </div>
          </div>
          <div className="pl-4">
            <p className="text-sm lg:text-lg font-medium">{title}</p>
            <p className="text-sm opacity-70">{subtitle}</p>
          </div>
          <div className="flex gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className=" w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 bg-white rounded-full bg-white rounded-full" />
            ))}
          </div>
        </div>
        <div className="mt-3 border-t border-white/40" />
      </div>
      <div className="absolute bottom-4 left-4 right-4 text-white">
        <p className="text-sm lg:text-base leading-relaxed opacity-90">
          {description}
        </p>
      </div>
    </div>
  );
};
const WhatInclude = () => {
  return (
    <div className="sans-inter ml-5 mt-10">
      <div className="flex gap-3 items-start">
        <img src={img5} alt="rotate" className="animate-spin h-10 w-10" />
        <p className="font-medium leading-snug">
          <span className="block">READY TO SEE WHAT YOUR BODY'S</span>
          <span className="block">BEEN TRYING TO TELL YOU?</span>
        </p>
      </div>
      <div className="leading-tight mt-16">
        <motion.h1 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: false }} className="text-2xl sm:text-5xl lg:text-7xl font-medium">
          <span className="block">A Predictive, Personalised</span>
          <span className="block">
            Health Platform <span className="align-middle">—</span> for People
          </span>
          <span className="block">and Practitioners.</span>
        </motion.h1>
      </div>
      <div className="overflow-hidden w-full mt-10 lg:mt-20">
        <div className="flex gap-6 animate-slides will-change-transform">
          {cardData.map((card, index) => (
            <HealthCard key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default WhatInclude;
