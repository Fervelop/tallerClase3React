import { useState } from 'react'

function Calculadora() {

const [n1, setN1] = useState("");
const [n2, setN2] = useState("");
const [resultado, setResultado] = useState(0);
return (
<>
<h1>Calculadora</h1>
<input

type="number"
placeholder='Ingrese el primer numero'
value={n1}
onChange={(e) =>
setN1(e.target.value)
}
/>
<input
type="number"
placeholder='Ingrese el segundo numero'
value={n2}
onChange={(e) =>
setN2(e.target.value)
}
/>
<button onClick={() => setResultado(Number(n1) + Number(n2))}>Sumar</button>
<button onClick={() => setResultado(Number(n1) * Number(n2))}>Multiplicar</button>
<button onClick={() => setResultado(Number(n1) - Number(n2))}>Restar</button>
<button onClick={() => setResultado(Number(n1) / Number(n2))}>Dividir</button>
<button onClick={() => {setN1(""); setN2(""); setResultado(0); }}>Limpiar</button>
<h2>{resultado}</h2>
</>
);
}

export default Calculadora;