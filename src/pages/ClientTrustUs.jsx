import { motion } from "framer-motion";

function ChooseUs() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.12,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const features = [
    {
      icon: "🚀",
      value: "300+",
      title: "Projects Delivered",
      description:
        "Successful campaigns across Manufacturing, IT, Healthcare, Finance and more.",
    },
    {
      icon: "✅",
      value: "1M+",
      title: "Verified Contacts",
      description:
        "Accurate and regularly updated business contact database.",
    },
    {
      icon: "🎯",
      value: "98%",
      title: "Accuracy Rate",
      description:
        "Multi-step verification ensures reliable and quality data.",
    },
    {
      icon: "🔒",
      value: "100%",
      title: "Data Security",
      description:
        "Enterprise-grade security with GDPR-compliant processes.",
    },
    {
      icon: "📋",
      value: "Custom",
      title: "Tailored Lists",
      description:
        "Built specifically for your industry and target audience.",
    },
    {
      icon: "🌍",
      value: "Global",
      title: "Coverage",
      description:
        "Reach prospects across North America, Europe, Asia and beyond.",
    },
    {
      icon: "⚡",
      value: "24/7",
      title: "Dedicated Support",
      description:
        "Expert assistance whenever you need help with your campaigns.",
    },
    {
      icon: "📈",
      value: "10X",
      title: "Business Growth",
      description:
        "Helping businesses generate more opportunities and increase conversions.",
    },
    {
      icon: "🔄",
      value: "Weekly",
      title: "Data Updates",
      description:
        "Fresh and verified data updates to keep your outreach effective.",
    },
  ];

  return (
    <section className="bg-[#112235] w-full py-14 md:py-24 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <div className="w-fit border border-cyan-500/30 rounded-full px-4 py-2 flex items-center gap-2 text-white bg-[#0B1724]/40 backdrop-blur-md">
          <span className="bg-green-400 w-2.5 h-2.5 rounded-full animate-pulse"></span>
          <span className="text-xs md:text-sm tracking-widest">
            WHY CLIENTS TRUST US
          </span>
        </div>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mt-10 text-center px-4"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Why Businesses Trust{" "}
          <span className="text-cyan-400">NexoraData LLC</span>
        </h1>

        <p className="text-gray-300 mt-4 max-w-3xl mx-auto text-sm md:text-lg">
          Helping businesses grow through accurate data, strategic insights,
          and proven success across international markets.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {features.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="
                group
                relative
                bg-gradient-to-b from-[#18304B] to-[#0D1A2B]
                border border-cyan-500/20
                rounded-2xl
                p-6 md:p-8
                text-center
                transition-all duration-300
                hover:border-cyan-400/50
                hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]
              "
            >

              {/* glow hover effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-cyan-400/5 rounded-2xl"></div>

              {/* Icon */}
              <div className="text-4xl md:text-5xl mb-4 relative z-10">
                {item.icon}
              </div>

              {/* Value */}
              <h3 className="text-3xl md:text-4xl font-bold text-cyan-400 relative z-10">
                {item.value}
              </h3>

              {/* Title */}
              <h4 className="text-white text-lg md:text-xl font-semibold mt-3 relative z-10">
                {item.title}
              </h4>

              {/* Description */}
              <p className="text-gray-400 text-sm md:text-base mt-4 leading-relaxed relative z-10">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ChooseUs;