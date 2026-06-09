import {motion} from 'framer-motion'
import {useState} from 'react'
function HeroSection() {
   const [showMore, setShowMore] = useState(false);
  const stats = [
    "300+ Projects Delivered",
    "1M+ Verified Contacts",
    "98% Accuracy Rate",
    "24/7 Client Support",
    "Global Coverage"
  ];
  return (
    <section className="bg-[#112235] w-full h-auto mt-16">
       <motion.div 
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:2, ease:'easeOut'}}
       className="flex justify-center ">
          <div className=" w-fit m-3 md:m-5 border-1 border-blue-800  rounded-xl md:rounded-2xl flex items-center px-2 py-[3px]   md:px-3 md:py-1 
          cursor-pointer text-white gap-1 md:gap-3">
            <span className="bg-green-500 w-2 h-2 md:w-3 md:h-3 rounded-full  animate-pulse"></span>
            <h1 className='md:text-[16px] text-[10px]'>Data-Driven Growth for Modern Businesses</h1>
          </div>
       </motion.div>
             <motion.div
             initial={{opacity:0}}
             animate={{opacity:1}}
             transition={{duration:3 ,ease:'easeOut'}}
              className="flex justify-center ml-3 md:m-0 ">
                <h1 className="text-2xl md:text-4xl text-white font-bold ">Unlock Direct Access to 
                  <span className="text-cyan-400"> Global Business Decision-Makers</span>
                  </h1>
              </motion.div>
  <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration:4, ease: "easeOut" }}
  className="flex justify-center px-2 py-3 md:px-4 md:py-8">
  <div className="w-full max-w-3xl md:text-center">
    <p className="text-base md:text-lg text-white leading-relaxed ">
      Unlock direct access to verified attendees from global trade shows, expos, and conferences,
      giving your business the ability to connect with high-value decision-makers across industries.
      <span className={`${showMore ? "inline" : "hidden"} md:inline`}>    
      We help sales, marketing, and business development teams eliminate guesswork by providing accurate,
      up-to-date, and verified event participant data. With our curated lists, you can engage directly
      with the right audience, build meaningful business relationships, generate qualified leads,
      and accelerate growth in competitive global markets.</span>
    </p>
    <button
        onClick={() => setShowMore(!showMore)}
        className="md:hidden  text-cyan-400 font-medium hover:text-cyan-300"
      >
        {showMore ? "Show Less" : "Learn More..."}
      </button>
  </div>
</motion.div>
                      
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration:5, ease: "easeOut" }}
  className="flex justify-center gap-4 mt-6 flex flex-col md:flex-row">

   <button className="rounded-lg mx-3 md:mx-0 px-6 py-3 bg-gradient-to-r from-cyan-500 to-green-400 text-white font-stretch-100%  transition">
              Get Started Today →
            </button>
   <button className="rounded-lg mx-3 md:mx-0 px-13 border-1 border-white py-3 hover:bg-gradient-to-r from-cyan-400 to-green-500  text-white font-stretch-100% transition">
              Learn More
            </button>
</motion.div>
{/* -------------------------------------------------- */}
      <div className="flex flex-wrap justify-center items-center gap-5 mt-8">
      {stats.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.2,
            ease: "easeOut",
          }}
          className="flex justify-center"
        >
          <div className="flex items-center px-6 py-2 text-white gap-3  border-cyan-500/20 rounded-full bg-white/5 backdrop-blur-sm">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <h1 className="text-sm md:text-base">{item}</h1>
          </div>
        </motion.div>
      ))}
    </div>
    </section>
  );
}

export default HeroSection;