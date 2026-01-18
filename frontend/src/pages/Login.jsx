import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Shield, User, Lock } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      if (res.data.success) {
        localStorage.setItem('userRole', res.data.role);
        localStorage.setItem('userName', res.data.username);
        // Navigate based on role
        if (res.data.role === 'admin') navigate('/admin');
        else if (res.data.role === 'worker') navigate('/worker');
        else navigate('/citizen');
      }
    } catch (err) {
      alert("❌ Login Failed! Please check your username and password.");
    }
  };

  return (
    <div style={{ backgroundColor: '#020617', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Inter' }}>
      <div style={{ backgroundColor: '#1e293b', padding: '40px', borderRadius: '20px', width: '380px', border: '1px solid #334155', textAlign: 'center' }}>
        <Shield size={48} color="#0ea5e9" style={{ marginBottom: '20px' }} />
        <h2 style={{ color: 'white', marginBottom: '10px' }}>Municipality Portal</h2>
        <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Sign in to continue</p>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', background: '#0f172a', padding: '10px', borderRadius: '10px', border: '1px solid #334155' }}>
            <User size={20} color="#0ea5e9" style={{ marginRight: '10px' }} />
            <input type="text" placeholder="Username" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} 
              onChange={(e) => setFormData({...formData, username: e.target.value})} />
          </div>
          <div style={{ marginBottom: '25px', display: 'flex', alignItems: 'center', background: '#0f172a', padding: '10px', borderRadius: '10px', border: '1px solid #334155' }}>
            <Lock size={20} color="#0ea5e9" style={{ marginRight: '10px' }} />
            <input type="password" placeholder="Password" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', background: '#0ea5e9', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Sign In</button>
        </form>
        <p style={{ color: '#94a3b8', marginTop: '20px' }}>New user? <span style={{ color: '#0ea5e9', cursor: 'pointer' }} onClick={() => navigate('/register')}>Create an account</span></p>
      </div>
    </div>
  );
};
export default Login;