import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBriefcase,
  FaEdit,
  FaSignOutAlt,
} from "react-icons/fa";

function Account() {
  const details = [
    {
      icon: <FaUser />,
      label: "Full Name",
      value: "Virat",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "Virat@example.com",
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+91 9827367682",
    },
    {
      icon: <FaBriefcase />,
      label: "Account Type",
      value: "Business User",
    },
  ];

  return (
    <section className="bg-[#08121F] text-white min-h-screen overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      {/* Header */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 border border-cyan-500/30 rounded-full px-4 py-2"
        >
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-sm tracking-widest">MY ACCOUNT</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold mt-4"
        >
          User <span className="text-cyan-400">Profile</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mt-4 max-w-2xl mx-auto"
        >
          Manage your account details, preferences, and business information in one place.
        </motion.p>
      </div>

      {/* Card */}
      <div className="relative max-w-4xl mx-auto px-6 pb-24">

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#112235] border border-cyan-500/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(34,211,238,0.08)]"
        >

          {/* Profile */}
          <div className="flex flex-col items-center text-center">

            <div className="relative">
              {/* Gradient Ring */}
              <div className="w-32 h-32 rounded-full p-[3px] bg-gradient-to-r from-cyan-400 to-green-400">

                <img
                  src="https://i.pravatar.cc/300"
                  alt="User Profile"
                  className="w-full h-full rounded-full object-cover bg-[#08121F]"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />

                {/* Fallback */}
                <div className="hidden w-full h-full rounded-full items-center justify-center bg-[#08121F] text-white text-3xl font-bold">
                  U
                </div>
              </div>

              {/* Online Status */}
              <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 border-2 border-[#08121F] rounded-full animate-pulse"></span>
            </div>

            <h2 className="text-2xl font-bold mt-4">User Name</h2>
            <p className="text-gray-400 text-sm">Premium Member</p>
          </div>

          {/* Details */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {details.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="flex items-center gap-4 bg-[#08121F] p-5 rounded-xl border border-white/10 hover:border-cyan-500/40 transition"
              >
                <div className="text-cyan-400 text-xl">
                  {item.icon}
                </div>

                <div>
                  <p className="text-gray-400 text-sm">{item.label}</p>
                  <p className="font-semibold">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-12">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl 
              bg-gradient-to-r from-cyan-400 to-green-400 text-black font-bold 
              shadow-lg hover:shadow-cyan-500/30 transition"
            >
              <FaEdit />
              Edit Profile
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl 
              border border-red-500/40 text-red-400 hover:bg-red-500/10 transition"
            >
              <FaSignOutAlt />
              Logout
            </motion.button>

          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default Account;