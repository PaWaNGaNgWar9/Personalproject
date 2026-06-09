import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function UpcomingEvents() {
  const events = [
    {
      title: "Business Growth Summit 2026",
      date: "July 15, 2026",
      location: "Virtual Event",
      description:
        "Discover proven growth strategies, sales acceleration techniques, and emerging market opportunities.",
    },
    {
      title: "Data & Sales Intelligence Webinar",
      date: "August 5, 2026",
      location: "Online Webinar",
      description:
        "Learn how verified business data can improve lead generation and customer acquisition.",
    },
    {
      title: "Global Networking Conference",
      date: "September 18, 2026",
      location: "New Delhi, India",
      description:
        "Connect with entrepreneurs, business leaders, and professionals from around the world.",
    },
    {
      title: "Market Insights Workshop",
      date: "October 10, 2026",
      location: "Virtual Event",
      description:
        "Gain valuable market intelligence and data-driven strategies for business success.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#08121F] text-white py-5 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-medium">
            UPCOMING EVENTS
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-6">
            Connect, Learn &
            <span className="text-cyan-400"> Grow</span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
            Stay informed about the latest conferences, webinars,
            networking sessions, and industry events designed to
            help your business grow faster.
          </p>
        </motion.div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="
                bg-[#112235]
                border border-cyan-500/20
                rounded-2xl
                p-8
                hover:border-cyan-400/40
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                  {event.date}
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {event.title}
              </h3>

              <p className="text-cyan-400 mb-4">
                📍 {event.location}
              </p>

              <p className="text-gray-400 leading-relaxed">
                {event.description}
              </p>

              <button
                className="
                  mt-6
                  px-6
                  py-3
                  rounded-xl
                  bg-cyan-500/10
                  text-cyan-400
                  border border-cyan-500/20
                  hover:bg-cyan-500
                  hover:text-black
                  transition-all
                "
              >
                Register Now
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            mt-24
            text-center
            bg-gradient-to-r
            from-[#112235]
            to-[#0B1724]
            border border-cyan-500/20
            rounded-3xl
            p-12
          "
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Reserve Your Spot Today
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Join industry experts, discover valuable insights,
            and unlock new growth opportunities through our
            exclusive events and webinars.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link to="/contact">
              <button
                className="
                  px-8 py-4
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
                Register Now
              </button>
            </Link>

            <Link to="/services">
              <button
                className="
                  px-8 py-4
                  rounded-xl
                  border border-cyan-500/30
                  text-white
                  hover:bg-cyan-500/10
                  transition
                "
              >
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