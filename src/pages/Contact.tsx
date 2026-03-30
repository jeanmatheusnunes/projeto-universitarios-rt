export default function Contact() {
  return (
    <section className="py-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-[48px] p-8 md:p-20 border border-gray-100 shadow-2xl shadow-gray-200/50">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Ficou com dúvidas?</h2>
            <p className="text-xl text-gray-500">
              Estamos aqui para ajudar você nessa nova jornada. Envie sua mensagem!
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Nome</label>
                <input 
                  type="text" 
                  placeholder="Seu nome completo"
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:border-ufpb-red focus:ring-0 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Email</label>
                <input 
                  type="email" 
                  placeholder="seu@email.com"
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:border-ufpb-red focus:ring-0 transition-all outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Assunto</label>
              <select className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:border-ufpb-red focus:ring-0 transition-all outline-none appearance-none">
                <option>Dúvidas sobre Cursos</option>
                <option>Informações sobre Moradia</option>
                <option>Serviços no Campus</option>
                <option>Outros</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Mensagem</label>
              <textarea 
                rows={5}
                placeholder="Como podemos ajudar?"
                className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:border-ufpb-red focus:ring-0 transition-all outline-none resize-none"
              />
            </div>
            <button className="w-full bg-ufpb-red text-white py-5 rounded-2xl font-bold text-lg hover:bg-ufpb-dark transition-all shadow-xl shadow-ufpb-red/20">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
