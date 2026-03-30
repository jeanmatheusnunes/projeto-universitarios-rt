export interface Course {
  id: string;
  name: string;
  coordinator: string;
  description: string;
  objectives: string;
  careerAreas: string[];
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  location: string;
  phone: string;
  instagram: string;
  hours: string;
  image: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: ServiceItem[];
}

export interface HousingOption {
  id: string;
  type: 'Aluguel' | 'Quarto';
  title: string;
  price: string;
  location: string;
  contact: string;
  description: string;
}
