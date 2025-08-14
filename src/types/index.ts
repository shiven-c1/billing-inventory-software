export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  category: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Bill {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
  customerName?: string;
  customerPhone?: string;
}