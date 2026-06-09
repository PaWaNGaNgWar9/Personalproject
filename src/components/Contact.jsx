import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="bg-[#08121F] text-white overflow-hidden">
      
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 border border-cyan-500/30 rounded-full px-4 py-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm">CONTACT US</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mt-8">
          Let’s Build
          <span className="text-cyan-400"> Something Great</span>
        </h1>

        <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg">
          Have questions or want to work with us? Reach out and our team
          will get back to you as soon as possible.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-2 gap-12">

        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold">Get In Touch</h2>

          <p className="text-gray-400 leading-relaxed">
            We’re here to help you with B2B data solutions, lead generation,
            and business intelligence services tailored to your needs.
          </p>

          <div className="space-y-6">
            
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-400">support@nexoradata.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400 text-2xl" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-400">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-gray-400">India (Remote Global Operations)</p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#112235] border border-cyan-500/20 rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 bg-[#08121F] border border-white/10 rounded-xl outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 bg-[#08121F] border border-white/10 rounded-xl outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 bg-[#08121F] border border-white/10 rounded-xl outline-none focus:border-cyan-400"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 bg-[#08121F] border border-white/10 rounded-xl outline-none focus:border-cyan-400"
            />

            <button
              type="submit"
              className="
                w-full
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
              Send Message
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;