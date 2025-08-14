import React, { useState, useEffect } from 'react';
import { Product, Bill } from '../types';
import { getProducts, getBills } from '../utils/storage';
import { Package, DollarSign, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    setProducts(getProducts());
    setBills(getBills());
  }, []);

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockItems = products.filter(product => product.stock <= 10).length;
  const outOfStockItems = products.filter(product => product.stock === 0).length;
  
  const todayBills = bills.filter(bill => {
    const today = new Date();
    const billDate = new Date(bill.date);
    return billDate.toDateString() === today.toDateString();
  });
  
  const todayRevenue = todayBills.reduce((sum, bill) => sum + bill.total, 0);
  const totalRevenue = bills.reduce((sum, bill) => sum + bill.total, 0);

  const recentBills = bills
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of your inventory and sales</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-3xl font-bold text-gray-800">{totalProducts}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Stock</p>
                <p className="text-3xl font-bold text-gray-800">{totalStock}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Revenue</p>
                <p className="text-3xl font-bold text-gray-800">${todayRevenue.toFixed(2)}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-800">${totalRevenue.toFixed(2)}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stock Alerts */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <AlertTriangle className="mr-2 h-5 w-5 text-orange-500" />
                Stock Alerts
              </h2>
            </div>
            <div className="p-6">
              {lowStockItems > 0 || outOfStockItems > 0 ? (
                <div className="space-y-4">
                  {outOfStockItems > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center text-red-800 mb-1">
                        <AlertTriangle className="mr-2 h-4 w-4" />
                        <span className="font-medium">Out of Stock</span>
                      </div>
                      <p className="text-red-700">{outOfStockItems} products are completely out of stock</p>
                    </div>
                  )}
                  {lowStockItems > 0 && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <div className="flex items-center text-orange-800 mb-1">
                        <AlertTriangle className="mr-2 h-4 w-4" />
                        <span className="font-medium">Low Stock</span>
                      </div>
                      <p className="text-orange-700">{lowStockItems} products are running low on stock (≤10 items)</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Package className="mx-auto h-12 w-12 text-gray-300 mb-2" />
                  <p className="text-gray-600">All products are well stocked!</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Bills */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <ShoppingCart className="mr-2 h-5 w-5 text-blue-500" />
                Recent Bills
              </h2>
            </div>
            <div className="p-6">
              {recentBills.length > 0 ? (
                <div className="space-y-4">
                  {recentBills.map(bill => (
                    <div key={bill.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-800">Bill #{bill.id}</span>
                        <span className="text-green-600 font-semibold">${bill.total.toFixed(2)}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>{new Date(bill.date).toLocaleDateString()} at {new Date(bill.date).toLocaleTimeString()}</p>
                        <p>{bill.items.length} items</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingCart className="mx-auto h-12 w-12 text-gray-300 mb-2" />
                  <p className="text-gray-600">No bills generated yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Today's Summary</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{todayBills.length}</div>
                <div className="text-sm text-gray-600">Bills Generated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {todayBills.reduce((sum, bill) => sum + bill.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0)}
                </div>
                <div className="text-sm text-gray-600">Items Sold</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">${todayRevenue.toFixed(2)}</div>
                <div className="text-sm text-gray-600">Revenue</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;