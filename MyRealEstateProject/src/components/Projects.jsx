import React, { useEffect, useState } from "react";
import { assets, projectsData } from "../assets/assets";
import { motion } from "framer-motion";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1280) setCardsToShow(3);
      else if (window.innerWidth >= 768) setCardsToShow(2);
      else setCardsToShow(1);
    };
    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((p) => (p + 1) % projectsData.length);
  };
  const prevProject = () => {
    setCurrentIndex((p) => (p - 1 + projectsData.length) % projectsData.length);
  };

  // calculate translate percentage per card width
  const translatePercent = (currentIndex * (100 / cardsToShow)).toFixed(2);

  return (
    <motion.section
      id="Projects"
      initial={{ opacity: 0, x: -120 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="container mx-auto px-6 md:px-12 lg:px-32 py-20"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-center text-slate-900">
        Projects <span className="text-sky-600 font-medium">Completed</span>
      </h2>
      <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto">
        Crafting spaces that stand the test of time. Browse a selection of our latest work.
      </p>

      <div className="flex items-center justify-between mb-6">
        <div />
        <div className="flex gap-2">
          <button
            onClick={prevProject}
            aria-label="Previous"
            className="p-2 bg-white border rounded-md shadow hover:shadow-md transition"
          >
            <img src={assets.left_arrow} alt="prev" className="w-5 h-5" />
          </button>
          <button
            onClick={nextProject}
            aria-label="Next"
            className="p-2 bg-white border rounded-md shadow hover:shadow-md transition"
          >
            <img src={assets.right_arrow} alt="next" className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-8 transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {projectsData.map((project, idx) => (
            <article
              key={idx}
              className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3"
              aria-hidden={Math.abs(idx - currentIndex) > 3}
            >
              <div className="rounded-xl overflow-hidden shadow-lg bg-white">
                <div className="h-56 md:h-64 w-full relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full"
                    loading="lazy"
                    style={{ minHeight: "200px" }}
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{project.location}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-slate-700 font-medium">{project.price}</p>
                    <a
                      href="#Contact"
                      className="text-sm inline-block px-3 py-1 rounded-md bg-sky-600 text-white hover:bg-sky-700 transition"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
