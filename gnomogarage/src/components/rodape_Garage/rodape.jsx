import logo_Garage from'../../assets/logo_Garage.png';
import './rodape.css';
export default function Rodape() {
    return (
        <footer className='rodape'>
            <img src={logo_Garage} className='logo_Garage'/>
            <p className='rodape_Texto'>© 2026. Criado por Rafaela e Luiz Filipe.</p>
            <p className='rodape_Endere'>R. Manpel Augusto da Rosa - Parque das Avenidas, Sombrio - SC, CEP: 88960-000.</p>
        </footer>
    );
}