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