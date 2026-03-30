import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { MapPin, Phone, Instagram, Clock, ArrowLeft } from 'lucide-react';

const ServiceCategoryDetail: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = SERVICES.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Categoria não encontrada</h2>
        <Link to="/servicos" className="text-ufpb-red hover:underline mt-4 inline-block">
          Voltar para Serviços
        </Link>
      </div>
    );
  }

  return (
    <section className="py-32 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link 
            to="/servicos" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-ufpb-red transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Voltar para Serviços
          </Link>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">{category.title}</h2>
          <p className="text-xl text-gray-500 mt-4">{category.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {category.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-video bg-gray-100 relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{item.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {item.description}
                </p>
                
                <div className="space-y-4 border-t border-gray-50 pt-6">
                  <div className="flex items-start gap-3 text-gray-500">
                    <MapPin size={18} className="text-ufpb-red shrink-0 mt-1" />
                    <span className="text-sm">{item.location}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-gray-500">
                      <Phone size={18} className="text-ufpb-red shrink-0" />
                      <span className="text-sm font-medium">{item.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500">
                      <Instagram size={18} className="text-ufpb-red shrink-0" />
                      <span className="text-sm font-medium">{item.instagram}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-500">
                    <Clock size={18} className="text-ufpb-red shrink-0" />
                    <span className="text-sm italic">Horário: {item.hours}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategoryDetail;
