import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaUsers, FaChartLine } from "react-icons/fa";
import { Link } from "react-router-dom";

function About() {
  const stats = [
    { number: "300+", label: "Projects Delivered" },
    { number: "1M+", label: "Verified Contacts" },
    { number: "98%", label: "Data Accuracy" },
    { number: "50+", label: "Countries Served" },
  ];

  const values = [
    {
      icon: <FaBullseye />,
      title: "Our Mission",
      description:
        "To empower businesses with accurate data, qualified leads, and actionable insights that drive measurable growth.",
    },
    {
      icon: <FaEye />,
      title: "Our Vision",
      description:
        "To become a trusted global partner for business intelligence and lead generation solutions.",
    },
    {
      icon: <FaUsers />,
      title: "Customer Focus",
      description:
        "Every solution we deliver is designed around our clients’ unique goals and growth strategies.",
    },
    {
      icon: <FaChartLine />,
      title: "Continuous Innovation",
      description:
        "We constantly improve our data processes and research methodologies to deliver better results.",
    },
  ];

  return (
    <section className="bg-[#08121F] text-white overflow-hidden">
      
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 border border-cyan-500/30 rounded-full px-4 py-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm">ABOUT NEXORADATA</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mt-8">
          Driving Business Growth
          <span className="text-cyan-400"> Through Data</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
          NexoraData helps businesses discover opportunities, connect with
          decision-makers, and accelerate growth through verified B2B data,
          lead generation, and market intelligence solutions.
        </p>
      </div>

      {/* Company Overview */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-bold">
              Who We Are
            </h2>

            <p className="text-gray-400 mt-6 leading-relaxed">
              We specialize in providing high-quality business data,
              targeted prospect lists, and market intelligence solutions
              that help organizations make smarter decisions and achieve
              sustainable growth.
            </p>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Our team combines research expertise, advanced validation
              processes, and industry knowledge to deliver reliable data
              solutions tailored to your business needs.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#112235] to-[#0B1724] border border-cyan-500/20 rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-cyan-400">
              Why Businesses Trust Us
            </h3>

            <ul className="mt-6 space-y-4 text-gray-300">
              <li>✓ Verified and accurate business data</li>
              <li>✓ Customized lead generation solutions</li>
              <li>✓ Global market coverage</li>
              <li>✓ Industry-focused research</li>
              <li>✓ Dedicated client support</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-[#112235] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold">
              What Drives Us
            </h2>

            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Our commitment to quality, innovation, and customer success
              shapes everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            {values.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="
                  bg-[#08121F]
                  border border-cyan-500/20
                  rounded-2xl
                  p-8
                "
              >
                <div className="text-cyan-400 text-4xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our Impact
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {stats.map((item, index) => (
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
              <h3 className="text-cyan-400 text-4xl font-bold">
                {item.number}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-br from-[#112235] to-[#0B1724] border border-cyan-500/20 rounded-3xl p-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Grow Together
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Partner with NexoraData and gain access to accurate data,
            qualified leads, and strategic insights that help your
            business move forward.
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
                hover:scale-105
                transition
              "
            >
              Contact Us
            </button>
          </Link>
        </div>
      </div>

    </section>
  );
}

export default About;