import { MapPin, Map as MapIcon } from 'lucide-react';

export default function Campus() {
  return (
    <section className="py-32 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Informações Gerais</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm lg:col-span-1">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MapPin className="text-ufpb-red" /> Localização
                </h3>
                <p className="text-gray-600">
                  Av. Santa Elisabete, s/n, Centro<br />
                  Rio Tinto - PB, CEP 58297-000
                </p>
                <p className="mt-4 font-bold text-gray-900">Telefone: (83) 3049-4300</p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="font-bold mb-3">Infraestrutura</h3>
                <ul className="text-sm text-gray-500 space-y-2">
                  <li>• Salas Climatizadas</li>
                  <li>• Restaurante Universitário</li>
                  <li>• Lanchonete</li>
                  <li>• Estacionamento Amplo</li>
                  <li>• Banheiros e Vestiário</li>
                  <li>• Biblioteca Setorial</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="font-bold mb-3">Assistência Estudantil</h3>
                <ul className="text-sm text-gray-500 space-y-2">
                  <li>• Auxílio Alimentação e Moradia</li>
                  <li>• Auxílio Transporte</li>
                  <li>• Bolsas de Monitoria e Extensão</li>
                  <li>• Bolsas de Pesquisa (PIBIC/PIBITI)</li>
                  <li>• Atendimento Psicossocial</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="relative w-full">
            <div className="aspect-[1024/650] bg-white rounded-[40px] border border-gray-200 overflow-hidden shadow-2xl">
              <img 
                src="https://www.ccae.ufpb.br/lcc/wp-content/uploads/sites/170/sites/309/2025/05/mapacampus.jpg" 
                alt="Mapa do Campus" 
                className="w-full h-full object-contain bg-gray-50"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-ufpb-red/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-ufpb-red/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
