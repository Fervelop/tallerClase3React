import { useState } from 'react'

function ToDoList() {

const [tarea, setTarea] = useState("");
const [tareas, setTareas] = useState([]);
const agregarTarea = () => {
if (!tarea.trim()) return;
setTareas([
...tareas,
tarea
]);
setTarea("");
};
const eliminar = (indice) => {

const nuevasTareas =
tareas.filter(
(_, index) =>
index !== indice
);
setTareas(nuevasTareas);
};
return (
<div>
<h1>Lista de Tareas</h1>
<input
value={tarea}
onChange={(e) =>
setTarea(e.target.value)
}
/>
<button onClick={agregarTarea}>
Agregar
</button>
<ul>
{
tareas.map((item, index) => (
<li key={index}>
{item}
<button
onClick={() =>
eliminar(index)
}
>
Eliminar
</button>
</li>
))
}
</ul>
</div>
);
}

export default ToDoList;