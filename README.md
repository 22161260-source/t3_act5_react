#  Introducción a React - Fundamentos y Primer Componente


Proyecto de práctica creado con **Vite + React**, como parte de la actividad *"Curso React"*. La aplicación integra los conceptos fundamentales de React: componentes funcionales, props, estado (`useState`), eventos y renderizado dinámico de listas.

---

##  Descripción del proyecto

Esta mini aplicación combina distintos componentes que demuestran los conceptos aprendidos durante el curso:

| Componente | Descripción |
|---|---|
| `Saludo.jsx` | Componente funcional simple que muestra el título y la introducción de la app. |
| `Perfil.jsx` | Componente que recibe **props** (`nombre` y `carrera`) y las muestra en pantalla. |
| `Contador.jsx` | Componente con **estado** (`useState`) que permite aumentar y disminuir un valor numérico mediante botones. |
| `ListaTareas.jsx` | Componente que renderiza dinámicamente una lista de tareas usando `.map()` sobre un arreglo. |

###  Vista previa de la app

- **Título:** Mi primera aplicación en React
- **Perfil:** Nombre — Ivone Vargas · Carrera — Ingeniería en Sistemas Computacionales
- **Contador:** Valor: 0, con botones **Aumentar** y **Disminuir**
- **Lista de tareas:**
  - Aprender React
  - Practicar Props
  - Usar useState
  - Subir proyecto a GitHub

---

##  Código de los componentes

### `Saludo.jsx` — Componente funcional simple

```jsx
function Saludo() {
  return (
    <div className="tarjeta">
      <h2>¡Hola React!</h2>
      <p>Este es mi primer componente funcional.</p>
    </div>
  );
}

export default Saludo;
```

Es el componente más básico de la app: no recibe props ni maneja estado, solo retorna JSX fijo. Sirve como introducción visual antes de mostrar el resto de los componentes.

### `Perfil.jsx` — Componente con props

```jsx
function Perfil(props) {

  return (
    <div className="tarjeta">
      <h2>Mi Perfil</h2>

      <p>Nombre: {props.nombre}</p>

      <p>Carrera: {props.carrera}</p>
    </div>
  );

}

export default Perfil;
```

Este componente recibe la información a través del objeto `props`, específicamente `props.nombre` y `props.carrera`. Los valores no se definen dentro del componente, sino que se le pasan desde `App.jsx` al momento de usarlo, lo que lo hace reutilizable para mostrar el perfil de cualquier persona.

### `Contador.jsx` — Componente con estado (useState)

```jsx
import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div className="tarjeta">
      <h2>Contador</h2>

      <p>Valor: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>
        Aumentar
      </button>

      <button onClick={() => setContador(contador - 1)}>
        Disminuir
      </button>
    </div>
  );
}

export default Contador;
```

Aquí se usa el Hook `useState` para crear la variable `contador` (inicializada en `0`) junto con la función `setContador`, encargada de actualizarla. Cada clic en los botones **Aumentar** o **Disminuir** llama a `setContador`, lo que actualiza el valor y provoca que React vuelva a renderizar el componente mostrando el nuevo número.

### `ListaTareas.jsx` — Lista renderizada dinámicamente
```jsx
import { useState } from "react";

function ListaTareas() {
  const [tareas, setTareas] = useState([
    "Aprender React",
    "Practicar Props",
    "Usar useState",
    "Subir proyecto a GitHub"
  ]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") {
      return;
    }
    setTareas([...tareas, nuevaTarea]);
    setNuevaTarea("");
  };

  return (
    <div className="tarjeta">
      <h2>Lista de tareas</h2>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />
      <button onClick={agregarTarea}>
        Agregar
      </button>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;
```

El arreglo `tareas` se recorre con `.map()` para generar dinámicamente un elemento `<li>` por cada tarea, asignando una `key` única (`index`) a cada uno, tal como lo pide React al renderizar listas.

### `App.jsx` — Componente principal

```jsx
import "./App.css";
import Saludo from "./components/Saludo";
import Perfil from "./components/Perfil";
import Contador from "./components/Contador";
import ListaTareas from "./components/ListaTareas";

function App() {
  return (
    <div className="contenedor">
      <h1>Mi primera aplicación en React</h1>

      <Saludo />
      <Perfil
        nombre="Ivone Vargas"
        carrera="Ingeniería en Sistemas Computacionales"
      />
      <Contador />
      <ListaTareas />
    </div>
  );
}

export default App;
```

`App.jsx` importa y organiza todos los componentes de la aplicación. Es aquí donde se le pasan las props `nombre` y `carrera` al componente `Perfil`.

