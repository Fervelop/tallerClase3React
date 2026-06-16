import { useState } from 'react'

function FormularioSimple() {

const [nombre, setNombre] = useState("");
const [correo, setCorreo] = useState("");
const [telefono, setTelefono] = useState("");
const [ciudad, setCiudad] = useState("");
const registrar = (e) => {e.preventDefault(); alert("Usuario registrado: " + nombre + ", " + correo + ", " + telefono + ", " + ciudad);}

return (
<>
<h1>Formulario de Registro</h1>
<input
type="text"
placeholder='Ingrese su nombre'
value={nombre}
onChange={(e) => setNombre(e.target.value)}
/>
<input
type="email"
placeholder='Ingrese su correo'
value={correo}
onChange={(e) => setCorreo(e.target.value)}
/>
<input
type="number"
placeholder='Ingrese su teléfono'
value={telefono}
onChange={(e) => setTelefono(e.target.value)}
/>
<input
type="text"
placeholder='Ingrese su ciudad'
value={ciudad}
onChange={(e) => setCiudad(e.target.value)}
/>
<button onClick={registrar}>Registrar</button>
</>
);
}

export default FormularioSimple;