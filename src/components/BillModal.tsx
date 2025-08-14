import React, { forwardRef } from 'react';
import { Bill } from '../types';
import { Receipt, Calendar, Hash, Package } from 'lucide-react';

interface BillModalProps {
  bill: Bill;
  onClose: () => void;
  onPrint: () => void;
  onCancel: () => void;
}

export const BillToPrint = forwardRef<HTMLDivElement, { bill: Bill }>(({ bill }, ref) => (
  <div ref={ref} className="max-w-md mx-auto bg-white p-8 font-mono text-sm">
    <div className="text-center border-b-2 border-black pb-4 mb-6">
      <h1 className="text-2xl font-bold mb-2">INVOICE</h1>
      <div className="text-lg font-semibold">Your Business Name</div>
      <div className="text-xs mt-2">
        123 Business Street<br />
        City, State 12345<br />
        Phone: (555) 123-4567
      </div>
    </div>

    <div className="mb-6 space-y-2">
      <div className="flex justify-between">
        <span className="font-semibold">Invoice #:</span>
        <span>{bill.id}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-semibold">Date:</span>
        <span>{new Date(bill.date).toLocaleDateString()}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-semibold">Time:</span>
        <span>{new Date(bill.date).toLocaleTimeString()}</span>
      </div>
      {bill.customerName && (
        <div className="flex justify-between">
          <span className="font-semibold">Customer:</span>
          <span>{bill.customerName}</span>
        </div>
      )}
      {bill.customerPhone && (
        <div className="flex justify-between">
          <span className="font-semibold">Phone:</span>
          <span>{bill.customerPhone}</span>
        </div>
      )}
    </div>

    <div className="border-t-2 border-b-2 border-black py-2 mb-4">
      <div className="flex justify-between font-bold">
        <span className="w-1/2">ITEM</span>
        <span className="w-1/6 text-center">QTY</span>
        <span className="w-1/6 text-center">PRICE</span>
        <span className="w-1/6 text-right">TOTAL</span>
      </div>
    </div>

    <div className="space-y-2 mb-6">
      {bill.items.map((item, index) => (
        <div key={index} className="flex justify-between text-xs">
          <span className="w-1/2 truncate">{item.product.name}</span>
          <span className="w-1/6 text-center">{item.quantity}</span>
          <span className="w-1/6 text-center">${item.product.price.toFixed(2)}</span>
          <span className="w-1/6 text-right">${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
      ))}
    </div>

    <div className="border-t-2 border-black pt-4">
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold">TOTAL:</span>
        <span className="text-2xl font-bold">${bill.total.toFixed(2)}</span>
      </div>
    </div>

    <div className="text-center mt-8 text-xs">
      <p>Thank you for your business!</p>
      <p className="mt-2">Please keep this receipt for your records</p>
    </div>
  </div>
));

const BillModal: React.FC<BillModalProps> = ({ bill, onClose, onPrint, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Receipt className="mr-3" size={24} />
              <h2 className="text-xl font-bold">Bill Generated Successfully</h2>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        {/* Bill Preview */}
        <div className="p-6">
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <Hash className="text-blue-600 mr-3" size={20} />
                <div>
                  <div className="text-sm text-gray-600">Bill Number</div>
                  <div className="font-semibold">#{bill.id}</div>
                </div>
              </div>
              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <Calendar className="text-green-600 mr-3" size={20} />
                <div>
                  <div className="text-sm text-gray-600">Date & Time</div>
                  <div className="font-semibold">
                    {new Date(bill.date).toLocaleDateString()} {new Date(bill.date).toLocaleTimeString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <Package className="text-purple-600 mr-3" size={20} />
                <div>
                  <div className="text-sm text-gray-600">Total Items</div>
                  <div className="font-semibold">{bill.items.reduce((sum, item) => sum + item.quantity, 0)}</div>
                </div>
              </div>
            </div>

            {/* Items List */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="bg-gray-100 px-6 py-3 border-b">
                <h3 className="font-semibold text-gray-800">Items Purchased</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {bill.items.map((item, index) => (
                  <div key={index} className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg mr-4"
                      />
                      <div>
                        <div className="font-medium text-gray-800">{item.product.name}</div>
                        <div className="text-sm text-gray-600">${item.product.price.toFixed(2)} each</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Qty: {item.quantity}</div>
                      <div className="text-lg font-bold text-green-600">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 px-6 py-4 border-t-2 border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-800">Total Amount:</span>
                  <span className="text-3xl font-bold text-green-600">${bill.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onPrint}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
            >
              <Receipt className="mr-2" size={20} />
              Print Bill
            </button>
            <button
              onClick={onCancel}
              className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Cancel Transaction
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillModal;