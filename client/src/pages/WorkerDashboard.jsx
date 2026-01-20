import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import api from '../api/axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const WorkerDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/reports/worker-tasks');
            setTasks(res.data);
            if (res.data.length > 0 && !selectedTaskId) {
                setSelectedTaskId(res.data[0].id);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            setLoading(false);
        }
    };

    const handleResolve = async (taskId) => {
        if (!confirm('Mark job as complete?')) return;
        try {
            await api.post('/reports/resolve', { reportId: taskId });
            setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'Resolved' } : t));
        } catch (error) {
            alert('Failed to update status');
        }
    };

    const activeTask = tasks.find(t => t.id === selectedTaskId);

    return (
        <div className="flex h-full gap-6 overflow-hidden">
            {/* Left: Task List */}
            <div className="w-1/3 flex flex-col min-w-[300px]">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-400 uppercase tracking-wider text-sm">Today's Tasks</h3>
                    <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs font-bold">{tasks.filter(t => t.status !== 'Resolved').length} Pending</span>
                </div>

                <div className="relative mb-4">
                    <input
                        type="text"
                        placeholder="Filter tasks..."
                        className="w-full bg-slate-custom border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-slate-500"
                    />
                </div>

                <div className="flex-1 overflow-auto space-y-3 pr-2">
                    {tasks.map(task => (
                        <div
                            key={task.id}
                            onClick={() => setSelectedTaskId(task.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedTaskId === task.id
                                    ? 'bg-blue-600/10 border-blue-500 relative overflow-hidden'
                                    : 'bg-slate-custom border-slate-800 hover:border-slate-600'
                                }`}
                        >
                            {selectedTaskId === task.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>}
                            <div className="flex justify-between mb-1">
                                <span className="font-bold text-white">#{task.id}: {task.type}</span>
                                {task.status === 'Resolved' && <span className="text-green-400 text-xs">✓</span>}
                            </div>
                            <div className="text-xs text-blue-400 mb-2">{task.status === 'Resolved' ? 'Completed' : 'Active Job'} • {task.priority} Priority</div>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <span>📍</span>
                                <span className="truncate">{task.address.split(',')[0]}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Active Job Detail */}
            <div className="flex-1 bg-slate-custom rounded-2xl border border-slate-800 shadow-2xl overflow-auto p-8 relative">
                {activeTask ? (
                    <div className="space-y-8">
                        {/* Header */}
                        <div className="flex justify-between items-start border-b border-slate-800 pb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">Job #{activeTask.id}: {activeTask.type}</h1>
                                <div className="flex items-center gap-6 text-gray-400 text-sm">
                                    <span>📅 Assigned: Today, 08:30 AM</span>
                                    <span>📍 {activeTask.address}</span>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                {activeTask.priority === 'High' && (
                                    <div className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-lg text-xs font-bold uppercase flex flex-col items-center justify-center">
                                        <span>High</span>
                                        <span>Urgency</span>
                                    </div>
                                )}
                                <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-bold border border-slate-700">
                                    Report Issue
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Evidence Photo */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm font-bold text-gray-400">
                                    <span>Reported Issue (Before)</span>
                                </div>
                                <div className="h-48 bg-slate-800 rounded-xl overflow-hidden border border-slate-700 relative">
                                    {activeTask.imageURL ? (
                                        <img src={`http://localhost:5000${activeTask.imageURL}`} alt="Issue" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-600">No Image</div>
                                    )}
                                </div>
                            </div>

                            {/* Job Controls */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 mb-2">Job Status Controls</h3>
                                {activeTask.status !== 'Resolved' ? (
                                    <>
                                        <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all">
                                            <span>▶</span> START WORK
                                        </button>
                                        <div className="flex gap-4">
                                            <button className="flex-1 bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-medium text-yellow-500">
                                                ⏸ Pause
                                            </button>
                                            <button className="flex-1 bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-medium text-red-500">
                                                ✖ Cancel
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center">
                                        <div className="text-3xl mb-2">🎉</div>
                                        <h3 className="text-green-500 font-bold text-xl">Job Completed</h3>
                                        <p className="text-gray-400 text-sm">Resolution verified.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Map & Route */}
                        <div className="bg-slate-900 rounded-xl border border-slate-800 h-64 relative overflow-hidden">
                            <div className="absolute top-4 right-4 z-[400] text-blue-400 text-xs font-bold bg-slate-900/80 px-2 py-1 rounded backdrop-blur border border-slate-700">
                                1.2 mi away (8 mins)
                            </div>
                            <MapContainer center={[activeTask.latitude, activeTask.longitude]} zoom={14} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                    attribution='&copy; CARTO'
                                />
                                <Marker position={[activeTask.latitude, activeTask.longitude]} />
                                {/* Mock Route Line just for visuals (centered on point but offset) */}
                                <Polyline
                                    positions={[
                                        [activeTask.latitude + 0.01, activeTask.longitude - 0.01],
                                        [activeTask.latitude + 0.005, activeTask.longitude - 0.005],
                                        [activeTask.latitude, activeTask.longitude]
                                    ]}
                                    color="#3b82f6"
                                    dashArray="5, 10"
                                />
                            </MapContainer>
                        </div>

                        {/* Resolution */}
                        {activeTask.status !== 'Resolved' && (
                            <div className="border-t border-slate-800 pt-8">
                                <h3 className="font-bold text-lg text-green-400 flex items-center gap-2 mb-4">
                                    <span>✓</span> Proof of Resolution
                                </h3>
                                <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-slate-800/30 transition-colors cursor-pointer" onClick={() => handleResolve(activeTask.id)}>
                                    <span className="text-3xl mb-2">📷</span>
                                    <span className="font-medium">Tap to Mark Complete</span>
                                    <span className="text-xs mt-1">(Simulated Upload)</span>
                                </div>
                            </div>
                        )}

                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">Select a task to view details</div>
                )}
            </div>
        </div>
    );
};

export default WorkerDashboard;
