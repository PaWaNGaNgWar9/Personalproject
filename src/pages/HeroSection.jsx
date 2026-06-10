import { motion } from "framer-motion";
import { useState } from "react";

function HeroSection() {
  const [showMore, setShowMore] = useState(false);

  const stats = [
    "300+ Projects Delivered",
    "1M+ Verified Contacts",
    "98% Accuracy Rate",
    "24/7 Client Support",
    "Global Coverage",
  ];

  return (
    <section className="bg-[#112235] w-full mt-16 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-10 md:py-20 grid md:grid-cols-2 items-center gap-10">

        {/* LEFT CONTENT */}
        <div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-start"
          >
            <div className="w-fit border border-cyan-500/30 rounded-xl flex items-center px-3 py-1 text-white gap-2 bg-white/5 backdrop-blur-sm">
              <span className="bg-green-500 w-2 h-2 rounded-full animate-pulse"></span>
              <h1 className="text-[10px] md:text-[14px]">
                Data-Driven Growth for Modern Businesses
              </h1>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl text-white font-bold mt-6 text-center md:text-left"
          >
            Unlock Direct Access to{" "}
            <span className="text-cyan-400">
              Global Business Decision-Makers
            </span>
          </motion.h1>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-white text-sm md:text-base leading-relaxed text-center md:text-left"
          >
            Unlock direct access to verified attendees from global trade shows,
            expos, and conferences.
            <span className={`${showMore ? "inline" : "hidden"} md:inline`}>
              We help sales and marketing teams reach decision-makers with
              accurate, verified data for faster business growth.
            </span>

            <button
              onClick={() => setShowMore(!showMore)}
              className="md:hidden block text-cyan-400 mt-2"
            >
              {showMore ? "Show Less" : "Learn More..."}
            </button>
          </motion.div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-8 justify-center md:justify-start">

            <button className="rounded-lg px-6 py-3 bg-gradient-to-r from-cyan-500 to-green-400 text-black font-bold hover:scale-105 transition">
              Get Started Today →
            </button>

            <button className="rounded-lg px-6 py-3 border border-white/30 text-white hover:bg-cyan-900 transition">
              Learn More
            </button>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center"
        >

          {/* Glow behind image */}
          <div className="absolute w-[300px] h-[300px] bg-cyan-400/20 blur-3xl rounded-full"></div>

          <img
            src="/hero.png"
            alt="Hero"
            className="relative w-[90%] md:w-full rounded-2xl shadow-xl  shadow-cyan-400 border border-cyan-500/20"
          />
        </motion.div>
      </div>

      {/* STATS */}
      <div className="flex flex-wrap justify-center items-center gap-5 mt-8 pb-10">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            className="flex justify-center"
          >
            <div className="flex items-center px-6 py-2 text-white gap-3 border border-cyan-500/20 rounded-full bg-white/5 backdrop-blur-sm">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <h1 className="text-sm md:text-base">{item}</h1>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default HeroSection;