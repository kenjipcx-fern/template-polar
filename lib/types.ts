export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category: string;
  stock: number;
  featured: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  polarProductId?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  currency: string;
  status: 'pending' | 'completed' | 'cancelled';
  customerEmail: string;
  createdAt: Date;
  polarCheckoutId?: string;
}