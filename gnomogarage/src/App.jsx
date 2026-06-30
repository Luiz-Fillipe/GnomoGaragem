import { useState } from 'react'
import './App.css'
import AboutUs from './components/aboutUs_Garage/about_Us.jsx'
import NavBar from './components/navBar_Garage/nav_Bar.jsx'
import Contato from './components/contato_Garage/contato.jsx'
import Rodape from './components/rodape_Garage/rodape.jsx'
import Carrossel from './components/carrossel_Garage/carrossel.jsx'
import Mapa from './components/mapa_Garage/mapa.jsx'

function App() {
  return (
    <>
      <NavBar/>
      <main>
        <Carrossel/>
        <AboutUs />
        <Contato/>
        <Mapa/>
      </main>
      <Rodape/>
    </>
  )
}
export default App
