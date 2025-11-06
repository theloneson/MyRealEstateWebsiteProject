import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const About = () => {
  const stats = [
    { n: "10+", t: "Years of experience" },
    { n: "12+", t: "Completed projects" },
    { n: "20+", t: "Million sq. ft. delivered" },
    { n: "25+", t: "Ongoing projects" }
  ];

  return (
    <motion.section
      id="About"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-20 -right-20 w-72 h-72 bg-sky-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-24 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">
            Building <span className="text-sky-600 font-semibold">Dreams</span>,<br />
            <span className="text-lg sm:text-xl font-normal text-slate-600 mt-2 block">
              Crafting Communities
            </span>
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We're not just developers—we're your neighbors. For over a decade, we've been 
            creating spaces that blend thoughtful design with real-life functionality, 
            because everyone deserves a home that inspires.
          </p>
        </motion.div>

        {/* Content Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image with decorative elements */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative">
              <img
                src={assets.brand_img}
                alt="Our team working on architectural plans"
                className="w-full max-w-2xl rounded-3xl shadow-2xl object-cover"
              />
              {/* Decorative badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-600">✓</div>
                  <div className="text-sm font-semibold text-slate-700 mt-1">Trusted</div>
                  <div className="text-xs text-slate-500">Since 2014</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats & Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 mb-10">
              {stats.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                    {item.n}
                  </p>
                  <p className="text-sm text-slate-600 font-medium">{item.t}</p>
                </motion.div>
              ))}
            </div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-slate-700 text-lg mb-8 leading-relaxed">
                Our philosophy is simple: build homes that last generations, not just seasons. 
                We combine innovative design with time-tested craftsmanship, ensuring every 
                project enhances its community while respecting your investment.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Sustainable materials & practices",
                  "Transparent pricing & process",
                  "Community-focused development",
                  "Lifetime customer support"
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1 + idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="#Contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-sky-600 text-white font-semibold shadow-lg hover:bg-sky-700 hover:shadow-xl transition-all duration-300 group"
              >
                Start Your Journey
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;