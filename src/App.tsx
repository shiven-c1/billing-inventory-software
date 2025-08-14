import React, { useState } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Receipt, BarChart3 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import InventoryManagement from './components/InventoryManagement';
import BillingInterface from './components/BillingInterface';
import Analytics from './components/Analytics';

type ActiveTab = 'dashboard' | 'inventory' | 'billing' | 'analytics';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  const navigation = [
    { id: 'dashboard' as const, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory' as const, name: 'Inventory', icon: Package },
    { id: 'billing' as const, name: 'Billing', icon: ShoppingCart },
    { id: 'analytics' as const, name: 'Analytics', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'inventory':
        return <InventoryManagement />;
      case 'billing':
        return <BillingInterface />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Receipt className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-800">InventoryPOS</span>
            </div>

            {/* Navigation Links */}
            <div className="flex space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }`}
                  >
                    <Icon className="mr-2" size={18} />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;