import "./local.css"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function Local() {
  // Coordenadas de São Lourenço do Oeste - SC (R. João Beux Sobrinho)
  const posicao = [-26.3631, -52.8465]; 

  return (
    <div style={{ height: "450px", width: "100%" }} className="Local">
      <MapContainer center={posicao} zoom={16} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <Marker position={posicao}>
          <Popup>
            <strong>Pronto Garage</strong><br />
            São Lourenço do Oeste - SC
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}