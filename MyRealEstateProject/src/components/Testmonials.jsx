
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";

const Testmonials = () => {
  return (
    <motion.section
      id="Testimonials"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="container mx-auto px-6 md:px-12 lg:px-32 py-16"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-center text-slate-900">
        Customer <span className="text-sky-600 font-medium">Testimonials</span>
      </h2>

      <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
        Real stories from clients who moved in and trusted our process.
      </p>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((t, i) => (
          <blockquote
            key={i}
            className="max-w-[340px] bg-white border rounded-2xl shadow-sm p-6 text-center"
          >
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              src={t.image}
              alt={t.alt || t.name}
            />
            <h3 className="text-lg text-slate-800 font-semibold">{t.name}</h3>
            <p className="text-sm text-slate-500 mb-3">{t.title}</p>

            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, rIdx) => (
                <img key={rIdx} src={assets.star_icon} alt="star" className="w-4 h-4" />
              ))}
            </div>

            <p className="text-slate-700 text-sm">{t.text}</p>
          </blockquote>
        ))}
      </div>

      {/* NOTE: To change the co-founder image/name, update `testimonialsData` in assets/assets.js */}
    </motion.section>
  );
};

export default Testmonials;
