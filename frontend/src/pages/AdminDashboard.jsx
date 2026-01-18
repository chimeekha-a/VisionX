import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Users, LogOut, Bell, RefreshCcw, ClipboardList, ShieldCheck, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const userName = localStorage.getItem('userName') || 'Admin';

  const fetchReports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/reports');
      setReports(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchReports(); }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#020617', color: 'white', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      {/* SIDEBAR - MATCHES SCREENSHOT */}
      <div style={{ width: '280px', backgroundColor: '#0f172a', borderRight: '1px dashed #334155', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={22} color="white" /></div>
          <div><div style={{ fontSize: '15px', fontWeight: '600' }}>{userName}</div><div style={{ fontSize: '12px', color: '#94a3b8' }}>Admin Panel</div></div>
        </div>
        <nav style={{ flex: 1 }}>
          <NavItem icon={<LayoutDashboard size={20}/>} label="Executive Overview" active />
          <NavItem icon={<Users size={20}/>} label="Field Workers" />
        </nav>
        <div style={{ borderTop: '1px dashed #334155', paddingTop: '20px' }}>
          <div onClick={() => { localStorage.clear(); navigate('/login'); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', cursor: 'pointer' }}><LogOut size={20}/> <span>Log Out</span></div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700' }}>Municipality Oversight</h1>
          <button onClick={fetchReports} style={{ padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', color: 'white', borderRadius: '10px', cursor: 'pointer' }}><RefreshCcw size={18}/></button>
        </header>

        {/* ANALYTICS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
          <StatCard label="Total" count={reports.length} color="#0ea5e9" icon={<ClipboardList/>} />
          <StatCard label="Pending" count={reports.filter(r => r.status !== 'Completed').length} color="#ef4444" icon={<Clock/>} />
          <StatCard label="Resolved" count={reports.filter(r => r.status === 'Completed').length} color="#10b981" icon={<CheckCircle/>} />
        </div>

        {/* DATA TABLE SECTION */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: '24px', padding: '25px', border: '1px solid #334155' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: '#94a3b8', fontSize: '12px', textAlign: 'left', borderBottom: '1px solid #334155' }}>
                <th style={{ padding: '15px' }}>ISSUE</th><th>LOCATION</th><th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(r => (
                <tr key={r._id} style={{ borderBottom: '1px solid #0f172a' }}>
                  <td style={{ padding: '15px', fontWeight: '600' }}>{r.type}</td>
                  <td style={{ color: '#94a3b8' }}>{r.address}</td>
                  <td>
                    <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', border: '1px solid', borderColor: r.status === 'Completed' ? '#10b981' : '#eab308', color: r.status === 'Completed' ? '#10b981' : '#eab308' }}>
                      {r.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px', borderRadius: '12px', backgroundColor: active ? '#1e293b' : 'transparent', color: active ? '#fff' : '#64748b', marginBottom: '5px' }}>
    {icon} <span style={{ fontSize: '14px', fontWeight: '500' }}>{label}</span>
  </div>
);

const StatCard = ({ label, count, color, icon }) => (
  <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '20px', borderLeft: `4px solid ${color}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div><div style={{ fontSize: '12px', color: '#94a3b8' }}>{label}</div><div style={{ fontSize: '24px', fontWeight: 'bold' }}>{count}</div></div>
    <div style={{ color: color }}>{icon}</div>
  </div>
);

export default AdminDashboard;