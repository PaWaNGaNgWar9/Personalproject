import { motion } from "framer-motion";

function TrustedBy() {
  const companies = [
    "TechNova Solutions",
    "Global Growth Inc.",
    "DataSphere",
    "MarketPro Analytics",
    "LeadBoost Agency",
    "Visionary Enterprises",
    "NextWave Consulting",
    "Elite Business Group",
  ];

  return (
    <section className="bg-[#08121F] min-h-screen py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="border border-cyan-500/30 rounded-full px-4 py-2 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-white text-sm font-medium">
              TRUSTED BY
            </span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mt-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Trusted By
            <span className="text-cyan-400"> Industry Leaders</span>
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
            Businesses worldwide rely on our verified data solutions,
            lead generation services, and market intelligence to drive
            measurable growth and achieve their goals.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: "300+", label: "Projects Delivered" },
            { value: "1M+", label: "Verified Contacts" },
            { value: "98%", label: "Data Accuracy" },
            { value: "50+", label: "Countries Served" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#112235] border border-cyan-500/20 rounded-2xl p-6 text-center"
            >
              <h3 className="text-3xl font-bold text-cyan-400">
                {item.value}
              </h3>
              <p className="text-gray-400 mt-2">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Client Logos / Companies */}
        <div className="mt-20">
          <h2 className="text-center text-3xl font-bold text-white mb-10">
            Organizations We Support
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="
                  bg-[#112235]
                  border
                  border-cyan-500/20
                  rounded-xl
                  p-6
                  flex
                  items-center
                  justify-center
                  text-center
                  text-white
                  font-semibold
                  hover:border-cyan-400/40
                  transition
                "
              >
                {company}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-24">
          <h2 className="text-center text-3xl font-bold text-white mb-12">
            What Clients Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Their data quality significantly improved our outreach results and conversion rates.",
                author: "Sales Director",
              },
              {
                quote:
                  "Professional service, reliable information, and outstanding support throughout the project.",
                author: "Marketing Manager",
              },
              {
                quote:
                  "The insights provided helped us identify new market opportunities and accelerate growth.",
                author: "Business Consultant",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#112235] border border-cyan-500/20 rounded-2xl p-8"
              >
                <p className="text-gray-300 italic">
                  "{item.quote}"
                </p>
                <p className="text-cyan-400 font-semibold mt-6">
                  {item.author}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 bg-gradient-to-r from-[#112235] to-[#0D1A2B] border border-cyan-500/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Ready To Join Our Success Network?
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Discover how our data solutions and business intelligence
            services can help your organization achieve sustainable growth.
          </p>

          <button
            className="
              mt-8
              px-8
              py-4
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
        </div>

      </div>
    </section>
  );
}

export default TrustedBy;