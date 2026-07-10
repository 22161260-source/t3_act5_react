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