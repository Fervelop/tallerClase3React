import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 /* const saludar = () => {
    alert("Hola React");
  }
  const mensaje = () => {
    alert("Hola React, este es un mensaje de alerta");
  }
  const fecha = () => {
    alert("Hola React, la fecha de hoy es: " + new Date().toLocaleDateString());
  }
    const nombre = () => {
    alert("Hola React, mi nombre es: Fernando");
  }
  return (
    <>
      <button onClick={saludar}>
        Saludar
      </button>
      <button onClick={mensaje}>
        Mensaje
      </button>
      <button onClick={fecha}>
        Fecha
      </button>
      <button onClick={nombre}>
        Nombre
      </button>
    </>
  )*/
 /*
    const sumar = () => {
    console.log("Sumando...");
    }
    return (
    <button onClick={sumar}>
      Sumar
    </button>
    ); */
/*
    const capturar = (e) => {
console.log(e.target.value);
}
return (
<input
type="text"
onChange={capturar}
/>
);*/
/*
const enviar = (e) => {
e.preventDefault();
alert("Formulario enviado");
}
return (
<form onSubmit={enviar}>
<button>Enviar</button>
</form>
);*/

/* ACTIVIDAD
const tecla = (e) => {
console.log(e.key);
}
return (
<input
onKeyDown={tecla}
/>
); */
/*
const [contador, setContador] = useState(0);
return (
<>
<h1>{contador}</h1>
<button
onClick={() => setContador(contador + 1)}
>
Incrementar
</button>
</>
);*/
/*
const [contador, setContador] = useState(0);
return (
<>
<h1>{contador}</h1>
<button
onClick={() => setContador(contador + 1)}
>
+
</button>
<button
onClick={() => setContador(contador - 1)}
>
-
</button>
<button
onClick={() => setContador(0)}
>
Reset
</button>
<button
 onClick={() => setContador(contador + 10)}>
  +10
</button>
</>
); */
/*  EJERCICIO IMPUT CONTROLADO */
const [nombre, setNombre] = useState("");
const [edad, setEdad] = useState(0);
const [correo, setCorreo] = useState("");

return (
<>
<h1>Nombre</h1>
<input
type="text"
value={nombre}
onChange={(e) =>
setNombre(e.target.value)
}
/>
<h2>{"Mi nombre es " + nombre}</h2>
<h1>Edad</h1>
<input
type="number"
value={edad}
onChange={(e) =>
setEdad(e.target.value)
}
/>
<h2>{"Mi edad es " + edad + " años"}</h2>
<h1>Correo</h1>
<input
type="email"
value={correo}
onChange={(e) =>
setCorreo(e.target.value)
}
/>
<h2>{"Mi correo es " + correo}</h2>
</>
);


}

export default App
