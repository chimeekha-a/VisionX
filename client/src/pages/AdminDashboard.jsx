import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import api from '../api/axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const AdminDashboard = () => {
    const [reports, setReports] = useState([]);
    const [workers, setWorkers] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);
    const [selectedWorker, setSelectedWorker] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [reportsRes, workersRes] = await Promise.all([
                api.get('/reports/all'),
                api.get('/reports/workers')
            ]);
            setReports(reportsRes.data);
            setWorkers(workersRes.data);
        } catch (error) {
            console.error('Error fetching admin data:', error);
        }
    };

    const handleAssign = async () => {
        if (!selectedWorker || !selectedReport) return;
        try {
            const res = await api.post('/reports/assign', {
                reportId: selectedReport.id,
                workerId: selectedWorker
            });
            setReports(reports.map(r => r.id === selectedReport.id ? res.data.report : r));
            setSelectedReport(null);
            setSelectedWorker('');
            alert('Worker assigned!');
        } catch (error) {
            alert('Failed to assign worker');
        }
    };

    // Filter Stats
    const stats = {
        roads: 94, // Mock data
        sanitation: 82, // Mock data
        parks: 60 // Mock data
    };

    return (
        <div className="flex flex-col h-full overflow-hidden">
            {/* Top Status Bar */}
            <div className="flex items-center gap-8 mb-6 bg-slate-custom p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-3">
                    <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">System Status</span>
                </div>
                <div className="flex gap-8 flex-1">
                    <div className="w-48">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-400">Roads</span>
                            <span className="text-green-500">{stats.roads}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[94%]"></div>
                        </div>
                    </div>
                    <div className="w-48">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-400">Sanitation</span>
                            <span className="text-blue-500">{stats.sanitation}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-[82%]"></div>
                        </div>
                    </div>
                    <div className="w-48">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-400">Parks</span>
                            <span className="text-yellow-500">{stats.parks}%</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-500 w-[60%]"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Split View */}
            <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
                {/* Left: Map Command */}
                <div className="w-1/2 bg-slate-custom rounded-2xl border border-slate-800 relative shadow-2xl overflow-hidden flex flex-col">
                    <div className="absolute top-4 left-4 z-[400] bg-navy/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 shadow-xl">
                        <input
                            type="text"
                            placeholder="Search location or ID..."
                            className="bg-transparent border-none text-white placeholder-gray-500 focus:outline-none text-sm w-48"
                        />
                    </div>

                    <div className="flex-1 relative">
                        <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: '100%', width: '100%', background: '#0f172a' }}>
                            <TileLayer
                                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                            />
                            {Array.isArray(reports) && reports.map(r => (
                                <Marker key={r.id} position={[r.latitude, r.longitude]} title={r.type}></Marker>
                            ))}
                        </MapContainer>
                    </div>

                    <div className="p-4 bg-navy/95 border-t border-slate-800 flex justify-between items-center text-xs text-gray-400">
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div> Critical</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Medium</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Low</div>
                        </div>
                        <div>Map data © CARTO</div>
                    </div>
                </div>

                {/* Right: Incident Queue */}
                <div className="w-1/2 flex flex-col bg-slate-custom rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
                    <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/20">
                        <div className="flex items-center gap-3">
                            <h3 className="font-bold text-lg">Incident Queue</h3>
                            <span className="bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded text-xs font-bold">{reports.length} Active</span>
                        </div>
                        <div className="flex gap-2">
                            <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-500">All Active</button>
                            <button className="text-xs bg-slate-800 text-gray-400 px-3 py-1.5 rounded hover:text-white">Unassigned</button>
                        </div>
                    </div>

                    <div className="overflow-auto flex-1 p-2">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-xs uppercase text-gray-500 border-b border-slate-800/50">
                                    <th className="px-4 py-3 font-semibold">Category</th>
                                    <th className="px-4 py-3 font-semibold">Location & ID</th>
                                    <th className="px-4 py-3 font-semibold">Priority</th>
                                    <th className="px-4 py-3 font-semibold text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {Array.isArray(reports) && reports.length > 0 ? reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-4 py-4 align-top">
                                            <div className="flex items-center gap-3">
                                                <div className={`p-2 rounded-lg ${report.type === 'Pothole' ? 'bg-orange-500/10 text-orange-400' :
                                                    report.type === 'Water Leak' ? 'bg-blue-500/10 text-blue-400' :
                                                        report.type === 'Streetlight' ? 'bg-yellow-500/10 text-yellow-400' :
                                                            'bg-purple-500/10 text-purple-400'
                                                    }`}>
                                                    {report.type === 'Pothole' ? '🚧' : report.type === 'Water Leak' ? '💧' : '🔧'}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white">{report.type}</div>
                                                    <div className="text-xs text-gray-500">{new Date(report.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 align-top">
                                            <div className="font-medium text-gray-300 line-clamp-1">{report.address.split(',')[0]}</div>
                                            <div className="text-xs text-gray-500 font-mono mt-1">#INC-{report.id}</div>
                                        </td>
                                        <td className="px-4 py-4 align-top">
                                            <span className={`px-2 py-1 rounded text-xs font-bold border ${report.priority === 'High' ? 'border-red-500/30 bg-red-500/10 text-red-400' :
                                                'border-slate-600 bg-slate-800/50 text-gray-400'
                                                }`}>
                                                {report.priority}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 align-top text-right">
                                            {report.status === 'Pending' ? (
                                                <button
                                                    onClick={() => setSelectedReport(report)}
                                                    className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded text-xs font-bold shadow-lg shadow-blue-600/20"
                                                >
                                                    Assign Worker
                                                </button>
                                            ) : (
                                                <span className={`text-xs font-bold ${report.status === 'Resolved' ? 'text-green-400' : 'text-blue-400'
                                                    }`}>
                                                    {report.status}
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-8 text-gray-500">No active incidents found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {selectedReport && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-custom rounded-2xl p-6 max-w-sm w-full border border-slate-700 shadow-2xl transform scale-100 transition-all">
                        <h3 className="text-xl font-bold mb-1">Assign Response Team</h3>
                        <p className="text-gray-400 text-sm mb-6">Select a field unit for #{selectedReport.id}</p>

                        <div className="mb-6 space-y-2">
                            {workers.map(w => (
                                <div
                                    key={w.id}
                                    onClick={() => setSelectedWorker(w.id)}
                                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${selectedWorker === w.id
                                        ? 'bg-blue-600/10 border-blue-500 text-white'
                                        : 'bg-slate-800 border-slate-700 text-gray-400 hover:border-slate-500'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">
                                            {w.username[0]}
                                        </div>
                                        <div className="font-medium">{w.username}</div>
                                    </div>
                                    {selectedWorker === w.id && <div className="text-blue-500">✓</div>}
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setSelectedReport(null)}
                                className="flex-1 px-4 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 text-gray-300 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAssign}
                                disabled={!selectedWorker}
                                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
