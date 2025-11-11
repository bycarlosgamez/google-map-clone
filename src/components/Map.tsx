import 'leaflet/dist/leaflet.css';
import type { Place } from '../api/Place';
import { Map as LeafletMap } from 'leaflet';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { useEffect, useRef } from 'react';

interface MapProps {
  place: Place | null;
}

const Map = ({ place }: MapProps) => {
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (mapRef.current && place) {
      mapRef.current.flyTo([place.latitud, place.longitud]);
    }
  }, [place]);

  return (
    <MapContainer
      ref={mapRef}
      center={[40.7, -74]}
      zoom={12}
      scrollWheelZoom
      className='h-full'
    >
      <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
      {place && <Marker position={[place.latitud, place.longitud]} />}
    </MapContainer>
  );
};

export default Map;
