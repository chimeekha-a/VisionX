import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '', role: 'Citizen' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      if (res.data.success) {
        alert("✅ Registration Successful!");
        navigate('/login');
      }
    } catch (err) {
      alert("❌ Registration Failed: Internal Server Error");
    }
  };

  return (
    <div style={{ backgroundColor: '#020617', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
      <div style={{ backgroundColor: '#1e293b', padding: '40px', borderRadius: '20px', width: '380px', border: '1px solid #334155' }}>
        <h2 style={{ textAlign: 'center' }}>Create Account</h2>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Username" style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '10px', background: '#0f172a', color: 'white', border: '1px solid #334155' }} 
            onChange={(e) => setFormData({...formData, username: e.target.value})} />
          <input type="password" placeholder="Password" style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '10px', background: '#0f172a', color: 'white', border: '1px solid #334155' }} 
            onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <select style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '10px', background: '#0f172a', color: 'white', border: '1px solid #334155' }} 
            onChange={(e) => setFormData({...formData, role: e.target.value})}>
            <option>Citizen</option>
            <option>Field Worker</option>
            <option>Administrator</option>
          </select>
          <button type="submit" style={{ width: '100%', padding: '12px', background: '#0ea5e9', border: 'none', borderRadius: '10px', color: 'white', fontWeight: 'bold', marginTop: '10px' }}>Register Now</button>
        </form>
      </div>
    </div>
  );
};
export default Register;