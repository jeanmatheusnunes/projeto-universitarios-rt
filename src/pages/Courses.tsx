import { motion } from 'motion/react';
import { Users, Target, Briefcase } from 'lucide-react';
import { COURSES } from '../constants';

export default function Courses() {
  return (
    <section className="py-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Nossos Cursos</h2>
          <p className="text-xl text-gray-500 max-w-2xl">
            Conheça em detalhes os seis cursos de graduação oferecidos no Campus IV da UFPB em Rio Tinto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-ufpb-red/30 transition-all hover:shadow-2xl hover:shadow-ufpb-red/5"
            >
              <div className="w-12 h-1 bg-ufpb-red mb-6" />
              <h3 className="text-2xl font-bold mb-2 group-hover:text-ufpb-red transition-colors">{course.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <Users className="w-4 h-4" />
                <span>Coordenador: {course.coordinator}</span>
              </div>
              <p className="text-gray-600 mb-8 line-clamp-3">{course.description}</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2 mb-3">
                    <Target className="w-4 h-4 text-ufpb-red" /> Objetivos
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{course.objectives}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2 mb-3">
                    <Briefcase className="w-4 h-4 text-ufpb-red" /> Áreas de Atuação
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {course.careerAreas.slice(0, 3).map(area => (
                      <span key={area} className="text-xs bg-white px-3 py-1.5 rounded-full border border-gray-200 text-gray-500">
                        {area}
                      </span>
                    ))}
                    <span className="text-xs text-ufpb-red font-bold">+ mais</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-10 bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-ufpb-red transition-all">
                Saiba Mais
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
