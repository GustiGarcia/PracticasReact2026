import { useState, useEffect } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  // El useEffect ahora SOLO observa. No modifica el contador adentro.
  useEffect(() => {
    console.log("El contador cambió y ahora vale: " + contador);
    // Acá podrías hacer otras cosas, como guardar el número en localStorage
  }, [contador]); // Monitorea 'contador'

  return (
    <div>
      <h2>{contador}</h2>
      {/* El botón es el ÚNICO encargado de sumar 1 */}
      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>
    </div>
  );
}

export default Contador;