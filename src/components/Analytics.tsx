import React, { useState, useEffect } from 'react';
import { Product, Bill } from '../types';
import { getProducts, getBills } from '../utils/storage';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  Package,
  ShoppingCart,
  Calendar,
  Target,
  Award,
  Activity
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    setProducts(getProducts());
    setBills(getBills());
  }, []);

  // Calculate date range
  const getDateRange = () => {
    const now = new Date();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    return { startDate, endDate: now };
  };

  const { startDate, endDate } = getDateRange();
  const filteredBills = bills.filter(bill => {
    const billDate = new Date(bill.date);
    return billDate >= startDate && billDate <= endDate;
  });

  // Key Metrics
  const totalRevenue = filteredBills.reduce((sum, bill) => sum + bill.total, 0);
  const totalOrders = filteredBills.length;
  const totalItemsSold = filteredBills.reduce((sum, bill) => 
    sum + bill.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
  );
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Daily Sales Data
  const dailySalesData = () => {
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const data = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(endDate.getTime() - i * 24 * 60 * 60 * 1000);
      const dayBills = filteredBills.filter(bill => {
        const billDate = new Date(bill.date);
        return billDate.toDateString() === date.toDateString();
      });
      
      const revenue = dayBills.reduce((sum, bill) => sum + bill.total, 0);
      const orders = dayBills.length;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        revenue: revenue,
        orders: orders,
        items: dayBills.reduce((sum, bill) => 
          sum + bill.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
        )
      });
    }
    
    return data;
  };

  // Top Products
  const topProductsData = () => {
    const productSales: { [key: string]: { name: string; quantity: number; revenue: number } } = {};
    
    filteredBills.forEach(bill => {
      bill.items.forEach(item => {
        if (!productSales[item.product.id]) {
          productSales[item.product.id] = {
            name: item.product.name,
            quantity: 0,
            revenue: 0
          };
        }
        productSales[item.product.id].quantity += item.quantity;
        productSales[item.product.id].revenue += item.product.price * item.quantity;
      });
    });
    
    return Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);
  };

  // Category Sales
  const categorySalesData = () => {
    const categorySales: { [key: string]: number } = {};
    
    filteredBills.forEach(bill => {
      bill.items.forEach(item => {
        if (!categorySales[item.product.category]) {
          categorySales[item.product.category] = 0;
        }
        categorySales[item.product.category] += item.product.price * item.quantity;
      });
    });
    
    return Object.entries(categorySales).map(([category, revenue]) => ({
      name: category,
      value: revenue
    }));
  };

  // Stock Analysis
  const stockAnalysisData = () => {
    const stockLevels = {
      'Out of Stock': products.filter(p => p.stock === 0).length,
      'Low Stock (1-10)': products.filter(p => p.stock > 0 && p.stock <= 10).length,
      'Medium Stock (11-50)': products.filter(p => p.stock > 10 && p.stock <= 50).length,
      'High Stock (50+)': products.filter(p => p.stock > 50).length,
    };
    
    return Object.entries(stockLevels).map(([level, count]) => ({
      name: level,
      value: count
    }));
  };

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

  const dailySales = dailySalesData();
  const topProducts = topProductsData();
  const categorySales = categorySalesData();
  const stockAnalysis = stockAnalysisData();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <Activity className="mr-3" />
              Business Analytics
            </h1>
            <p className="text-gray-600 mt-1">Comprehensive insights into your business performance</p>
          </div>
          
          {/* Time Range Selector */}
          <div className="mt-4 sm:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-800">${totalRevenue.toFixed(2)}</p>
                <p className="text-sm text-green-600 mt-1">
                  <TrendingUp className="inline w-4 h-4 mr-1" />
                  {timeRange} period
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-3xl font-bold text-gray-800">{totalOrders}</p>
                <p className="text-sm text-blue-600 mt-1">
                  <ShoppingCart className="inline w-4 h-4 mr-1" />
                  Completed orders
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Items Sold</p>
                <p className="text-3xl font-bold text-gray-800">{totalItemsSold}</p>
                <p className="text-sm text-purple-600 mt-1">
                  <Package className="inline w-4 h-4 mr-1" />
                  Total quantity
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-3xl font-bold text-gray-800">${averageOrderValue.toFixed(2)}</p>
                <p className="text-sm text-orange-600 mt-1">
                  <Target className="inline w-4 h-4 mr-1" />
                  Per transaction
                </p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Sales Chart */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="mr-2" />
              Daily Sales Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'revenue' ? `$${value}` : value,
                    name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Items'
                  ]}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="orders" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Sales Pie Chart */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Award className="mr-2" />
              Sales by Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="mr-2" />
              Top Selling Products
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip formatter={(value, name) => [
                  name === 'revenue' ? `$${value}` : value,
                  name === 'revenue' ? 'Revenue' : 'Quantity'
                ]} />
                <Legend />
                <Bar dataKey="revenue" fill="#3B82F6" />
                <Bar dataKey="quantity" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Stock Analysis */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Package className="mr-2" />
              Inventory Stock Levels
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stockAnalysis}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stockAnalysis.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-sm p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Performance Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{products.length}</div>
              <div className="text-blue-100">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {products.filter(p => p.stock > 0).length}
              </div>
              <div className="text-blue-100">Products in Stock</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {((products.filter(p => p.stock > 0).length / products.length) * 100).toFixed(1)}%
              </div>
              <div className="text-blue-100">Stock Availability</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;