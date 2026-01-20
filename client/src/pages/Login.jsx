import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('citizen');
    const [error, setError] = useState('');

    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (isRegistering) {
            const res = await register(username, password, role);
            if (res.success) {
                setIsRegistering(false);
                setError('Registration successful! Please log in.');
            } else {
                setError(res.message);
            }
        } else {
            const res = await login(username, password);
            if (res.success) {
                // Redirect based on role (user state might not be updated immediately in component, so use res.user or expect context to update)
                // We'll trust the user will be redirected by manually checking role of stored user or just navigating based on logic
                const storedUser = JSON.parse(localStorage.getItem('user'));
                if (storedUser.role === 'admin') navigate('/admin');
                else if (storedUser.role === 'worker') navigate('/worker');
                else navigate('/citizen');
            } else {
                setError(res.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-navy flex items-center justify-center p-4 text-white">
            <div className="bg-slate-custom p-8 rounded-2xl shadow-2xl border border-slate-800 w-full max-w-md">
                <h2 className="text-3xl font-bold mb-2 text-center">{isRegistering ? 'Join Us' : 'Welcome Back'}</h2>
                <p className="text-gray-400 text-center mb-6">{isRegistering ? 'Create your account' : 'Sign in to access the portal'}</p>

                {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Username</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {isRegistering && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
                            <select
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="citizen">Citizen</option>
                                <option value="worker">Field Worker</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg transition-all shadow-lg hover:shadow-blue-500/20 mt-4"
                    >
                        {isRegistering ? 'Create Account' : 'Log In'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-400">
                    {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
                    <button
                        onClick={() => setIsRegistering(!isRegistering)}
                        className="text-blue-400 hover:text-blue-300 font-medium"
                    >
                        {isRegistering ? 'Log In' : 'Sign Up'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
