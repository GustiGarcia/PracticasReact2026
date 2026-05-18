import { useState, useEffect } from "react";

function Suma() {
  // 1. Creamos el estado para el resultado
  const [resultado, setResultado] = useState(0);

  // Definimos las variables correctamente (números puros)
  const a = 3; 
  const b = 2;

  // 2. El useEffect se ejecuta cuando el componente se monta
  useEffect(() => {
    setResultado(a + b);
  }, [a, b]); // Se ejecutará si 'a' o 'b' cambian

  // 3. Mostramos el estado
  return <h2>El resultado es: {resultado}</h2>;
}

export default Suma;

//tambien se puede hacer sin el useEffect, directamente en la función del componente, ya que no hay ninguna operación asíncrona ni dependencia externa:
/*
function Suma() {
  const a = 3; 
  const b = 2;
  const resultado = a + b;*/