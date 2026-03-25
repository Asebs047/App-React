import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import { Saludo } from './components/Saludo'
import { Padre } from './components/Padre.jsx'
import { Contador } from './components/contador.jsx'
import { Efecto } from './components/Efecto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Saludo nombre="Sebatian" edad={18} />

    <Padre />

    <Contador />

    <Efecto />


  </StrictMode>,
)
