import React, { useEffect, useState } from 'react';
import { HardHat, LogOut, MapPin, Check, LayoutDashboard, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const WorkerDashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const userName = localStorage.getItem('userName') || 'Worker';

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/worker/tasks');
      setTasks(res.data);
    } catch (err) { console.error(err); }
  };

  const handleDone = async (id) => {
    await axios.patch(`http://localhost:5000/api/worker/update-status/${id}`, { status: 'Completed' });
    fetchTasks();
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#020617', color: 'white', overflow: 'hidden', fontFamily: 'Inter' }}>
      {/* SIDEBAR */}
      <div style={{ width: '280px', backgroundColor: '#0f172a', borderRight: '1px dashed #334155', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: '#eab308', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><HardHat size={22} color="black" /></div>
          <div><div style={{ fontSize: '15px', fontWeight: '600' }}>{userName}</div><div style={{ fontSize: '12px', color: '#94a3b8' }}>Field Crew</div></div>
        </div>
        <nav style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px', borderRadius: '12px', backgroundColor: '#1e293b', color: '#fff' }}><LayoutDashboard size={20}/> <span style={{ fontSize: '14px' }}>My Tasks</span></div>
        </nav>
        <div style={{ borderTop: '1px dashed #334155', paddingTop: '20px' }}>
          <div onClick={() => { localStorage.clear(); navigate('/login'); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', cursor: 'pointer' }}><LogOut size={20}/> <span>Log Out</span></div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '30px' }}>Active Assignments</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {tasks.map(t => (
              <div key={t._id} style={{ backgroundColor: '#1e293b', borderRadius: '24px', padding: '25px', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0, color: '#0ea5e9' }}>{t.type}</h3>
                  <span style={{ fontSize: '12px', color: '#ef4444', fontWeight: 'bold' }}>{t.priority}</span>
                </div>
                <p style={{ color: '#94a3b8', margin: '15px 0' }}>{t.description}</p>
                <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '15px', color: 'black', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <MapPin size={18} color="#0ea5e9" /> <strong>Location:</strong> {t.address}
                </div>
                <button onClick={() => handleDone(t._id)} style={{ width: '100%', backgroundColor: '#10b981', color: 'white', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Mark as Resolved</button>
              </div>
            ))}
          </div>

          {/* MAP BOX ON RIGHT */}
          <div style={{ backgroundColor: '#1e293b', borderRadius: '24px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <MapPin size={60} color="#eab308" />
            <div style={{ textAlign: 'center', marginTop: '20px' }}><div style={{ fontWeight: '700' }}>Task Location</div><div style={{ color: '#94a3b8', fontSize: '13px' }}>Route optimization active</div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;