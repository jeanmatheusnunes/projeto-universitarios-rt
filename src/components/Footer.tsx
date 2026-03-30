import { Link } from 'react-router-dom';
import { Users, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-2xl font-bold tracking-tighter text-gray-900">
              UNIVERSITÁRIOS <span className="text-ufpb-red">CAMPUS IV</span>
            </span>
            <p className="text-gray-500 mt-2 text-sm">Guia Prático para Calouros - UFPB Rio Tinto</p>
          </div>
          
          <div className="flex gap-8">
            {['Home', 'Cursos', 'Campus', 'Serviços', 'Moradia'].map(item => (
              <Link 
                key={item} 
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-500 hover:text-ufpb-red transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-ufpb-red transition-colors cursor-pointer">
              <Users className="w-5 h-5 text-gray-400" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-ufpb-red transition-colors cursor-pointer">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-gray-200 text-center text-xs text-gray-400 uppercase tracking-widest font-bold">
          © 2026 UFPB Campus IV - Rio Tinto. Desenvolvido para ajudar calouros.
        </div>
      </div>
    </footer>
  );
}
