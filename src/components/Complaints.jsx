import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
import { supabase } from '../supabaseClient';

const Complaints = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    campus: 'Nipa Campus',
    category: 'Electricity / Lights',
    details: ''
  });

  const campuses = ["Nipa Campus", "Gulshan Campus", "Bahadurabad Campus", "Johar Campus"];
  const categories = ["Electricity / Lights", "Furniture / Maintenance", "IT Support", "Water / Cleanliness"];

  const fetchTickets = async () => {
    const { data, error } = await supabase
      .from('complaints') // Aapke table ka naam
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setTickets(data);
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Data format: Campus aur Category ko description mein merge kar rahe hain unique look ke liye
      const { error } = await supabase.from('complaints').insert([{
        user_name: formData.campus, // Hum campus ko user_name ki jagah save kar sakte hain ya description mein
        description: formData.category + ": " + formData.details,
        status: 'Submitted'
      }]);
      if (error) throw error;
      alert("Ticket Raised Successfully!");
      setFormData({ ...formData, details: '' });
      fetchTickets();
    } catch (err) { alert(err.message); }
    finally { setLoading(false); }
  };

  const deleteTicket = async (id) => {
    if (window.confirm("Close this ticket?")) {
      await supabase.from('complaints').delete().eq('id', id);
      fetchTickets();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-12">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">Help Desk</h1>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Submit a ticket and track status</p>
        </div>
        <button onClick={() => navigate('/dashboard')} className="bg-white px-6 py-2 rounded-2xl font-bold shadow-sm border border-slate-200">← Back</button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Unique Input Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <h2 className="text-xl font-black text-slate-800 mb-8 uppercase flex items-center gap-2">
               <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">✎</span> Raise Ticket
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Location</label>
                <select className="w-full p-4 mt-1 bg-slate-50 rounded-2xl border-none outline-none font-bold text-slate-700"
                  value={formData.campus} onChange={e => setFormData({...formData, campus: e.target.value})}>
                  {campuses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Category</label>
                <select className="w-full p-4 mt-1 bg-slate-50 rounded-2xl border-none outline-none font-bold text-slate-700"
                  value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Issue Details</label>
                <textarea placeholder="Explain the problem..." required className="w-full p-4 mt-1 bg-slate-50 rounded-2xl border-none outline-none h-32 text-sm"
                  value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})} />
              </div>

              <button disabled={loading} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">
                {loading ? "SENDING..." : "Submit Ticket"}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Ticket History History */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-slate-800 uppercase tracking-tighter flex items-center gap-2">
               🕒 Ticket History <span className="bg-slate-200 text-slate-600 px-3 py-0.5 rounded-full text-[10px]">{tickets.length}</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tickets.map(ticket => (
              <div key={ticket.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-md hover:shadow-xl transition-all">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-300 font-bold uppercase">{new Date(ticket.created_at).toLocaleDateString()}</span>
                    <span className="text-[11px] text-blue-600 font-black italic mt-1">📍 {ticket.user_name}</span>
                  </div>
                  <span className="bg-amber-100 text-amber-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase">{ticket.status}</span>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-black text-slate-800 uppercase leading-tight mb-2">
                    {ticket.description.split(': ')[0]}
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[11px] text-slate-500 italic leading-relaxed">
                      "{ticket.description.split(': ')[1] || 'No additional details'}"
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-slate-50 text-slate-400 py-2 rounded-xl text-[10px] font-bold uppercase">View</button>
                  <button onClick={() => deleteTicket(ticket.id)} className="flex-1 bg-red-50 text-red-400 py-2 rounded-xl text-[10px] font-bold uppercase hover:bg-red-500 hover:text-white transition-all">Delete</button>
                </div>
              </div>
            ))}

            {tickets.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 rounded-3xl">
                <p className="text-slate-300 font-black uppercase text-xs tracking-widest">No Active Tickets</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complaints;