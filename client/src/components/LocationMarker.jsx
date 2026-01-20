import { useState } from 'react';
import { Marker, useMapEvents } from 'react-leaflet';

const LocationMarker = ({ setPosition, setAddress }) => {
    const [markerPos, setMarkerPos] = useState(null);

    useMapEvents({
        click(e) {
            setMarkerPos(e.latlng);
            setPosition(e.latlng);
            setAddress(`Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`);
        },
    });

    return markerPos ? <Marker position={markerPos} /> : null;
};

export default LocationMarker;
