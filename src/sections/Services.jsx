
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { services } from '../data/content';

const ServiceCard = ({ service, index }) => {
  const IconComponent = Icons[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-dental-blue mb-6 group-hover:bg-dental-blue group-hover:text-white transition-colors duration-300">
        <IconComponent size={28} />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
      <p className="text-slate-600 leading-relaxed">
        {service.description}
      </p>
      <div className="mt-6 flex items-center text-dental-blue font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        Leer más <Icons.ChevronRight className="ml-1 w-4 h-4" />
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="servicios" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            Servicios Especializados
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Ofrecemos una amplia gama de tratamientos odontológicos utilizando la tecnología más avanzada para garantizar tu salud y bienestar.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
