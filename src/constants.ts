import { Course, ServiceCategory, HousingOption } from './types';

export const COURSES: Course[] = [
  {
    id: 'si',
    name: 'Sistemas de Informação',
    coordinator: 'Pasqueline Lacerda Dantas',
    description: 'Formação em tecnologia da informação, desenvolvimento de software e análise de sistemas.',
    objectives: 'Formar profissionais capacitados para desenvolver, implementar e gerenciar soluções tecnológicas inovadoras.',
    careerAreas: ['Desenvolvimento de Software', 'Análise de Sistemas', 'Consultoria em TI', 'Gestão de Projetos', 'Segurança da Informação']
  },
  {
    id: 'lcc',
    name: 'Licenciatura em Ciência da Computação',
    coordinator: 'Flavia Veloso Costa Souza',
    description: 'Formação de professores para educação em computação e tecnologia.',
    objectives: 'Preparar educadores para ensinar computação de forma inovadora e inclusiva, desenvolvendo competências pedagógicas e técnicas.',
    careerAreas: ['Docência em Computação', 'Educação Tecnológica', 'Pesquisa em Educação', 'Desenvolvimento de Currículo', 'Educação Digital']
  },
  {
    id: 'eco',
    name: 'Ecologia',
    coordinator: 'Williame Farias Ribeiro',
    description: 'Ciência que estuda as relações entre homem e natureza, visando a preservação dos recursos naturais.',
    objectives: 'Formar profissionais comprometidos com a conservação ambiental e o desenvolvimento sustentável.',
    careerAreas: ['Conservação Ambiental', 'Pesquisa Ecológica', 'Gestão de Recursos Naturais', 'Educação Ambiental', 'Consultoria Ambiental']
  },
  {
    id: 'ant',
    name: 'Antropologia',
    coordinator: 'Antonio Manoel Elibio Junior',
    description: 'Estudo das culturas, sociedades e comportamentos humanos.',
    objectives: 'Desenvolver compreensão profunda da diversidade cultural e dos processos sociais humanos.',
    careerAreas: ['Pesquisa Cultural', 'Consultoria Antropológica', 'Patrimônio Cultural', 'Museus e Acervos', 'Políticas Públicas']
  },
  {
    id: 'des',
    name: 'Design',
    coordinator: 'Marivaldo Wagner de Sousa Silva',
    description: 'Formação em design visual, comunicação e branding.',
    objectives: 'Capacitar designers para criar soluções visuais inovadoras e funcionais.',
    careerAreas: ['Design Gráfico', 'Design Digital', 'Comunicação Visual', 'Branding', 'Design de Produto']
  },
  {
    id: 'mat',
    name: 'Licenciatura em Matemática',
    coordinator: 'Cristiane Fernandes de Souza',
    description: 'Formação de professores de matemática e pesquisa matemática.',
    objectives: 'Preparar educadores para ensinar matemática de forma contextualizada e significativa.',
    careerAreas: ['Docência em Matemática', 'Pesquisa Matemática', 'Educação Matemática', 'Consultoria Educacional', 'Desenvolvimento Curricular']
  }
];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'alimentacao',
    title: 'Alimentação',
    description: 'Restaurantes, lanchonetes, padarias e cafés.',
    icon: 'Coffee',
    items: [
      {
        id: 'pizza-rio',
        name: 'Pizza Rio',
        description: 'A melhor pizza da região com massa artesanal e ingredientes frescos.',
        location: 'Rua Principal, 123, Centro',
        phone: '(83) 99999-1111',
        instagram: '@pizzariotinto',
        hours: '18:00 - 23:00',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBHgZ4BvxlmYo0cnrLhz4RBi4OzkmQqXHLDQ&s'
      }
    ]
  },
  {
    id: 'mercados',
    title: 'Supermercados',
    description: 'Compras de alimentos e produtos essenciais.',
    icon: 'ShoppingCart',
    items: [
      {
        id: 'supermercado-brizola',
        name: 'Supermercado Brizola',
        description: 'Tradição e qualidade em Rio Tinto, com grande variedade de produtos.',
        location: 'Centro, Rio Tinto - PB',
        phone: '(83) 99137-3488',
        instagram: '@supermercadobrizola',
        hours: '07:30 - 19:30',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3zHjWnKHN9JyVTNqK4SyB43xdaVIsAk05Ow&s'
      }
    ]
  },
  {
    id: 'academias',
    title: 'Academias',
    description: 'Musculação, fitness e atividades físicas.',
    icon: 'Dumbbell',
    items: [
      {
        id: 'forca-total',
        name: 'Academia Força Total',
        description: 'Equipamentos modernos e acompanhamento profissional.',
        location: 'Rua da Alegria, 789',
        phone: '(83) 97777-3333',
        instagram: '@forcatotal_gym',
        hours: '05:00 - 22:00',
        image: 'https://picsum.photos/seed/gym/800/600'
      }
    ]
  },
  {
    id: 'internet',
    title: 'Provedores de Internet',
    description: 'Serviços de internet residencial e comercial.',
    icon: 'Wifi',
    items: [
      {
        id: 'fibra-rt',
        name: 'Rio Tinto Fibra',
        description: 'Internet ultra veloz para seus estudos e lazer.',
        location: 'Centro, Rio Tinto',
        phone: '(83) 3291-0000',
        instagram: '@rtfibra_oficial',
        hours: '08:00 - 18:00',
        image: 'https://picsum.photos/seed/internet/800/600'
      }
    ]
  },
  {
    id: 'saude',
    title: 'Saúde',
    description: 'Postos de saúde, hospitais e clínicas.',
    icon: 'Heart',
    items: [
      {
        id: 'clinica-viver',
        name: 'Clínica Viver Bem',
        description: 'Atendimento médico especializado e exames laboratoriais.',
        location: 'Rua do Hospital, s/n',
        phone: '(83) 3291-5555',
        instagram: '@viverbem_clinica',
        hours: '07:00 - 17:00',
        image: 'https://picsum.photos/seed/health/800/600'
      }
    ]
  },
  {
    id: 'comercio',
    title: 'Comércio',
    description: 'Lojas, comércios e serviços diversos.',
    icon: 'MapPin',
    items: [
      {
        id: 'livraria-campus',
        name: 'Livraria do Campus',
        description: 'Papelaria, livros técnicos e xerox.',
        location: 'Em frente ao Campus IV',
        phone: '(83) 96666-4444',
        instagram: '@livrariacampus_rt',
        hours: '08:00 - 18:00',
        image: 'https://picsum.photos/seed/books/800/600'
      }
    ]
  }
];

export const HOUSING: HousingOption[] = [
  {
    id: 'h1',
    type: 'Aluguel',
    title: 'Casa Próxima ao Campus',
    price: 'R$ 800,00',
    location: 'Rua das Palmeiras, Centro',
    contact: '(83) 99999-0000',
    description: 'Casa com 2 quartos, sala, cozinha e banheiro. Ótima localização.'
  },
  {
    id: 'h2',
    type: 'Quarto',
    title: 'Quarto em República',
    price: 'R$ 400,00',
    location: 'Rua da Alegria, Centro',
    contact: '(83) 98888-1111',
    description: 'Quarto individual em casa compartilhada com outros estudantes. Contas inclusas.'
  },
  {
    id: 'h3',
    type: 'Aluguel',
    title: 'Apartamento Mobiliado',
    price: 'R$ 1.200,00',
    location: 'Av. Principal, Rio Tinto',
    contact: '(83) 97777-2222',
    description: 'Apartamento com 1 quarto, mobiliado, ideal para quem busca praticidade.'
  }
];
