import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function GrowthCTA() {
  return (
    <section className="bg-[#08121F] py-10 px-4 overflow-hidden relative">
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-5 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            bg-gradient-to-br
            from-[#112235]
            to-[#0B1724]
            border
            border-cyan-500/20
            rounded-3xl
            p-2
            md:p-5
            text-center
            shadow-xl
          "
        >
          {/* Badge */}
          <div className="flex justify-center">
            <div className="border border-cyan-500/30 rounded-full px-4 py-2 flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-white text-sm font-medium">
                START YOUR JOURNEY
              </span>
            </div>
          </div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mt-8"
          >
            Your Growth
            <span className="text-cyan-400"> Starts Here</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg leading-relaxed"
          >
            Unlock new opportunities with verified business data,
            targeted leads, and market intelligence designed to
            accelerate your sales pipeline and business growth.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4 mt-10"
          >
            <Link to="/contact">
              <button
                className="
                  px-8 py-4
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-400
                  to-green-400
                  text-black
                  font-bold
                  hover:scale-105
                  transition
                "
              >
                Get Started Today
              </button>
            </Link>

            <Link to="/services">
              <button
                className="
                  px-8 py-4
                  rounded-xl
                  border
                  border-cyan-500/30
                  text-white
                  hover:bg-cyan-500/10
                  transition
                "
              >
                Explore Services
              </button>
            </Link>
          </motion.div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {[
              "300+ Projects",
              "1M+ Contacts",
              "98% Accuracy",
              "Global Coverage",
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="text-cyan-400 font-semibold"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default GrowthCTA;