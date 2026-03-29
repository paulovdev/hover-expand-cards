"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

import TextAnimated from "@/app/components/text-animated";
import { approach as approachItems } from "@/app/data/data";

const textSlideDelayed = {
  initial: {
    y: "100%",
    transition: {
      duration: 0.5,
      ease: [0.33, 1, 0.68, 1],
      delay: 0.3,
    },
  },
  animate: (delay) => ({
    y: "0",
    transition: {
      duration: 0.5,
      ease: [0.33, 1, 0.68, 1],
      delay,
    },
  }),
  exit: {
    y: "-100%",
    transition: {
      duration: 0.5,
      ease: [0.33, 1, 0.68, 1],
      delay: 0.25,
    },
  },
};

const textSlideBasic = {
  initial: { y: "100%" },
  animate: (delay) => ({
    y: "0%",
    transition: {
      duration: 0.5,
      ease: [0.33, 1, 0.68, 1],
      delay,
    },
  }),
};

const ApproachCard = ({ item, index, activeIndex, setActiveIndex }) => {
  const isActive = activeIndex === index;

  return (
    <motion.div
      className="relative group perspective-midrange flex-[1_1_0%]"
      onMouseEnter={() => setActiveIndex(index)}
      onMouseLeave={() => setActiveIndex(0)}
      animate={{ flexGrow: isActive ? 2.5 : 1.75 }}
      transition={{
        duration: 1,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      <motion.figure className="relative w-full h-screen overflow-hidden will-change-transform">
        <Image
          src={item.src}
          alt=""
          fill
          placeholder="blur"
          className={`object-cover ${isActive ? "brightness-50" : "brightness-75"} transition-all duration-500`}
        />

        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="h-fit overflow-hidden">
            <motion.p
              className="
              text-s text-center 
              font-medium text-[16px] tracking-[-0.03em] leading-none uppercase"
              variants={textSlideBasic}
              initial="initial"
              animate="animate"
            >
              {item.style}
            </motion.p>
          </div>

          <div className="h-fit overflow-hidden">
            <motion.p
              className="relative text-center text-s text-[128px] tracking-[-0.05em] leading-none"
              variants={textSlideDelayed}
              initial="initial"
              animate={isActive ? "animate" : "initial"}
            >
              {item.number}
            </motion.p>
          </div>

          <TextAnimated
            phrases={item.description}
            variants={textSlideDelayed}
            animate={isActive}
            className="max-w-95 mx-auto min-h-10
            text-s text-center 
              font-medium text-[16px] tracking-[-0.03em] leading-[1.2] uppercase"
            lineClassName="overflow-hidden"
            wordClassName="mr-2"
            wordDelay={0.025}
            lineDelay={0.015}
          />
        </div>
      </motion.figure>
    </motion.div>
  );
};

const Approach = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative h-screen cursor-default select-none">
      <div className="w-full flex items-center flex-wrap gap-2 snap-mandatory overflow-x-scroll">
        {approachItems.map((item, index) => (
          <ApproachCard
            key={index}
            item={item}
            index={index}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        ))}
      </div>
    </section>
  );
};

export default Approach;
