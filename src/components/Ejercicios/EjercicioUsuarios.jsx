
// Ejercicio Nº 4
import { useState, useEffect } from "react";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsuarios(data));
  }, []);

  return (
    <ul>
      {usuarios.map(u => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

export default Usuarios;

//error: bucle infinito, se llama a la api cada vez que se actualiza el estado, y el estado se actualiza cada vez que se llama a la api. Para solucionarlo, hay que pasar un array vacío como segundo argumento del useEffect, para que solo se llame a la api una vez, cuando se monta el componente.