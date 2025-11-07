import './App.css'
import type { ContactoDTO } from './DTO/ContactoDTO';
import Contactos from './listado/Contactos'
import { useState } from 'react';
import NuevoContacto from './listado/NuevoContacto';


function App() {

  const [contacto,setContacto]=useState<ContactoDTO>();

  return (
    <>
      <Contactos cambiarSeleccionado={setContacto} />
      <NuevoContacto contacto={contacto}/>
    </>
  )
}

export default App
