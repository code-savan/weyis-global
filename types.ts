
export enum UserLocation {
  NIGERIA = 'NIGERIA',
  INTERNATIONAL = 'INTERNATIONAL'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  benefits: string[];
  description: string;
  image: string;
  category: string;
  foreverUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}
