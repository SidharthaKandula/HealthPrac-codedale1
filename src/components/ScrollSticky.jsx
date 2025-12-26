import React, { useState } from "react";
import { X, Plus } from "lucide-react";
import img1 from "../assets/681a6ce2e15dbd30edcbb3f7_faq_image.avif";
const faqs = [
  {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
   {
    question: "How do I join MyHealthPrac?",
    answer:
      "You can join our priority waitlist in under 60 seconds. Early access members will be the first to experience the platform.",
  },
  {
    question: "Who is MyHealthPrac for?",
    answer:
      "MyHealthPrac is built for health professionals and individuals who want personalised, data-driven insights.",
  },
  {
    question: "What is Functional Medicine?",
    answer:
      "Functional Medicine focuses on identifying and addressing the root cause of disease.",
  },
];
const ScrollSticky = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className="font-inter w-full border-b border-dashed border-black/30 mt-20 mb-10">
      <div className="flex flex-col lg:flex-row w-full">
        <div className="w-full lg:w-1/2">
          <div className="lg:sticky lg:top-0 lg:h-screen flex justify-center px-4 lg:px-10">
            <img src={img1} alt="FAQ visual" className="w-full max-w-md lg:max-w-full object-contain"/>
          </div>
        </div>
        <div className="w-full lg:w-1/2 max-w-3xl px-4 sm:px-6 lg:px-10 mt-10 lg:mt-0">
          <div className="border-b border-dashed border-black/50 pb-4 mb-4">
            <h1 className="text-xl sm:text-2xl font-medium">
              Quick Answers
            </h1>
          </div>
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-dashed border-black/50 py-4 cursor-pointer" onClick={() => toggleFAQ(index)}>
              <div className="flex justify-between gap-4 items-start">
                <p className="text-base sm:text-lg lg:text-xl font-medium leading-tight">
                  {faq.question}
                </p>
                {activeIndex === index ? (
                  <X size={20} />
                ) : (
                  <Plus size={20} />
                )}
              </div>
              <div className={`overflow-hidden transition-all duration-300 ${ activeIndex === index ? "max-h-[500px] mt-3" : "max-h-0" }`}>
                <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ScrollSticky;
