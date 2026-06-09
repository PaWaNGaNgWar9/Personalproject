import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaBriefcase } from "react-icons/fa";

function Account() {
  return (
    <section className="bg-[#08121F] text-white min-h-screen overflow-hidden">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 border border-cyan-500/30 rounded-full px-4 py-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm">MY ACCOUNT</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mt-8">
          User
          <span className="text-cyan-400"> Profile</span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Manage your account details, preferences, and business information.
        </p>
      </div>

      {/* Account Card */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#112235] border border-cyan-500/20 rounded-3xl p-10"
        >
          
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-400 to-green-400 flex items-center justify-center text-black text-3xl font-bold">
              U
            </div>

            <h2 className="text-2xl font-bold mt-4">User Name</h2>
            <p className="text-gray-400">Premium Member</p>
          </div>

          {/* Details */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="flex items-center gap-4 bg-[#08121F] p-4 rounded-xl border border-white/10">
              <FaUser className="text-cyan-400 text-xl" />
              <div>
                <p className="text-gray-400 text-sm">Full Name</p>
                <p className="font-semibold">John Doe</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#08121F] p-4 rounded-xl border border-white/10">
              <FaEnvelope className="text-cyan-400 text-xl" />
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="font-semibold">john@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#08121F] p-4 rounded-xl border border-white/10">
              <FaPhone className="text-cyan-400 text-xl" />
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="font-semibold">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#08121F] p-4 rounded-xl border border-white/10">
              <FaBriefcase className="text-cyan-400 text-xl" />
              <div>
                <p className="text-gray-400 text-sm">Account Type</p>
                <p className="font-semibold">Business User</p>
              </div>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-10">
            <button className="flex-1 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-green-400 text-black font-bold hover:scale-105 transition">
              Edit Profile
            </button>

            <button className="flex-1 py-4 rounded-xl border border-cyan-500/30 text-white hover:bg-cyan-500/10 transition">
              Logout
            </button>
          </div>

        </motion.div>
      </div>

    </section>
  );
}

export default Account;