import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
import { supabase } from '../supabaseClient';

const Volunteer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', fName: '', rollNo: '', phone: '', event: 'Tech Hackathon', duration: '3 Hours' 
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allPasses, setAllPasses] = useState([]);
  const [editingId, setEditingId] = useState(null); // Edit track karne ke liye

  const fetchPasses = async () => {
    const { data, error } = await supabase
      .from('volunteers')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error) setAllPasses(data);
  };

  useEffect(() => {
    fetchPasses();
  }, []);

  // --- PRINT LOGIC ---
  const handlePrint = (passId) => {
    const printContent = document.getElementById(`pass-${passId}`);
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // Page reload zaroori hai print ke baad UI wapas lane ke liye
  };

  // --- EDIT LOGIC ---
  const handleEdit = (pass) => {
    setEditingId(pass.id);
    setFormData({
      name: pass.name,
      fName: pass.father_name,
      rollNo: pass.roll_no,
      phone: pass.phone,
      event: pass.event,
      duration: pass.duration
    });
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Form par le jayega
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this pass?")) {
      const { error } = await supabase.from('volunteers').delete().eq('id', id);
      if (!error) fetchPasses();
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalImageUrl = allPasses.find(p => p.id === editingId)?.image_url;

      // Agar nayi image upload ki hai
      if (imageFile) {
        const fileName = `${Date.now()}-${imageFile.name}`;
        await supabase.storage.from('volunteer-images').upload(fileName, imageFile);
        const { data } = supabase.storage.from('volunteer-images').getPublicUrl(fileName);
        finalImageUrl = data.publicUrl;
      }

      if (editingId) {
        // UPDATE Existing Record
        const { error } = await supabase.from('volunteers').update({
          name: formData.name,
          father_name: formData.fName,
          roll_no: formData.rollNo,
          phone: formData.phone,
          event: formData.event,
          duration: formData.duration,
          image_url: finalImageUrl
        }).eq('id', editingId);
        if (error) throw error;
        alert("Updated Successfully!");
      } else {
        // INSERT New Record
        if (!imageFile) throw new Error("Please upload photo");
        const { error } = await supabase.from('volunteers').insert([{
          name: formData.name, father_name: formData.fName, roll_no: formData.rollNo,
          phone: formData.phone, event: formData.event, duration: formData.duration, image_url: finalImageUrl
        }]);
        if (error) throw error;
        alert("Saved Successfully!");
      }

      setFormData({ name: '', fName: '', rollNo: '', phone: '', event: 'Tech Hackathon', duration: '3 Hours' });
      setEditingId(null);
      setImageFile(null);
      fetchPasses();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] p-6 flex flex-col items-center">
      <div className="w-full max-w-7xl mb-6 no-print">
        <button onClick={() => navigate('/dashboard')} className="bg-[#66b032]/20 text-[#66b032] px-6 py-2 rounded-xl font-bold border border-[#66b032]/30">
          ← Dashboard
        </button>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-10">
        {/* Form Section */}
        <div className="lg:w-1/3 bg-slate-800/40 p-8 rounded-[2.5rem] border border-white/5 shadow-2xl h-fit no-print">
          <h2 className="text-2xl font-black text-white mb-6 uppercase italic">
            {editingId ? "Edit Volunteer" : "Registration"}
          </h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <input type="text" placeholder="Full Name" required className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none" 
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            
            <input type="text" placeholder="Father Name" required className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none" 
              value={formData.fName} onChange={(e) => setFormData({...formData, fName: e.target.value})} />

            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Roll No" required className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none" 
                value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} />
              <input type="text" placeholder="Phone" required className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none" 
                value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>

            <select className="w-full p-4 rounded-2xl bg-slate-800 text-white border border-white/10 outline-none"
              value={formData.event} onChange={(e) => setFormData({...formData, event: e.target.value})}>
              <option>Tech Hackathon</option>
              <option>Campus Event</option>
            </select>

            <input type="file" accept="image/*" className="w-full bg-white/5 text-white p-3 rounded-2xl text-xs border border-white/10" 
                onChange={(e) => setImageFile(e.target.files[0])} />

            <button disabled={loading} className="w-full bg-[#66b032] text-white py-4 rounded-3xl font-black text-lg shadow-lg uppercase">
              {loading ? "Processing..." : editingId ? "Save Changes" : "Create Pass"}
            </button>
            {editingId && (
              <button onClick={() => {setEditingId(null); setFormData({name:'', fName:'', rollNo:'', phone:'', event:'Tech Hackathon', duration:'3 Hours'})}} 
                className="w-full text-gray-400 text-xs font-bold uppercase underline">Cancel Edit</button>
            )}
          </form>
        </div>

        {/* List Section */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[85vh] pr-2">
          {allPasses.map((pass) => (
            <div key={pass.id} id={`pass-${pass.id}`} className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-white h-fit">
                <div className="bg-[#0057a8] py-4 text-center text-white font-black italic text-xs uppercase flex justify-between px-8 items-center no-print">
                  <span>Volunteer Pass</span>
                  <div className="flex gap-2">
                     <button onClick={() => handleEdit(pass)} className="bg-white/20 hover:bg-white/40 p-1 px-2 rounded-md">Edit</button>
                     <button onClick={() => handleDelete(pass.id)} className="bg-red-500/80 hover:bg-red-500 p-1 px-2 rounded-md">Del</button>
                  </div>
                </div>
                
                <div className="p-6 text-center">
                  <img src={pass.image_url} alt="Profile" className="w-24 h-24 rounded-2xl mx-auto mb-3 object-cover border-2 border-gray-100 shadow-md" />
                  <h4 className="text-2xl font-black text-slate-900 uppercase leading-none">{pass.name}</h4>
                  <p className="text-[#66b032] font-black text-xs mt-1 uppercase">{pass.event}</p>
                  
                  <div className="mt-4 grid grid-cols-2 gap-2 text-left bg-gray-50 p-4 rounded-2xl text-[10px] font-bold border border-gray-100">
                    <p className="text-gray-400 uppercase">Father: <span className="text-slate-800 block text-xs">{pass.father_name}</span></p>
                    <p className="text-gray-400 uppercase">Roll No: <span className="text-blue-600 block text-xs">{pass.roll_no}</span></p>
                    <p className="text-gray-400 uppercase">Phone: <span className="text-slate-800 block text-xs">{pass.phone}</span></p>
                    <p className="text-gray-400 uppercase">Time: <span className="text-slate-800 block text-xs">{pass.duration}</span></p>
                  </div>
                  
                  <button onClick={() => handlePrint(pass.id)} className="w-full mt-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest no-print hover:bg-slate-800 transition-colors">
                    Print / Download PDF
                  </button>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Volunteer;