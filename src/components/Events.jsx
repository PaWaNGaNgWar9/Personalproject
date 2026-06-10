import { motion } from "framer-motion";
import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

function Events() {
  const events = [
    {
      title: "Data Growth Summit 2026",
      date: "15 July 2026",
      time: "10:00 AM - 4:00 PM",
      location: "Online Webinar",
      desc: "Learn advanced strategies for business data growth and lead generation.",
      tag: "Webinar",
    },
    {
      title: "Marketing Intelligence Workshop",
      date: "28 July 2026",
      time: "11:00 AM - 2:00 PM",
      location: "Delhi, India",
      desc: "Hands-on workshop on modern marketing intelligence techniques.",
      tag: "Workshop",
    },
    {
      title: "AI in Business Conference",
      date: "10 August 2026",
      time: "9:00 AM - 6:00 PM",
      location: "Virtual + Hybrid",
      desc: "Explore how AI is transforming data-driven businesses.",
      tag: "Conference",
    },
    {
      title: "Startup Growth Meetup",
      date: "25 August 2026",
      time: "5:00 PM - 8:00 PM",
      location: "Noida, India",
      desc: "Networking event for startups, founders, and marketers.",
      tag: "Meetup",
    },
  ];

  return (
    <section className="min-h-screen bg-[#08121F] text-white px-6 py-16 mt-10 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            Upcoming <span className="text-cyan-400">Events</span>
          </h1>
          <p className="text-gray-400 mt-4">
            Join our webinars, workshops, and business growth sessions.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-14">

          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-[#112235] border border-cyan-500/20 rounded-3xl p-6 hover:border-cyan-400/40 transition shadow-lg"
            >

              {/* Tag */}
              <span className="text-xs px-3 py-1 bg-cyan-400/10 text-cyan-300 rounded-full">
                {event.tag}
              </span>

              {/* Title */}
              <h2 className="text-xl font-bold mt-4">{event.title}</h2>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-2">
                {event.desc}
              </p>

              {/* Details */}
              <div className="mt-5 space-y-2 text-sm text-gray-300">

                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-cyan-400" />
                  {event.date}
                </div>

                <div className="flex items-center gap-2">
                  <FaClock className="text-cyan-400" />
                  {event.time}
                </div>

                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-cyan-400" />
                  {event.location}
                </div>

              </div>

              {/* Button */}
              <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-green-400 text-black font-bold hover:scale-105 transition">
                Register Now
              </button>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Events;