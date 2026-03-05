import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0057a8] bg-opacity-5"> 
      {/* Unique Sidebar-Top Hybrid Header */}
      <header className="bg-white border-b-4 border-[#66b032] px-8 py-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-black text-[#0057a8] tracking-tighter">SMIT <span className="text-[#66b032]">HUB</span></h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Student Management & Resource Portal</p>
        </div>
        <button onClick={() => navigate('/login')} className="mt-4 md:mt-0 text-[#0057a8] font-bold border-2 border-[#0057a8] px-6 py-2 rounded-full hover:bg-[#0057a8] hover:text-white transition-all">
          LOGOUT
        </button>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        {/* Horizontal Feature Sections instead of simple boxes */}
        <div className="space-y-6">
          
          {/* Lost & Found - Wide Banner Style */}
          <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-md overflow-hiddenborder-t-8 border-[#0057a8] hover:shadow-2xl transition-all">
            <div className="text-6xl bg-blue-50 p-6 rounded-2xl">🔎</div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-800">Lost something? We'll help find it!</h2>
              <p className="text-gray-500 mt-1">Search through campus-wide listings or post your found items.</p>
            </div>
            <button onClick={() => navigate('/lost-found')} className="bg-[#0057a8] text-white px-10 py-4 rounded-2xl font-black shadow-lg hover:brightness-110">
              EXPLORE ITEMS
            </button>
          </div>

          {/* Two-Column Grid for others */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Complaints - Modern Flat Style */}
            <div className="bg-[#66b032] rounded-3xl p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-2">Campus Support</h3>
                <p className="opacity-90 mb-6">Report IT, Water, or Maintenance issues instantly.</p>
                <button onClick={() => navigate('/complaints')} className="bg-white text-[#66b032] px-8 py-3 rounded-xl font-bold">
                  SUBMIT TICKET
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 text-9xl opacity-20 transform group-hover:rotate-12 transition-transform">🛠️</div>
            </div>

            {/* Volunteer - High Contrast Style */}
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-gray-200 flex flex-col justify-between hover:border-[#0057a8] transition-all">
              <div>
                <span className="bg-blue-100 text-[#0057a8] px-4 py-1 rounded-full text-xs font-black uppercase">Earn Points</span>
                <h3 className="text-2xl font-bold text-gray-800 mt-3">Volunteer Squad</h3>
                <p className="text-gray-500 mt-2">Register with Roll No & download your Official ID Card.</p>
              </div>
              <button onClick={() => navigate('/volunteer')} className="mt-8 border-2 border-[#0057a8] text-[#0057a8] py-4 rounded-2xl font-bold hover:bg-gray-50">
                JOIN THE TEAM
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;