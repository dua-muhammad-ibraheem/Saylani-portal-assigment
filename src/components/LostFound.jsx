import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const UserLostFound = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', 
    phone: '', 
    location: 'Saylani Johar Campus', 
    description: '', 
    type: 'LOST'
  });

  // Data Fetch karne ke liye
  useEffect(() => {
    const getItems = async () => {
      const { data, error } = await supabase
        .from('lost_found_items')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) setItems(data || []);
    };
    getItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Sirf text data insert ho raha hai
    const { error } = await supabase
      .from('lost_found_items')
      .insert([{ 
        title: formData.title,
        phone: formData.phone,
        location: formData.location,
        description: formData.description,
        type: formData.type,
        status: 'PENDING'
      }]);

    if (!error) {
      alert("Report Submitted Successfully!");
      setFormData({ title: '', phone: '', location: 'Saylani Johar Campus', description: '', type: 'LOST' });
      window.location.reload(); 
    } else {
      alert("Error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 lg:p-10 flex flex-col lg:flex-row gap-8 font-sans">
      
      {/* LEFT: PREMIUM FORM CARD */}
      <div className="w-full lg:w-96">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-blue-50 sticky top-10">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-[#0057a8] italic uppercase leading-none">New Report</h2>
            <p className="text-gray-400 text-[10px] font-bold mt-2 tracking-widest uppercase">Fill in the details below</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* LOST/FOUND TOGGLE */}
            <div className="flex p-1 bg-gray-100 rounded-2xl">
              {['LOST', 'FOUND'].map(t => (
                <button 
                  key={t} 
                  type="button" 
                  onClick={() => setFormData({...formData, type: t})}
                  className={`flex-1 py-3 rounded-xl font-black text-xs transition-all ${formData.type === t ? 'bg-[#0057a8] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-[#0057a8] ml-2 uppercase">Item Name</label>
              <input type="text" placeholder="What did you lose/find?" 
                className="w-full p-4 bg-gray-50 rounded-2xl border-none text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-[#0057a8] ml-2 uppercase">Contact Number</label>
              <input type="text" placeholder="03xx xxxxxxx" 
                className="w-full p-4 bg-gray-50 rounded-2xl border-none text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-[#0057a8] ml-2 uppercase">Location</label>
              <select className="w-full p-4 bg-gray-50 rounded-2xl border-none text-sm font-bold text-gray-600 outline-none cursor-pointer"
                value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}>
                <option>Saylani Johar Campus</option>
                <option>Saylani Gulshan Campus</option>
                <option>Saylani North Campus</option>
                <option>Saylani Korangi Campus</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-[#0057a8] ml-2 uppercase">Description</label>
              <textarea placeholder="Tell us more about the item..." 
                className="w-full p-4 bg-gray-50 rounded-2xl border-none text-sm font-medium h-28 resize-none outline-none"
                value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
            </div>

            <button type="submit" disabled={loading} 
              className="w-full bg-[#66b032] hover:bg-[#5aa12a] text-white py-5 rounded-2xl font-black uppercase text-sm shadow-xl transition-all active:scale-95 disabled:opacity-50">
              {loading ? "Submitting..." : "Send Report"}
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT: FEED CARDS GRID */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-white flex flex-col justify-betweenhover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black text-white tracking-widest ${item.type === 'LOST' ? 'bg-red-500' : 'bg-green-500'}`}>
                  {item.type}
                </span>
                <div className="flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                  📍 {item.location}
                </div>
              </div>

              <h3 className="text-3xl font-black text-[#0057a8] uppercase leading-none mb-3 tracking-tighter italic">
                {item.title}
              </h3>
              
              <p className="text-gray-400 font-medium text-sm leading-relaxed mb-6">
                "{item.description}"
              </p>
            </div>

            <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-gray-300 uppercase">Contact Owner</span>
                <span className="text-[#0057a8] font-black text-lg tracking-tight">📞 {item.phone}</span>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-xl text-[10px] font-black text-[#0057a8] uppercase italic">
                {item.status}
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="col-span-full h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-[3rem] text-gray-300 font-black uppercase italic tracking-widest">
            No Reports Found
          </div>
        )}
      </div>
    </div>
  );
};

export default UserLostFound;