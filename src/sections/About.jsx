
import { motion } from 'framer-motion';
import { aboutContent } from '../data/content';

const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              {aboutContent.title}
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              {aboutContent.description1}
            </p>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              {aboutContent.description2}
            </p>

            <div className="grid grid-cols-2 gap-8">
              {aboutContent.stats.map((stat, index) => (
                <div key={index} className="border-l-4 border-dental-blue pl-4">
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200"
                alt="Our Clinic"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50 rounded-full -z-0 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-sky-50 rounded-full -z-0 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
