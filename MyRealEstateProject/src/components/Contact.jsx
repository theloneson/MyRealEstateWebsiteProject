import React from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Contact = () => {
  const [result, setResult] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "ab6dbe4b-3f4d-4812-bacd-740ac780e1a5");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Success! 🎉");
        toast.success("Message sent successfully! We'll get back to you soon.");
        event.target.reset();
        setTimeout(() => setResult(""), 2000);
      } else {
        setResult("Failed 😔");
        toast.error(data.message || "Something went wrong. Please try again.");
        setTimeout(() => setResult(""), 3000);
      }
    } catch (err) {
      setResult("Error ⚠️");
      toast.error("Network error. Please check your connection and try again.");
      setTimeout(() => setResult(""), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      id="Contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-sky-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      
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
            Let's Start <span className="text-sky-600">Your Project</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Ready to build something amazing? Share your vision and we'll help bring it to life. 
            We typically respond within 24 hours.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                
                <div className="space-y-6">
                  {[
                    {
                      icon: "📧",
                      title: "Email",
                      content: "hello@yourbrand.com",
                      desc: "We'll respond quickly"
                    },
                    {
                      icon: "📞",
                      title: "Phone",
                      content: "+1 (555) 123-4567",
                      desc: "Mon-Fri from 9am-6pm"
                    },
                    {
                      icon: "📍",
                      title: "Office",
                      content: "123 Design Street",
                      desc: "Creative District, CA 90210"
                    }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4"
                    >
                      <div className="text-2xl mt-1">{item.icon}</div>
                      <div>
                        <h4 className="font-semibold text-sky-200">{item.title}</h4>
                        <p className="font-medium text-white mt-1">{item.content}</p>
                        <p className="text-slate-300 text-sm mt-1">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                  className="mt-8 pt-6 border-t border-slate-700"
                >
                  <div className="flex items-center gap-4 text-sm text-slate-300">
                    <div className="flex items-center gap-1">
                      <span>✓</span>
                      <span>24h Response Time</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>✓</span>
                      <span>Free Consultation</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <form onSubmit={onSubmit} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-700 mb-2">First Name</span>
                      <input
                        name="Name"
                        required
                        className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200"
                        placeholder="John"
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-700 mb-2">Last Name</span>
                      <input
                        name="LastName"
                        className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200"
                        placeholder="Doe"
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <label className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700 mb-2">Email Address</span>
                    <input
                      name="Email"
                      type="email"
                      required
                      className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200"
                      placeholder="john@company.com"
                    />
                  </label>
                </div>

                <div className="space-y-2 mt-4">
                  <label className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700 mb-2">Project Type</span>
                    <select 
                      name="ProjectType"
                      className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Select project type</option>
                      <option value="residential">Residential Home</option>
                      <option value="commercial">Commercial Space</option>
                      <option value="renovation">Renovation</option>
                      <option value="consultation">Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                </div>

                <div className="space-y-2 mt-4">
                  <label className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700 mb-2">Your Message</span>
                    <textarea
                      name="Message"
                      required
                      className="border border-slate-200 rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200"
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                    />
                  </label>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : result ? (
                    result
                  ) : (
                    <>
                      Send Message
                      <span className="text-lg">→</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact