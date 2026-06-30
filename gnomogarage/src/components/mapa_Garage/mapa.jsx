import "./mapa.css";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function Mapa() {
    const posicao = [-29.101000625340745, -49.627997746944594];

    return (
        <section className="mapa_container">
            <h2 className="mapa_titulo" id="localizacao">ONDE ESTAMOS</h2>
            <MapContainer
                center={posicao}
                zoom={16}
                style={{ height: "400px", width: "100%" }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />
                <Marker position={posicao}>
                    <Popup>
                        <strong>Gnomo Garage</strong><br />
                        Rua Manuel Augusto da Rosa 482, bairro Parque das Avenidas, Sombrio - SC
                    </Popup>
                </Marker>
            </MapContainer>
        </section>
    );
}