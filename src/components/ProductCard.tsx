import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Package } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  showStock?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, showStock = false }) => {
  const isOutOfStock = product.stock === 0;

  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 ${isOutOfStock ? 'opacity-60' : ''}`}>
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {showStock && (
          <div className="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center">
            <Package size={14} className="mr-1" />
            <span className="text-sm font-medium">{product.stock}</span>
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">OUT OF STOCK</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-green-600">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center ${
              isOutOfStock
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
            }`}
          >
            <ShoppingCart size={16} className="mr-2" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;