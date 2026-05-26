
import { Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo, navigation } from '../data/content';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-white mb-6">
              DENTAL<span className="text-dental-blue">ELITE</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Líderes en odontología avanzada y estética dental. Tu salud y bienestar son nuestra prioridad absoluta.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-dental-blue transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-dental-blue flex-shrink-0" size={20} />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-dental-blue flex-shrink-0" size={20} />
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-dental-blue flex-shrink-0" size={20} />
                <span>{contactInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Horarios</h3>
            <ul className="space-y-4">
              {contactInfo.hours.map((item, index) => (
                <li key={index} className="flex justify-between border-b border-slate-800 pb-2">
                  <span>{item.days}</span>
                  <span className="text-white font-medium">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Clínica Dental Elite. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
