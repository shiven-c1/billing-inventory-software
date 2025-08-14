import { Product, Bill } from '../types';

const PRODUCTS_KEY = 'inventory_products';
const BILLS_KEY = 'inventory_bills';

export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(PRODUCTS_KEY);
  return stored ? JSON.parse(stored) : getDefaultProducts();
};

export const saveProducts = (products: Product[]): void => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const getBills = (): Bill[] => {
  const stored = localStorage.getItem(BILLS_KEY);
  return stored ? JSON.parse(stored).map((bill: any) => ({
    ...bill,
    date: new Date(bill.date)
  })) : [];
};

export const saveBills = (bills: Bill[]): void => {
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
};

const getDefaultProducts = (): Product[] => [
  {
    id: '1',
    name: 'Fresh Apples',
    price: 3.99,
    stock: 50,
    image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Fruits',
    description: 'Fresh red apples'
  },
  {
    id: '2',
    name: 'Organic Bananas',
    price: 2.49,
    stock: 75,
    image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Fruits',
    description: 'Organic ripe bananas'
  },
  {
    id: '3',
    name: 'Fresh Milk',
    price: 4.99,
    stock: 30,
    image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Dairy',
    description: 'Fresh whole milk'
  },
  {
    id: '4',
    name: 'Whole Wheat Bread',
    price: 3.49,
    stock: 25,
    image: 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Bakery',
    description: 'Fresh whole wheat bread'
  },
  {
    id: '5',
    name: 'Farm Eggs',
    price: 5.99,
    stock: 40,
    image: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Dairy',
    description: 'Fresh farm eggs'
  },
  {
    id: '6',
    name: 'Orange Juice',
    price: 6.49,
    stock: 20,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Beverages',
    description: 'Fresh orange juice'
  },
  {
    id: '7',
    name: 'Tomatoes',
    price: 4.29,
    stock: 35,
    image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Vegetables',
    description: 'Fresh red tomatoes'
  },
  {
    id: '8',
    name: 'Chicken Breast',
    price: 12.99,
    stock: 15,
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Meat',
    description: 'Fresh chicken breast'
  }
];