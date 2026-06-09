import { motion } from "framer-motion";
import {
  FaDatabase,
  FaBullseye,
  FaUsers,
  FaChartLine,
  FaSearch,
  FaGlobe,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      icon: <FaDatabase />,
      title: "B2B Data Solutions",
      description:
        "Access verified business databases tailored to your target audience and industry.",
    },
    {
      icon: <FaBullseye />,
      title: "Lead Generation",
      description:
        "Connect with decision-makers using highly targeted prospect lists.",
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
        "Gain actionable insights to identify opportunities and drive growth.",
    },
    {
      icon: <FaSearch />,
      title: "Custom Research",
      description:
        "Tailored research solutions designed around your business goals.",
    },
    {
      icon: <FaGlobe />,
      title: "Global Data Coverage",
      description:
        "Reach prospects across North America, Europe, Asia, and beyond.",
    },
  ];

  return (
    <section className="bg-[#08121F] text-white overflow-hidden">
      
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 border border-cyan-500/30 rounded-full px-4 py-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm">OUR SERVICES</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mt-8">
          Solutions That
          <span className="text-cyan-400"> Drive Growth</span>
        </h1>

        <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg">
          Empowering businesses with verified data, lead generation,
          market intelligence, and custom research solutions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="
                bg-gradient-to-b
                from-[#18304B]
                to-[#0D1A2B]
                border border-cyan-500/20
                rounded-2xl
                p-8
              "
            >
              <div className="text-cyan-400 text-5xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-[#112235] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold">
              Why Choose
              <span className="text-cyan-400"> NexoraData</span>
            </h2>

            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              We combine data accuracy, industry expertise,
              and scalable solutions to help businesses grow faster.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-16">
            {[
              "1M+ Verified Contacts",
              "300+ Projects Delivered",
              "98% Data Accuracy",
              "Global Coverage",
            ].map((item, index) => (
              <div
                key={index}
                className="
                  bg-[#08121F]
                  border border-cyan-500/20
                  rounded-2xl
                  p-6
                  text-center
                "
              >
                <h3 className="text-cyan-400 font-bold text-xl">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our Working Process
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {[
            "Requirement Analysis",
            "Research & Collection",
            "Data Verification",
            "Delivery & Support",
          ].map((step, index) => (
            <div
              key={index}
              className="
                bg-[#112235]
                border border-cyan-500/20
                rounded-2xl
                p-8
                text-center
              "
            >
              <div className="text-cyan-400 text-4xl font-bold">
                0{index + 1}
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div
          className="
            bg-gradient-to-br
            from-[#112235]
            to-[#0B1724]
            border border-cyan-500/20
            rounded-3xl
            p-12
            text-center
          "
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready To Accelerate Growth?
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Get access to verified business data and targeted leads
            that help your sales and marketing teams succeed.
          </p>

          <Link to="/contact">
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
              "
            >
              Get Started Today
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;