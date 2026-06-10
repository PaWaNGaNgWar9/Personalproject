import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function UpcomingEvents() {
  const events = [
    {
      title: "Business Growth Summit 2026",
      date: "July 15, 2026",
      location: "Virtual Event",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
      description:
        "Discover proven growth strategies, sales acceleration techniques, and emerging market opportunities.",
    },
    {
      title: "Data & Sales Intelligence Webinar",
      date: "August 5, 2026",
      location: "Online Webinar",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      description:
        "Learn how verified business data can improve lead generation and customer acquisition.",
    },
    {
      title: "Global Networking Conference",
      date: "September 18, 2026",
      location: "New Delhi, India",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
      description:
        "Connect with entrepreneurs, business leaders, and professionals from around the world.",
    },
    {
      title: "Market Insights Workshop",
      date: "October 10, 2026",
      location: "Virtual Event",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
      description:
        "Gain valuable market intelligence and data-driven strategies for business success.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#08121F] text-white py-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold">
            Connect, Learn & <span className="text-cyan-400">Grow</span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
            Stay informed about the latest conferences, webinars,
            networking sessions, and industry events.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#112235] border border-cyan-500/20 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300"
            >

              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08121F] to-transparent"></div>

                {/* date badge */}
                <span className="absolute top-4 left-4 bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm backdrop-blur-md">
                  {event.date}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-2">
                  {event.title}
                </h3>

                <p className="text-cyan-400 mb-3">
                  📍 {event.location}
                </p>

                <p className="text-gray-400 leading-relaxed">
                  {event.description}
                </p>

                <button className="mt-6 px-6 py-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500 hover:text-black transition">
                  Register Now
                </button>

              </div>
            </motion.div>
          ))}

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 text-center bg-[#112235] border border-cyan-500/20 rounded-3xl p-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Reserve Your Spot Today
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Join industry experts and unlock new growth opportunities.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

            <Link to="/contact">
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-green-400 text-black font-bold hover:scale-105 transition">
                Register Now
              </button>
            </Link>

            <Link to="/services">
              <button className="px-8 py-4 rounded-xl border border-cyan-500/30 text-white hover:bg-cyan-500/10 transition">
                Explore Services
              </button>
            </Link>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default UpcomingEvents;