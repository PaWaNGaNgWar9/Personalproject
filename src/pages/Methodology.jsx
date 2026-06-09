import { motion } from "framer-motion";

function Methodology() {
  const steps = [
    {
      number: "01",
      title: "Requirement Analysis",
      description:
        "We understand your business goals, audience, and campaign requirements.",
    },
    {
      number: "02",
      title: "Data Research",
      description:
        "Collecting high-quality business information from trusted sources.",
    },
    {
      number: "03",
      title: "Data Validation",
      description:
        "Verifying contacts through multiple quality assurance checks.",
    },
    {
      number: "04",
      title: "Custom Delivery",
      description:
        "Providing tailored databases in your preferred format.",
    },
    {
      number: "05",
      title: "Growth & Support",
      description:
        "Continuous support to help maximize your business growth.",
    },
  ];

  return (
    <section className="bg-[#08121F] py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="border border-cyan-500/30 rounded-full px-4 py-2 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-white text-sm font-medium">
              OUR METHODOLOGY
            </span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Our Proven
            <span className="text-cyan-400"> Process</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
            A systematic approach that ensures quality, accuracy,
            and measurable business outcomes.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">
          
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-cyan-500/20 -translate-x-1/2"></div>

          <div className="space-y-10">
            {steps.map((step, index) => (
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
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className="
                    absolute
                    left-4
                    md:left-1/2
                    top-8
                    w-4
                    h-4
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_15px_#22d3ee]
                    -translate-x-1/2
                    z-10
                  "
                />

                {/* Card */}
                <div
                  className="
                    ml-10
                    md:ml-0
                    w-full
                    md:w-[45%]
                    bg-gradient-to-b
                    from-[#18304B]
                    to-[#0D1A2B]
                    border
                    border-cyan-500/20
                    rounded-2xl
                    p-6
                    shadow-lg
                    hover:border-cyan-400/40
                    transition-all
                    duration-300
                  "
                >
                  <h3 className="text-cyan-400 text-3xl font-bold">
                    {step.number}
                  </h3>

                  <h4 className="text-white text-xl font-semibold mt-3">
                    {step.title}
                  </h4>

                  <p className="text-gray-400 mt-3 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Methodology;