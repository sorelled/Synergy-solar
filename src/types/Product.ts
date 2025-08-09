export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    image?: string;
    inStock: boolean;
    createdAt: Date;
  }
  
  export interface Category {
    id: string;
    name: string;
    description: string;
    icon: string;
  }