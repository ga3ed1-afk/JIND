export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  discount?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum Category {
  ALL = 'الكل',
  PHONES = 'هواتف وأجهزة لوحية',
  FASHION = 'أزياء',
  HOME = 'المنزل والمكتب',
  COMPUTING = 'كمبيوتر',
  GAMING = 'ألعاب فيديو',
  SCHOOL = 'لوازم مدرسية',
  LIBRARIES = 'مكتبات'
}