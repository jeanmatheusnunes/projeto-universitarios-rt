import { motion } from 'motion/react';
import { MapPin, Mail, Info, Users, ArrowRight } from 'lucide-react';
import { HOUSING } from '../constants';

export default function Housing() {
  return (
    <section className="py-32 bg-gray-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Moradia Estudantil</h2>
            <p className="text-xl text-gray-400">
              Encontre o lugar ideal para morar. Opções de aluguel e quartos compartilhados próximos ao campus.
            </p>
          </div>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">
            Anunciar Vaga
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOUSING.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[32px] overflow-hidden group"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
                    option.type === 'Aluguel' ? 'bg-ufpb-red text-white' : 'bg-blue-500 text-white'
                  }`}>
                    {option.type}
                  </span>
                  <span className="text-2xl font-bold text-ufpb-red">{option.price}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                  <MapPin className="w-4 h-4" />
                  {option.location}
                </div>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  {option.description}
                </p>
                <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium">{option.contact}</span>
                  </div>
                  <button className="p-3 rounded-full bg-white text-gray-900 hover:bg-ufpb-red hover:text-white transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-ufpb-red/10 p-8 rounded-3xl border border-ufpb-red/20">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5" /> Dica para Calouros
            </h4>
            <p className="text-gray-300 leading-relaxed">
              Procure morar no Centro de Rio Tinto ou próximo à Av. Santa Elisabete. 
              A maioria dos serviços e o próprio campus estarão a poucos minutos de caminhada.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" /> Dividir Aluguel
            </h4>
            <p className="text-gray-400 leading-relaxed">
              Muitos estudantes optam por dividir casas maiores para reduzir custos. 
              Confira os grupos de WhatsApp e Facebook da universidade para encontrar parceiros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