### `App.css` — Estilos de la aplicación

```css
body {
  margin: 0;
  padding: 0;
  background-color: #f4f6f9;
  font-family: Arial, Helvetica, sans-serif;
}

#root {
  display: flex;
  justify-content: center;
}

.contenedor {
  width: 700px;
  margin: 30px;
}

h1 {
  text-align: center;
  color: #0d6efd;
}

.tarjeta {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0,0,0,.15);
}

button {
  margin-right: 10px;
  margin-top: 10px;
  padding: 8px 18px;
  border: none;
  border-radius: 6px;
  background: #0d6efd;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #0b5ed7;
}
input{
  padding:8px;
  width:250px;
  border-radius:6px;
  border:1px solid #ccc;
  margin-right:10px;
}

ul{
  text-align:left;
  margin-top:20px;
}

li{
  margin:8px 0;
}
```

Define el estilo general de la app: fondo claro, tipografía, y la clase `.tarjeta`, que le da a cada componente su apariencia de tarjeta con bordes redondeados y sombra.

---

##  Tecnologías utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- JavaScript (ES6+)
- CSS
- gh-pages (para el despliegue)

---

##  Cómo correr el proyecto localmente

```bash
# Clonar el repositorio
git clone https://github.com/22161260-source/t3_act5_react

# Entrar a la carpeta del proyecto
cd t3_act5_react

# Instalar dependencias
npm install

# Correr el proyecto en modo desarrollo
npm run dev
```

El proyecto quedará disponible en `http://localhost:5173/`.

---

##  Despliegue en GitHub Pages

El proyecto fue desplegado utilizando el paquete `gh-pages`:

```bash
npm install gh-pages --save-dev
npm run deploy
```

Configuración utilizada en `vite.config.js`:

```js
base: '/t3_act5_react/'
```

Scripts agregados en `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

---

##  Cuestionario

### a) ¿Qué diferencia hay entre props y state en React?

Las **props** son datos que un componente recibe *desde afuera*, es decir, desde su componente padre. Son de solo lectura: el componente que las recibe no puede modificarlas directamente, solo mostrarlas o usarlas. Sirven para hacer que un componente sea reutilizable con distinta información (por ejemplo, `Perfil` puede mostrar cualquier nombre y carrera que se le pasen).

El **state** (estado), en cambio, son datos que vive *dentro* del propio componente y que sí pueden cambiar con el tiempo, normalmente como respuesta a una interacción del usuario (un clic, escribir en un input, etc.). Cuando el estado cambia, React vuelve a renderizar el componente automáticamente para reflejar el nuevo valor.

En resumen: **props = información que llega de afuera y no cambia dentro del componente**, **state = información interna que el componente puede modificar y que provoca un re-render**.

### b) ¿Por qué es importante usar una key al renderizar una lista de elementos?

La `key` le permite a React identificar de forma única cada elemento dentro de una lista. Gracias a esto, React puede saber exactamente qué elementos cambiaron, se agregaron o se eliminaron, sin tener que volver a renderizar toda la lista completa desde cero. Esto mejora el rendimiento y evita errores visuales o de comportamiento (como que el estado de un elemento "salte" a otro elemento cuando la lista cambia de orden). Si no se usa una `key`, React muestra una advertencia en consola y puede tener un comportamiento poco predecible al actualizar la interfaz.

### c) Explica con tus propias palabras qué hace la función useState y da un ejemplo de dónde la usaste en tu mini aplicación.

`useState` es un *Hook* de React que permite agregar estado a un componente funcional. Al llamarlo, se le pasa un valor inicial y devuelve un arreglo con dos elementos: la **variable de estado actual** y una **función para actualizarla**. Cada vez que se llama a esa función para actualizar el estado, React vuelve a renderizar el componente con el nuevo valor.

En mi mini aplicación lo usé en el componente `Contador.jsx` para manejar el valor numérico que se muestra en pantalla:

```jsx
const [contador, setContador] = useState(0);

<p>Valor: {contador}</p>

<button onClick={() => setContador(contador + 1)}>
  Aumentar
</button>

<button onClick={() => setContador(contador - 1)}>
  Disminuir
</button>
```

Aquí, `contador` guarda el número actual y `setContador` se llama directamente dentro de cada botón (con una función flecha) para incrementar o disminuir el valor cada vez que el usuario hace clic, provocando que el componente se vuelva a renderizar con el nuevo número.

### d) Enlace del repositorio de GitHub

🔗 (https://github.com/22161260-source/t3_act5_react)

### e) Enlace del proyecto desplegado en Gh_Pages

🔗 (https://22161260-source.github.io/t3_act5_react/)

---


