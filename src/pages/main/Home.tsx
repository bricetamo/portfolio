import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import Logos from "../../assets/logos/import-images";
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
  const lines = [
    "Fullstack javascript",
    "Web and Mobile",
    // "UX/UI Designer",
    // "React & Nest.js",
    // "Express, Next.js & Prisma",
  ];

  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      while (true) {
        await controls.start("show");
        await new Promise((res) => setTimeout(res, 1200));
        controls.set("hidden");
        await new Promise((res) => setTimeout(res, 300));
      }
    };
    sequence();
  }, [controls]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.03 },
    },
  };

  const letter = {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  };

  return (
    // ✅ overflow-x-hidden sur le wrapper racine
    <div className="bg-[#241949] text-white min-h-screen w-full overflow-x-hidden">
      {/* ✅ Supprimé mx-8 qui s'ajoutait au px et causait le débordement */}
      <div className="flex flex-col md:flex-row items-start justify-between px-4 sm:px-6 md:px-10 py-6 gap-8">
        {/* TEXTE */}
        <div className="w-full md:w-1/2 min-w-0 text-left">
          <h1 className="font-bold leading-tight space-y-2">
            <span className="block text-lg sm:text-xl md:text-2xl">Hello</span>
            <span className="block text-lg sm:text-xl md:text-2xl">I'm</span>
            <span className="block text-2xl sm:text-3xl md:text-4xl">
              Brice Tamo
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl text-gray-300">
              A
            </span>

            <motion.div
              className="text-[#0C5534] text-2xl sm:text-3xl md:text-4xl block w-full break-word"
              variants={container}
              initial="hidden"
              animate={controls}
            >
              {lines.map((line, index) => (
                <div key={index} className="w-full">
                  {line.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      variants={letter}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>
              ))}
            </motion.div>
          </h1>

          <p className="mt-8 text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed max-w-md mx-auto md:mx-0">
            A personal portfolio is a collection of your work, achievements, and
            skills that highlights your abilities and professional growth.
          </p>

          <button
            type="button"
            className="group md:mx-auto lg:mx-0 md:text-base relative overflow-hidden text-gray-300 flex lg:px-8 lg:py-4 gap-2 text-lg mt-8  sm:mx-auto bg-[#0C5534] px-5 py-3 rounded-full transition-all duration-300 hover:translate-x-1"
          >
            <FaArrowRight
              size={16}
              className="w-5 h-5 transform -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
            <span className="relative z-10">view portfolio</span>
            <FaArrowRight
              size={16}
              className="w-5 h-5 transition-all group-hover:opacity-0 opacity-100 duration-300 group-hover:translate-x-2"
            />
          </button>
        </div>

        {/* IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center md:items-start">
          <div className="relative w-55 sm:w-65 md:w-75">
            <img
              src={Logos.img2}
              alt="profile"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      <div className="relative mt-24 pl-4  sm:mx-32 w-full h-75">
        <div className="w-75 h-75 rounded-full absolute z-20 bg-linear-to-b from-green-900 to-black left-0"></div>

        {/* Card expérience */}
        <div className="bg-linear-to-b  from-black to-green-900 absolute left-10 sm:left-16 md:left-20 lg:left-40  z-30 -top-16 border border-green-900/90 shadow-[0_0_0_1px_rgba(0,0,0,0.2)] px-8 py-6 w-1/4  rounded-2xl">
          <span className="flex flex-col justify-center gap-2">
            <h1 className="text-3xl md:text-4xl text-white font-bold">05+</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              years of <br /> experiences
            </h2>
          </span>
        </div>

        {/* Card projets */}
        <div className="bg-linear-to-b from-black to-green-900 absolute w-1/4 left-10 sm:left-16 md:left-20 lg:left-40 z-30  mt-2 top-28 border border-green-900/90 shadow-[0_0_0_1px_rgba(0,0,0,0.2)] px-6 py-5 rounded-2xl">
          <span className="flex flex-col justify-center gap-2">
            <h1 className="text-xl text-white font-bold">UI/UX Design</h1>
            <h2 className="text-lg font-semibold text-white">126 projects</h2>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Home;
