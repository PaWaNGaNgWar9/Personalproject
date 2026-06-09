import { motion } from "framer-motion";
import {
  FaDatabase,
  FaBullseye,
  FaUsers,
  FaChartLine,
  FaGlobe,
  FaSearch,
} from "react-icons/fa";

function Solutions() {
  const solutions = [
    {
      icon: <FaDatabase />,
      title: "B2B Data Solutions",
      description:
        "Access accurate and verified business databases tailored to your target market.",
    },
    {
      icon: <FaBullseye />,
      title: "Lead Generation",
      description:
        "Connect with decision-makers through highly targeted prospect lists.",
    },
    {
      icon: <FaUsers />,
      title: "Contact Discovery",
      description:
        "Find verified emails, phone numbers, and professional profiles.",
    },
    {
      icon: <FaChartLine />,
      title: "Market Intelligence",
      description:
        "Gain actionable insights to identify opportunities and stay ahead.",
    },
    {
      icon: <FaGlobe />,
      title: "Global Data Coverage",
      description:
        "Reach prospects across North America, Europe, Asia, and beyond.",
    },
    {
      icon: <FaSearch />,
      title: "Custom Research",
      description:
        "Tailored data research solutions built around your business goals.",
    },
  ];

  return (
    <section className="bg-[#112235] py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, amount: 0.2 }}
          className="flex justify-center"
        >
          <div className="border border-cyan-500/30 rounded-full px-4 py-2 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-white text-sm font-medium">
              SOLUTIONS WE PROVIDE
            </span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mt-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Solutions That
            <span className="text-cyan-400"> Drive Growth</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
            Empowering businesses with accurate data, targeted leads,
            and strategic insights to accelerate growth and success.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              whileHover={{
                scale: 1.02,
              }}
              className="
                relative
                overflow-hidden
                min-h-[280px]
                bg-gradient-to-b
                from-[#18304B]
                to-[#0D1A2B]
                border
                border-cyan-500/20
                rounded-2xl
                p-8
                shadow-lg
                hover:border-cyan-400/40
                hover:shadow-cyan-500/10
                transition-all
                duration-300
                transform-gpu
                will-change-transform
              "
            >
              {/* Top Glow Line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

              {/* Icon */}
              <div className="text-cyan-400 text-5xl mb-6">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-white text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Solutions;