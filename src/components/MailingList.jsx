import { useState } from "react";
import { motion } from "framer-motion";
import { MdEmail, MdInsights } from "react-icons/md";
import { FaPaperPlane, FaCheckCircle, FaDatabase, FaChartLine, FaShieldAlt } from "react-icons/fa";

function MailingList() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const features = [
    {
      icon: <FaDatabase />,
      title: "Verified Business Data",
      desc: "High-quality, verified contact databases updated regularly.",
    },
    {
      icon: <FaChartLine />,
      title: "Growth Insights",
      desc: "Market trends, analytics, and lead generation strategies.",
    },
    {
      icon: <MdInsights />,
      title: "Industry Reports",
      desc: "Detailed reports to help you understand your niche better.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe & Clean Data",
      desc: "100% spam-free and compliance-checked information.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="min-h-screen mt-10 bg-[#08121F] text-white px-6 py-16 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            Join Our <span className="text-cyan-400">Mailing List</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Get updates, insights, and business data tips directly in your inbox.
          </p>
        </motion.div>

        {/* FEATURES SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mt-14"
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-[#112235] border border-cyan-500/20 rounded-2xl p-6 flex gap-4 hover:border-cyan-400/40 transition"
            >
              <div className="text-cyan-400 text-2xl mt-1">
                {item.icon}
              </div>

              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FORM SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 max-w-2xl mx-auto bg-[#112235] border border-cyan-500/20 rounded-3xl p-10 text-center relative"
        >

          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-green-400 flex items-center justify-center text-black text-2xl">
              <MdEmail />
            </div>
          </div>

          {!subscribed ? (
            <>
              <h2 className="text-2xl font-bold">Subscribe Now</h2>

              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col sm:flex-row gap-4"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#08121F] border border-white/10 
                  focus:border-cyan-400 outline-none text-white"
                />

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl 
                  bg-gradient-to-r from-cyan-400 to-green-400 text-black font-bold 
                  hover:scale-105 transition"
                >
                  <FaPaperPlane />
                  Subscribe
                </button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <FaCheckCircle className="text-green-400 text-4xl" />
              <h2 className="text-xl font-semibold">
                You’re successfully subscribed!
              </h2>
              <p className="text-gray-400 text-sm">
                Welcome to our mailing community 🚀
              </p>
            </motion.div>
          )}

          <p className="text-gray-500 text-xs mt-6">
            No spam. Unsubscribe anytime.
          </p>

        </motion.div>

      </div>
    </section>
  );
}

export default MailingList;