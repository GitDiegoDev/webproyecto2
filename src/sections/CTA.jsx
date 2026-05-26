
import { motion } from 'framer-motion';
import { Calendar, Phone } from 'lucide-react';
import Button from '../components/Button';

const CTA = () => {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-dental-blue z-0" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10 z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            ¿Listo para transformar tu sonrisa?
          </h2>
          <p className="text-xl text-blue-50 mb-12 opacity-90">
            Agenda tu primera consulta gratuita hoy mismo y comienza el camino hacia la salud bucodental que mereces.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button
              variant="secondary"
              className="bg-white text-dental-blue border-white hover:bg-blue-50 px-10 py-4 text-lg"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Reservar Ahora
            </Button>
            <Button
              variant="outline"
              className="text-white border-white hover:bg-white/10 px-10 py-4 text-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar a la Clínica
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
