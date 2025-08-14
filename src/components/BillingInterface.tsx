import React, { useState, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Product, CartItem, Bill } from '../types';
import { getProducts, saveProducts, getBills, saveBills } from '../utils/storage';
import ProductCard from './ProductCard';
import Cart from './Cart';
import BillModal, { BillToPrint } from './BillModal';
import { ShoppingCart, Search, Filter } from 'lucide-react';

const BillingInterface: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [generatedBill, setGeneratedBill] = useState<Bill | null>(null);
  const [showBillModal, setShowBillModal] = useState(false);
  const billRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: Product) => {
    if (product.stock === 0) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        if (existingItem.quantity < product.stock) {
          return prevCart.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return prevCart;
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(quantity, item.product.stock) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const generateBill = () => {
    if (cart.length === 0) return;

    // Create customer info (you can add a form for this)
    const customerName = prompt('Customer Name (optional):') || '';
    const customerPhone = prompt('Customer Phone (optional):') || '';

    const bill: Bill = {
      id: Date.now().toString(),
      date: new Date(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      customerName,
      customerPhone,
    };

    // Store the bill for modal display
    setGeneratedBill(bill);
    setShowBillModal(true);
    setIsCartOpen(false);
  };

  const handlePrintBill = useReactToPrint({
    content: () => billRef.current,
    documentTitle: `Bill-${generatedBill?.id}`,
  });

  const confirmBill = () => {
    if (!generatedBill) return;

    // Update inventory and save bill
    const updatedProducts = products.map(product => {
      const cartItem = generatedBill.items.find(item => item.product.id === product.id);
      if (cartItem) {
        return { ...product, stock: product.stock - cartItem.quantity };
      }
      return product;
    });

    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    
    const bills = getBills();
    saveBills([...bills, generatedBill]);

    // Clear cart and close modal
    setCart([]);
    setShowBillModal(false);
    setGeneratedBill(null);
    
    alert('Transaction completed successfully! Inventory has been updated.');
  };

  const cancelTransaction = () => {
    setCart([]);
    setShowBillModal(false);
    setGeneratedBill(null);
    alert('Transaction cancelled. Cart has been cleared.');
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Billing Interface</h1>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <ShoppingCart className="mr-2" />
              Cart
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Search and Filter */}
          <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              showStock={true}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={64} className="mx-auto" />
            </div>
            <p className="text-gray-600">No products found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Cart */}
      <Cart
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onGenerateBill={generateBill}
        isOpen={isCartOpen}
      />

      {/* Cart Backdrop */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Bill Modal */}
      {showBillModal && generatedBill && (
        <BillModal
          bill={generatedBill}
          onClose={() => setShowBillModal(false)}
          onPrint={() => {
            handlePrintBill();
            confirmBill();
          }}
          onCancel={cancelTransaction}
        />
      )}

      {/* Hidden Bill Component for Printing */}
      <div style={{ display: 'none' }}>
        {generatedBill && <BillToPrint ref={billRef} bill={generatedBill} />}
      </div>
    </div>
  );
};

export default BillingInterface;