import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, ShoppingCart, Home as HomeIcon, MapPin, Coffee, Dumbbell, Heart, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COURSES, SERVICES, HOUSING } from '../constants';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.ccae.ufpb.br/wp-content/uploads/sites/170/sites/170/2025/07/IMG_20231021_143526927-1-scaled.jpg"
            alt="Campus UFPB"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="w-16 h-1.5 bg-ufpb-red mb-8" />
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-6">
              Bem-vindo ao <br />
              <span className="text-ufpb-red">Campus IV</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-lg">
              Seu guia completo para a vida universitária em Rio Tinto. 
              Descubra nossos cursos, conheça o campus e encontre tudo o que você precisa para uma adaptação tranquila.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/cursos"
                className="bg-ufpb-red text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-ufpb-dark transition-all group"
              >
                Explorar Cursos <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/campus"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
              >
                Conhecer o Campus
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Cursos</h2>
              <p className="text-gray-600 max-w-xl">
                O Campus IV oferece cursos de graduação em diversas áreas do conhecimento, com foco em excelência acadêmica e inovação.
              </p>
            </div>
            <Link to="/cursos" className="text-ufpb-red font-bold flex items-center gap-2 hover:underline">
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COURSES.slice(0, 3).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 bg-ufpb-red/10 rounded-xl flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6 text-ufpb-red" />
                </div>
                <h3 className="text-xl font-bold mb-3">{course.name}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                  {course.description}
                </p>
                <Link to="/cursos" className="text-ufpb-red font-bold text-sm flex items-center gap-2 group">
                  Saiba mais <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Serviços Essenciais</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Encontre tudo o que você precisa em Rio Tinto, desde alimentação até serviços de saúde e lazer.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((category, index) => {
              const Icon = {
                Coffee,
                ShoppingCart,
                Dumbbell,
                Wifi,
                Heart,
                MapPin
              }[category.icon] || MapPin;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={`/servicos/${category.id}`}
                    className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-lg hover:border-ufpb-red transition-all group text-center h-full"
                  >
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ufpb-red/10 transition-colors">
                      <Icon className="w-6 h-6 text-gray-400 group-hover:text-ufpb-red transition-colors" />
                    </div>
                    <span className="font-bold text-sm text-gray-900">{category.title}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Housing Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Onde Morar?</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              A adaptação em uma nova cidade começa com um bom lugar para viver. 
              Temos uma lista atualizada de casas, apartamentos e repúblicas para estudantes em Rio Tinto.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-ufpb-red/10 rounded-lg flex items-center justify-center shrink-0">
                  <HomeIcon className="w-5 h-5 text-ufpb-red" />
                </div>
                <div>
                  <h4 className="font-bold">Repúblicas Estudantis</h4>
                  <p className="text-sm text-gray-500">Opções econômicas e integradas com outros alunos.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-ufpb-red/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-ufpb-red" />
                </div>
                <div>
                  <h4 className="font-bold">Próximo ao Campus</h4>
                  <p className="text-sm text-gray-500">Imóveis a poucos minutos de caminhada da universidade.</p>
                </div>
              </div>
            </div>
            <Link 
              to="/moradia"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all group"
            >
              Ver Opções de Moradia <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
