import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import api from '../api/axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import LocationMarker from '../components/LocationMarker';

// Fix for default Leaflet icon not showing
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const CitizenPortal = () => {
    const [reports, setReports] = useState([]);
    const [description, setDescription] = useState('');
    const [type, setType] = useState('Pothole');
    const [image, setImage] = useState(null);
    const [position, setPosition] = useState(null);
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await api.get('/reports/my-reports');
            setReports(res.data);
        } catch (error) {
            console.error('Error fetching reports:', error);
        }
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!position) {
            alert('Please select a location on the map');
            return;
        }

        const formData = new FormData();
        formData.append('type', type);
        formData.append('description', description);
        formData.append('address', address);
        formData.append('latitude', position.lat);
        formData.append('longitude', position.lng);
        if (image) formData.append('image', image);

        setLoading(true);
        try {
            await api.post('/reports/submit', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Report submitted successfully!');
            setDescription('');
            setImage(null);
            setPosition(null);
            setAddress('');
            fetchReports();
        } catch (error) {
            console.error('Error submitting report', error);
            alert('Failed to submit report');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Report New Issue</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: Form */}
                <div className="space-y-6">
                    <div className="bg-slate-custom p-6 rounded-2xl border border-slate-800 shadow-xl">
                        <label className="block text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Issue Description</label>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <select
                                    className="w-full bg-navy border border-slate-700 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                >
                                    <option>Pothole</option>
                                    <option>Water Leak</option>
                                    <option>Streetlight</option>
                                    <option>Rubbish/Dumping</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="relative">
                                <textarea
                                    className="w-full bg-navy border border-slate-700 rounded-xl px-5 py-3 h-40 resize-none text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                    placeholder="Describe the issue in detail (e.g., Large pothole causing traffic...)"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    maxLength={500}
                                />
                                <div className="absolute bottom-3 right-4 text-xs text-gray-500">
                                    {description.length}/500
                                </div>
                            </div>

                            <div className="p-4 bg-blue-900/10 rounded-xl border border-blue-900/30">
                                <p className="text-xs text-blue-300">
                                    <span className="font-bold">Tip:</span> Mention keywords like 'school', 'hospital', or 'accident' for urgent attention.
                                </p>
                            </div>

                            <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:bg-slate-800/50 hover:border-blue-500 transition-all cursor-pointer relative group">
                                <input
                                    type="file"
                                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                    onChange={handleImageChange}
                                    accept="image/*"
                                />
                                <div className="text-gray-400 group-hover:text-blue-400 transition-colors">
                                    {image ? (
                                        <div className="flex flex-col items-center">
                                            <span className="text-2xl mb-2">📸</span>
                                            <span className="font-medium text-white">{image.name}</span>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="text-3xl mb-3">☁️</div>
                                            <p className="font-medium">Upload Photos</p>
                                            <p className="text-xs text-gray-500 mt-1">Drag & drop files here or Browse</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Submitting...' : 'Submit Report ➤'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right: Map */}
                <div className="bg-slate-custom p-2 rounded-2xl border border-slate-800 shadow-xl relative h-[600px] lg:h-auto min-h-[500px]">
                    <div className="absolute top-6 left-6 z-[400] bg-navy/80 backdrop-blur border border-slate-700 text-blue-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                        GPS Active
                    </div>
                    <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: '100%', width: '100%', borderRadius: '1rem' }}>
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        />
                        <LocationMarker setPosition={setPosition} setAddress={setAddress} />
                    </MapContainer>
                    {address && (
                        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-[400] bg-navy/90 backdrop-blur border border-slate-700 px-4 py-2 rounded-xl shadow-xl text-center min-w-[200px]">
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Current Location</p>
                            <p className="text-sm font-bold text-white whitespace-nowrap">{address}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom: Recent Reports */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-white">My Recent Reports</h3>
                    <button className="text-blue-400 text-sm hover:text-white transition-colors">View All</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {reports.map((report) => (
                        <div key={report.id} className="bg-slate-custom rounded-2xl overflow-hidden border border-slate-800 shadow-lg hover:shadow-2xl hover:border-slate-600 transition-all group">
                            <div className="h-48 bg-slate-800 relative overflow-hidden">
                                {report.imageURL ? (
                                    <img src={`http://localhost:5000${report.imageURL}`} alt="Evidence" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-600 bg-slate-900">
                                        <span className="text-4xl opacity-20">📷</span>
                                    </div>
                                )}
                                <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-lg ${report.status === 'Resolved' ? 'bg-green-500/80 text-white' :
                                        report.status === 'Assigned' ? 'bg-yellow-500/80 text-white' :
                                            'bg-blue-500/80 text-white'
                                    }`}>
                                    {report.status}
                                </span>
                            </div>
                            <div className="p-5">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">{report.type}</h4>
                                    <span className="text-xs text-gray-500 font-mono">#{report.id}</span>
                                </div>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">{report.description}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                                    <div className="text-xs text-gray-500">
                                        Status
                                    </div>
                                    <div className="text-sm font-medium text-gray-300">
                                        {new Date(report.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CitizenPortal;
