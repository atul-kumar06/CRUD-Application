import { Check, X } from "lucide-react";
import React from "react";

const UserModel = () => {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-lg shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto border border-gray-800 ">
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white">Add New User</h2>
          <button className="text-gray-400 hover:text-white transition-all">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor=""
                className="block text-gray-300 font-medium mb-2 "
              >
                Name*
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor=""
                className="block text-gray-300 font-medium mb-2 "
              >
                Email
              </label>
              <input
                type="email"
                placeholder="johndoe@example.com"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor=""
                className="block text-gray-300 font-medium mb-2 "
              >
                Telephone Number
              </label>
              <input
                type="tel"
                placeholder="+123456789"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor=""
                className="block text-gray-300 font-medium mb-2 "
              >
                Status
              </label>
              {/* <input
                type="tel"
                placeholder="+123456789"
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              /> */}
              <select className="w-full px-4 py-2.5 bg-gray-800 border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
                <option value="">Active</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 text-gray-300 roudned-lg transition-all active:scale-95  duration-300 cursor-pointer">
              Cancel
            </button>
            <button className="flex-1 flex items-center justify-center  px-4 py-2.5 bg-green-500 border border-gray-700 text-gray-900 roudned-lg transition-all hover:bg-green-700 cursor-pointer active:scale-95  duration-300">
              <Check />
              Add User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModel;
