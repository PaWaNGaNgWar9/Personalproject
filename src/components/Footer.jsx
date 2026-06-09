import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Footer() {
  const stats = [
    { number: "300+", label: "Projects Delivered" },
    { number: "1M+", label: "Verified Contacts" },
    { number: "98%", label: "Data Accuracy" },
    { number: "Global", label: "Coverage" },
  ];

  return (
    <footer className="bg-[#08121F] border-t border-cyan-500/20 overflow-hidden">
      
      {/* Top CTA */}
      <div className="max-w-7xl mx-auto px-6 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
            bg-gradient-to-br
            from-[#112235]
            to-[#0B1724]
            border
            border-cyan-500/20
            rounded-3xl
            p-8
            md:p-12
            text-center
          "
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Ready To Grow Your Business?
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Access verified business data, targeted leads,
            and actionable market intelligence to accelerate growth.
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
                transition-all
                duration-300
              "
            >
              Get Started Today
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <img
              src="/icon.png"
              alt="NexoraData"
              className="h-16 mb-5"
            />

            <h3 className="text-2xl font-bold text-white">
              Nexora<span className="text-cyan-400">Data</span>
            </h3>

            <p className="text-gray-400 mt-4 leading-relaxed max-w-md">
              Empowering businesses with verified B2B data,
              lead generation solutions, and market intelligence
              to drive measurable growth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                About
              </Link>

              <Link
                to="/services"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                Services
              </Link>

              <Link
                to="/contact"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                Contact
              </Link>

              <Link
                to="/methodology"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                Methodology
              </Link>

              <Link
                to="/trusted-by"
                className="text-gray-400 hover:text-cyan-400 transition"
              >
                Trusted By
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Our Impact
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="
                    bg-[#112235]
                    border
                    border-cyan-500/20
                    rounded-xl
                    p-4
                  "
                >
                  <h4 className="text-cyan-400 text-2xl font-bold">
                    {item.number}
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} NexoraData. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link
              to="/privacy-policy"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              Terms of Service
            </Link>

            <Link
              to="/cookies"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              Cookie Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;