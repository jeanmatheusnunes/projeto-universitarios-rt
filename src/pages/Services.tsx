import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Coffee, ShoppingCart, Dumbbell, Wifi, Heart, MapPin } from 'lucide-react';
import { SERVICES } from '../constants';

const IconMap: Record<string, any> = {
  Coffee,
  ShoppingCart,
  Dumbbell,
  Wifi,
  Heart,
  MapPin
};

export default function Services() {
  return (
    <section className="py-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Serviços em Rio Tinto</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Tudo o que você precisa para o dia a dia na cidade, selecionado especialmente para estudantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-10 rounded-[32px] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8">
                  <Icon className="w-8 h-8 text-ufpb-red" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed">{service.description}</p>
                
                <Link 
                  to={`/servicos/${service.id}`}
                  className="mt-auto text-ufpb-red font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Ver Opções <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
