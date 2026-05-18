
// ejercicio Nº 5
import { useState, useEffect } from "react";

function App() {
  const [contador, setContador] = useState(0);

  const saludar = () => {
    console.log("Hola");
  };

  useEffect(() => {
    const saludar=() => {
      console.log("Hola");
    };
    saludar();
  }, []);
  return (
    <button onClick={() => setContador(contador + 1)}>
     subir {contador}
    </button>
  );
}

export default App;