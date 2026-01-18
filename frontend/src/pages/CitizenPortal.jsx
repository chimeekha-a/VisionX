import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Map as MapIcon, Users, User, Settings, 
  LogOut, Bell, Info, Send, MapPin, Circle, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CitizenPortal = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [reports, setReports] = useState([]); // Stores the history
  const [formData, setFormData] = useState({ description: '', type: 'Pothole', priority: 'Medium', address: '' });

  // 1. FETCH DATA ON LOAD
  const fetchMyReports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/reports'); 
      // Note: In a real app, you'd filter by user ID, but for this model, we'll show all.
      setReports(res.data.slice(0, 3)); // Only show the latest 3 for the UI layout
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    setUserName(localStorage.getItem('userName') || 'Citizen');
    fetchMyReports();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/citizen/report', formData);
      alert("✅ Report Successfully Logged!");
      setFormData({ description: '', type: 'Pothole', priority: 'Medium', address: '' });
      fetchMyReports(); // Refresh the history list immediately
    } catch (err) {
      alert("❌ Error connecting to server.");
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#020617', color: 'white', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      
      {/* SIDEBAR */}
      <div style={{ width: '280px', backgroundColor: '#0f172a', borderRight: '1px dashed #334155', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #334155' }}>
             <User size={22} color="#0ea5e9" />
          </div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: '600' }}>{userName}</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Citizen Portal</div>
          </div>
        </div>

        <nav style={{ flex: 1 }}>
          <div style={{ color: '#475569', fontSize: '11px', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Menu</div>
          <NavItem icon={<LayoutDashboard size={20}/>} label="Dashboard" active />
          <NavItem icon={<MapIcon size={20}/>} label="Nearby Issues" />
          <NavItem icon={<Users size={20}/>} label="Community" />
          <NavItem icon={<Settings size={20}/>} label="Settings" />
        </nav>

        <div style={{ borderTop: '1px dashed #334155', paddingTop: '20px' }}>
          <div onClick={() => { localStorage.clear(); navigate('/login'); }} 
               style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '10px', color: '#94a3b8', cursor: 'pointer' }}>
            <LogOut size={20}/> <span style={{ fontSize: '14px' }}>Log Out</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700' }}>Dashboard</h1>
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#1e293b', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #334155' }}><Info size={20} color="#94a3b8"/></div>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#1e293b', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #334155' }}><Bell size={20} color="#94a3b8"/></div>
            <button style={{ backgroundColor: '#0ea5e9', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: '600' }}>New Report</button>
          </div>
        </header>

        <h2 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '25px' }}>Report New Issue</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px' }}>
          
          {/* FORM CARD */}
          <div style={{ backgroundColor: '#1e293b', borderRadius: '24px', padding: '35px', border: '1px solid #334155' }}>
            <form onSubmit={handleSubmit}>
              <label style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '10px', display: 'block' }}>Issue Description</label>
              <textarea 
                style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '15px', padding: '15px', color: 'white', minHeight: '100px', outline: 'none', resize: 'none' }}
                placeholder="Describe the problem..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />

              <div style={{ backgroundColor: '#ffffff', borderRadius: '15px', padding: '18px', marginTop: '20px', color: '#0f172a' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                  <span style={{ width: '100px', fontWeight: '700', fontSize: '13px' }}>Type:</span>
                  <select style={{ border: 'none', outline: 'none', flex: 1, fontWeight: '500' }} value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
                    <option>Pothole</option>
                    <option>Water Leakage</option>
                    <option>Electricity</option>
                  </select>
                </div>
                <div style={{ display: 'flex', paddingTop: '10px' }}>
                  <span style={{ width: '100px', fontWeight: '700', fontSize: '13px' }}>Address:</span>
                  <input style={{ border: 'none', outline: 'none', flex: 1 }} placeholder="Enter location" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>

              <button type="submit" style={{ width: '100%', marginTop: '20px', backgroundColor: '#0ea5e9', color: 'white', border: 'none', padding: '14px', borderRadius: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <Send size={18}/> Submit Report
              </button>
            </form>
          </div>

          {/* MAP BOX */}
          <div style={{ backgroundColor: '#1e293b', borderRadius: '24px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '20px', left: '20px', backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '6px 12px', borderRadius: '20px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Circle size={6} fill="#0ea5e9" color="#0ea5e9" /> GPS Enabled
             </div>
             <MapPin size={50} color="#0ea5e9" />
             <div style={{ textAlign: 'center', marginTop: '15px' }}>
                <div style={{ fontWeight: '700', fontSize: '14px' }}>Current Location</div>
                <div style={{ color: '#94a3b8', fontSize: '12px' }}>Tracking active</div>
             </div>
          </div>
        </div>

        {/* --- RECENT REPORTS SECTION (FROM YOUR SCREENSHOT) --- */}
        <div style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>My Recent Reports</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {reports.map((report) => (
              <div key={report._id} style={{ backgroundColor: '#1e293b', borderRadius: '18px', padding: '20px', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>{report.type}</div>
                  <Clock size={16} color="#94a3b8" />
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '12px' }}>{report.address}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 'bold', color: report.status === 'Completed' ? '#10b981' : '#eab308' }}>
                  <Circle size={6} fill={report.status === 'Completed' ? '#10b981' : '#eab308'} /> {report.status.toUpperCase()}
                </div>
              </div>
            ))}
            {reports.length === 0 && <p style={{ color: '#475569' }}>No reports yet.</p>}
          </div>
        </div>

      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px', borderRadius: '12px', backgroundColor: active ? '#1e293b' : 'transparent', color: active ? '#fff' : '#64748b', cursor: 'pointer', marginBottom: '5px' }}>
    {icon} <span style={{ fontSize: '14px', fontWeight: active ? '600' : '500' }}>{label}</span>
  </div>
);

export default CitizenPortal;