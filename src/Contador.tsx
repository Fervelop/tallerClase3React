import { useState } from 'react'

function Contador() {

const [contador, setContador] = useState(0);
return (
<>
    <h1 style={{color: contador > 0 ? "green" : contador < 0 ? "red" : "black"}}>{contador}</h1>
    <button onClick={() => setContador(contador + 1)}>+</button>
    <button onClick={() => setContador(contador - 1)}>-</button>
    <button onClick={() => setContador(0)}>Reset</button>
    <button onClick={() => setContador(contador + 10)}>+10</button>
    <button onClick={() => setContador(contador - 10)}>-10</button>
</>
)
}

export default Contador;