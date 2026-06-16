import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Contador from './Contador.tsx'
import Calculadora from './Calculadora.tsx'
import FormularioSimple from './FormularioSimple.tsx'
import ToDoList from './ToDoList.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Contador />
    <Calculadora />
    <FormularioSimple />
    <ToDoList />
  </StrictMode>,
)
