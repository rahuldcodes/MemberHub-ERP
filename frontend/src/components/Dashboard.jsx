import React, { useState, useEffect } from 'react';

const Dashboard = ({ onLogout, token }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Developer');
  const [status, setStatus] = useState('Active');
  const [salary, setSalary] = useState('');
  const [doj, setDoj] = useState('');
  const [leaves, setLeaves] = useState('0');
  const [rating, setRating] = useState('5.0');

  const [members, setMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Selected Member for Detail View Modal
  const [selectedMember, setSelectedMember] = useState(null);

  const fetchMembers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/members/all', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.members) {
        setMembers(data.members);
      }
    } catch (err) {
      console.error("Members load karne mein error:", err);
    }
  };

  useEffect(() => { if (token) fetchMembers(); }, [token]);

  const handleAddMember = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/members/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          name, role, status, 
          salary: parseFloat(salary) || 0, 
          date_of_joining: doj || new Date().toISOString().split('T')[0], 
          leaves_taken: parseInt(leaves) || 0, 
          rating: parseFloat(rating) || 5.0 
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Member add karne mein gadbad hui!');

      alert("🎉 Enterprise Member successfully add ho gaya!");
      setName(''); setRole('Developer'); setStatus('Active'); setSalary(''); setDoj(''); setLeaves('0'); setRating('5.0');
      fetchMembers();
    } catch (err) {
      setError(err.message || 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = async (id, e) => {
    e.stopPropagation(); // Prevents modal from opening when clicking delete
    if (!window.confirm("Bhai, kya sach me is member ko udana chahte ho?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/members/delete/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        alert("🗑️ Member deleted!");
        fetchMembers();
      }
    } catch (err) {
      alert("Delete failed");
    }
  };

  // 📊 Analytics Counters Logic (Option 2)
  const totalCount = members.length;
  const activeCount = members.filter(m => m.status === 'Active').length;
  const inactiveCount = members.filter(m => m.status === 'Inactive').length;

  const filteredMembers = members.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b13] text-white p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-6 pb-4 border-b border-gray-800">
        <div>
          <h1 className="text-3xl font-bold text-emerald-400">MemberHub ERP Workspace</h1>
          <p className="text-gray-400 text-sm mt-1">Advanced Human Resource & Analytics Panel</p>
        </div>
        <button onClick={onLogout} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold transition-all">
          Logout
        </button>
      </div>

      {/* 📊 ANALYTICS METRICS PANEL (Option 2) */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex justify-between items-center shadow-lg">
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Strength</p>
            <h3 className="text-2xl font-bold mt-1 text-white">{totalCount} Employees</h3>
          </div>
          <span className="text-2xl bg-gray-800 p-2.5 rounded-lg">👥</span>
        </div>
        <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex justify-between items-center shadow-lg">
          <div>
            <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">Active Staff</p>
            <h3 className="text-2xl font-bold mt-1 text-emerald-400">{activeCount} Online</h3>
          </div>
          <span className="text-2xl bg-emerald-950/50 p-2.5 rounded-lg text-emerald-400">🟢</span>
        </div>
        <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex justify-between items-center shadow-lg">
          <div>
            <p className="text-xs text-red-400 font-semibold uppercase tracking-wider">On Leave / Inactive</p>
            <h3 className="text-2xl font-bold mt-1 text-red-400">{inactiveCount} Offline</h3>
          </div>
          <span className="text-2xl bg-red-950/50 p-2.5 rounded-lg text-red-400">🔴</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Deep HR Input Form */}
        <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800 h-fit shadow-2xl">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><span className="text-emerald-400">📋</span> Add Employee Metrics</h2>
          {error && <div className="mb-4 p-2.5 bg-red-950/50 border border-red-500/50 rounded-lg text-red-200 text-xs text-center">{error}</div>}

          <form onSubmit={handleAddMember} className="space-y-3.5">
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Rahul Kumar" className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm focus:border-emerald-500 focus:outline-none" required />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1">Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm cursor-pointer focus:border-emerald-500">
                  <option value="Developer">Developer</option>
                  <option value="Manager">Manager</option>
                  <option value="Designer">Designer</option>
                  <option value="HR">HR</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm cursor-pointer focus:border-emerald-500">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-1">Monthly Salary (₹)</label>
              <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="50000" className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm focus:border-emerald-500 focus:outline-none" />
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-1">Date of Joining</label>
              <input type="date" value={doj} onChange={(e) => setDoj(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm focus:border-emerald-500 focus:outline-none color-white" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1">Leaves Taken</label>
                <input type="number" value={leaves} onChange={(e) => setLeaves(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1">Rating (Out of 5)</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-sm focus:border-emerald-500">
                  <option value="5.0">⭐⭐⭐⭐⭐ (5.0)</option>
                  <option value="4.0">⭐⭐⭐⭐ (4.0)</option>
                  <option value="3.0">⭐⭐⭐ (3.0)</option>
                  <option value="2.0">⭐⭐ (2.0)</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full mt-2 py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all shadow-md">
              {loading ? 'Processing...' : 'Deploy Employee Data'}
            </button>
          </form>
        </div>

        {/* Enterprise Live Data Workspace Table */}
        <div className="md:col-span-2 bg-[#111827] p-6 rounded-2xl border border-gray-800 shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2"><span>📂</span> Roster Database</h2>
            <input type="text" placeholder="🔍 Quick Search Name/Role..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="px-4 py-1.5 w-full sm:w-64 rounded-lg bg-[#0e111a] border border-gray-700 text-white text-xs focus:border-emerald-500 focus:outline-none transition-all" />
          </div>

          {filteredMembers.length === 0 ? (
            <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-800 rounded-xl">No active entries matching.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Name (Click to view)</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50 text-sm">
                  {filteredMembers.map((member, index) => (
                    <tr key={member.id || index} onClick={() => setSelectedMember(member)} className="hover:bg-gray-800/40 cursor-pointer transition-all">
                      <td className="py-3 px-4 font-medium text-emerald-400 underline hover:text-emerald-300">{member.name}</td>
                      <td className="py-3 px-4 text-gray-300">{member.role}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${member.status === 'Active' ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button onClick={(e) => handleDeleteMember(member.id, e)} className="px-2.5 py-1 text-xs bg-red-900/30 hover:bg-red-600 text-red-300 hover:text-white rounded border border-red-700/40 transition-all">🗑️ Terminate</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 🎯 DYNAMIC VIEW DETAILS MODAL (POP-UP CARD) */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#111827] border border-gray-800 max-w-md w-full rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
            <button onClick={() => setSelectedMember(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">✕</button>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🪪</span>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedMember.name}</h3>
                <p className="text-xs text-emerald-400 font-semibold">{selectedMember.role} ({selectedMember.status})</p>
              </div>
            </div>

            <div className="border-t border-gray-800 my-4 pt-4 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-400">💰 Monthly Remuneration:</span><span className="font-semibold text-white">₹{parseFloat(selectedMember.salary).toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">📅 Date of Joining:</span><span className="font-semibold text-white">{new Date(selectedMember.date_of_joining).toLocaleDateString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">🏖️ Holiday/Leaves Taken:</span><span className="font-semibold text-red-400">{selectedMember.leaves_taken} Days</span></div>
              <div className="flex justify-between"><span className="text-gray-400">⭐ Performance Audit:</span><span className="font-semibold text-yellow-400">{selectedMember.rating} / 5.0</span></div>
            </div>

            <button onClick={() => setSelectedMember(null)} className="w-full mt-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold rounded-lg transition-all">Close Profile View</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;