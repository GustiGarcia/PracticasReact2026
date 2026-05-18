import { useState, useEffect } from "react";

function Reloj() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    // 1. Guardamos el intervalo en una variable para tener el control
    const intervalo = setInterval(() => {
      setSegundos(s => s + 1);
    }, 1000);

    // 2. FUNCIÓN DE LIMPIEZA (Cleanup)
    // React ejecuta esta función automáticamente cuando el componente desaparece de la pantalla
    return () => {
      clearInterval(intervalo); // Esto apaga el temporizador y evita que gaste memoria
    };
  }, []); // Array vacío = solo se ejecuta al montar el componente

  // 3. RETORNO CORRECTO
  // Envolvemos la variable entre etiquetas HTML/JSX reales para que React pueda renderizarlas
  return <h2>Segundos transcurridos: {segundos}</h2>; 
}

export default Reloj;


 {/*
  Para solucionar esto, cualquier useEffect que use temporizadores (setInterval, setTimeout) o suscripciones globales debe incluir una función de limpieza mediante un return al final del efecto.
 */}