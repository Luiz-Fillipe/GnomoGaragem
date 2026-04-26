import { useState } from 'react'
import './App.css'
import AboutUs from './components/AboutUs/about_Us'
import './App.css'
import NavBar from './components/navBar_Garage/nav_Bar.jsx'
import Contato from './components/contato_Garage/contato.jsx'
import Rodape from './components/rodape_Garage/rodape.jsx'
import Carrossel from './components/carrossel_Garage/carrossel.jsx'
import Local from './components/local_Garage/local.jsx'

function App() {
  return (
    <>
      <NavBar/>
      <main>
        <Carrossel/>
        <AboutUs />
        <Contato/>
      </main>
      <Rodape/>
    </>
  )
}
export default App
