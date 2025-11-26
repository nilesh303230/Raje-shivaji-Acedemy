import React, { useState } from 'react';
import { User, Lock, Image, Type, Save, LayoutDashboard, LogOut } from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'images'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-10 text-amber-500">Admin Panel</h2>
        
        <nav className="flex-1 space-y-4">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('content')}
            className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'content' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <Type size={20} />
            <span>Content & Tags</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('images')}
            className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'images' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
          >
            <Image size={20} />
            <span>Images & Icons</span>
          </button>
        </nav>

        <button 
          onClick={onLogout}
          className="flex items-center space-x-3 text-red-400 hover:text-red-300 mt-auto pt-6 border-t border-slate-700"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            {activeTab === 'dashboard' && 'Dashboard Overview'}
            {activeTab === 'content' && 'Manage Content'}
            {activeTab === 'images' && 'Media Library'}
          </h1>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
            <User size={18} className="text-slate-500" />
            <span className="font-medium">Administrator</span>
          </div>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="text-blue-800 font-semibold mb-2">Total Inquiries</h3>
                <p className="text-4xl font-bold text-blue-900">1,248</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="text-green-800 font-semibold mb-2">Active Courses</h3>
                <p className="text-4xl font-bold text-green-900">4</p>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                <h3 className="text-amber-800 font-semibold mb-2">New Applications</h3>
                <p className="text-4xl font-bold text-amber-900">15</p>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h3 className="font-semibold text-lg mb-4">Edit Hero Section</h3>
                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Title (English)</label>
                    <input type="text" className="w-full p-2 border rounded-lg" defaultValue="Shape Your Destiny" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Title (Marathi)</label>
                    <input type="text" className="w-full p-2 border rounded-lg" defaultValue="आपले भविष्य घडवा" />
                  </div>
                </div>
              </div>
              <div>
                <button className="bg-slate-900 text-white px-6 py-2 rounded-lg flex items-center space-x-2 hover:bg-slate-800">
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          )}
          
          {activeTab === 'images' && (
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="group relative aspect-square bg-slate-100 rounded-lg overflow-hidden border hover:border-amber-500 cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400">Image {i}</div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="text-white font-medium">Change</span>
                    </div>
                  </div>
                ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
