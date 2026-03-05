import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('lost-found');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Data Fetcher - Memozied to prevent the red line warning
  const refreshData = useCallback(async (tab) => {
    let tableName = '';
    if (tab === 'lost-found') tableName = 'lost_found_items';
    else if (tab === 'complaints') tableName = 'complaints';
    else if (tab === 'volunteers') tableName = 'volunteers';
    else if (tab === 'users') tableName = 'profiles'; 

    // Fetching data without strict ordering to avoid "column not found" errors
    const { data: result, error } = await supabase
      .from(tableName)
      .select('*');

    if (!error) {
      // Sorting manually in JavaScript to avoid SQL errors if created_at is missing
      const sortedData = result?.sort((a, b) => {
        if (a.created_at && b.created_at) {
          return new Date(b.created_at) - new Date(a.created_at);
        }
        return 0;
      });
      setData(sortedData || []);
    } else {
      console.error("Supabase Error:", error.message);
      setData([]);
    }
  }, []);

  // 2. Lifecycle Hook - Loads data whenever tab changes
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await refreshData(activeTab);
      setLoading(false);
    };
    init();
  }, [activeTab, refreshData]);

  // 3. Status Update Logic (Resolve/Accept)
  const handleAction = async (id) => {
    let tableName = activeTab === 'lost-found' ? 'lost_found_items' : activeTab === 'complaints' ? 'complaints' : 'volunteers';
    const newStatus = activeTab === 'volunteers' ? 'accepted' : 'resolved';

    const { error } = await supabase.from(tableName).update({ status: newStatus }).eq('id', id);
    if (!error) refreshData(activeTab);
  };

  // 4. Delete Entry or User
  const handleDelete = async (id) => {
    if (window.confirm("Kiya aap waqayi isay hamesha ke liye delete karna chahti hain?")) {
      let tableName = activeTab === 'users' ? 'profiles' : (activeTab === 'lost-found' ? 'lost_found_items' : activeTab === 'complaints' ? 'complaints' : 'volunteers');
      const { error } = await supabase.from(tableName).delete().eq('id', id);
      if (!error) refreshData(activeTab);
    }
  };

  // 5. Logout System
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload(); 
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans">
      
      {/* SIDEBAR */}
      <div className="w-72 bg-[#1e293b] text-white p-8 hidden md:flex flex-col shadow-2xl">
        <h2 className="text-3xl font-black italic mb-12 text-blue-400 tracking-tighter uppercase leading-none">Admin<br/>Portal</h2>
        
        <nav className="space-y-4 flex-1">
          {[
            { id: 'lost-found', label: 'Lost & Found', icon: '🔍', color: 'bg-blue-600' },
            { id: 'complaints', label: 'Complaints', icon: '⚠️', color: 'bg-red-600' },
            { id: 'volunteers', label: 'Volunteers', icon: '👥', color: 'bg-green-600' },
            { id: 'users', label: 'Users Auth', icon: '🛡️', color: 'bg-purple-600' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left p-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.15em] transition-all flex items-center gap-3 ${activeTab === tab.id ? `${tab.color} shadow-lg scale-105` : 'hover:bg-gray-800 text-gray-400'}`}>
              <span className="text-lg">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="mt-auto p-4 rounded-2xl font-black text-[11px] uppercase tracking-widest text-red-400 hover:bg-red-900/20 transition-all flex items-center gap-3">
          🚪 Exit System
        </button>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-black text-[#1e293b] uppercase italic tracking-tighter leading-none">
              {activeTab.replace('-', ' ')}
            </h1>
            <p className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.4em] mt-3">Saylani Hub Management</p>
          </div>
          <button onClick={() => refreshData(activeTab)} className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-blue-50 hover:bg-blue-50 transition-all font-black text-[10px] uppercase flex items-center gap-2">
            <span>🔄</span> Refresh
          </button>
        </div>

        {/* HEADER BAR */}
        <div className="hidden lg:grid grid-cols-6 bg-[#1e293b] text-white p-6 rounded-[2rem] mb-8 text-[10px] font-black uppercase tracking-widest shadow-2xl">
          <span className="pl-4">Identity / Title</span>
          <span className="text-center">Contact Info</span>
          <span className="text-center">Campus / Date</span>
          <span className="text-center">Activity / Role</span>
          <span className="text-center">Status</span>
          <span className="text-right pr-6">Actions</span>
        </div>

        {loading ? (
          <p className="text-center py-32 font-black text-gray-300 animate-pulse text-2xl uppercase tracking-[0.5em] italic">Loading Database...</p>
        ) : (
          <div className="space-y-5">
            {data.map((item) => (
              <div key={item.id} className="bg-white p-7 rounded-[3rem] shadow-sm border border-white grid grid-cols-1 lg:grid-cols-6 items-center gap-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-400">
                
                {/* 1. Name Section */}
                <div className="pl-3">
                  <span className="font-black text-[#1e293b] text-xl uppercase italic leading-none block truncate">
                    {activeTab === 'users' 
                      ? (item.full_name || item.display_name || (item.email ? item.email.split('@')[0] : "Authorized User")) 
                      : (item.title || item.name || item.subject || "No Title")}
                  </span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">
                    {item.email || `ID: ${item.id.toString().slice(0,8)}`}
                  </span>
                </div>

                {/* 2. Contact Section */}
                <div className="text-center">
                  <p className="text-[11px] text-gray-500 font-bold italic truncate">
                    {item.phone || item.user_phone || item.description?.slice(0, 20) || "No Details"}
                  </p>
                </div>

                {/* 3. Campus / Joined Date */}
                <div className="text-center">
                   <span className="text-[10px] font-black text-blue-500 uppercase italic">
                     {item.location || (item.created_at ? new Date(item.created_at).toLocaleDateString() : "---")}
                   </span>
                </div>

                {/* 4. Activity / Role Section */}
                <div className="text-center text-[10px] text-gray-400 font-bold uppercase">
                   {activeTab === 'users' ? (item.role || "User") : (item.event || 'Recent')}
                </div>

                {/* 5. Status Badge */}
                <div className="text-center">
                  <span className={`text-[10px] font-black uppercase italic px-4 py-2 rounded-full border ${
                    ['resolved', 'accepted', 'admin'].includes(item.status?.toLowerCase() || item.role?.toLowerCase()) ? 'text-green-500 border-green-100 bg-green-50' : 'text-orange-400 border-orange-100 bg-orange-50'
                  }`}>
                    ● {item.status || item.role || (activeTab === 'users' ? 'Active' : 'Pending')}
                  </span>
                </div>

                {/* 6. Action Buttons */}
                <div className="flex justify-end gap-3 pr-2">
                  {activeTab !== 'users' && !['resolved', 'accepted'].includes(item.status?.toLowerCase()) && (
                    <button onClick={() => handleAction(item.id)} className={`text-[10px] font-black px-6 py-3 rounded-2xl uppercase transition-all shadow-md ${activeTab === 'volunteers' ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                      {activeTab === 'volunteers' ? 'Accept' : 'Resolve'}
                    </button>
                  )}
                  <button onClick={() => handleDelete(item.id)} className="bg-white text-red-500 border-2 border-red-50 text-[10px] font-black px-6 py-3 rounded-2xl hover:bg-red-500 hover:text-white transition-all uppercase shadow-sm">
                    Delete
                  </button>
                </div>

              </div>
            ))}
            {data.length === 0 && (
              <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                <p className="font-black text-gray-300 italic uppercase tracking-[0.2em]">Database is empty for {activeTab}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;