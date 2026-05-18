
// Ejercicio Nº 2
import { useState, useEffect } from "react";

function Saludo() {
  const [nombre, setNombre] = useState("Juan");

  useEffect(() => {
    console.log("Hola " + [nombre]);
  }, [nombre]);

  return (
    <><h1>Hola {nombre}</h1><button onClick={() => setNombre("Pedro")}>
          Cambiar nombre
      </button></>
  );
}

export default Saludo;

/*Identificación del error: El useEffect tenía un arreglo de dependencias vacío [], lo que provocaba que el efecto se ejecutara únicamente en el renderizado inicial. Al cambiar el estado nombre mediante el botón, el efecto no se volvía a ejecutar y el saludo en la consola quedaba desactualizado con el valor viejo.

Solución propuesta: Colocar la variable nombre dentro del arreglo de dependencias [nombre]. De esta forma, React "escucha" activamente los cambios en esa variable de estado y vuelve a ejecutar el useEffect cada vez que el usuario hace click en el botón para cambiar el nombre. Esto asegura que el saludo en la consola siempre refleje el valor actualizado de nombre.*/