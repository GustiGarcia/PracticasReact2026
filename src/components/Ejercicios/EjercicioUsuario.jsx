
// Ejercicio Nº 6
import { useState, useEffect } from "react";

function Usuario() {
    const [user, setUser] = useState({ nombre: "Ana", edad: 20 });

    useEffect(() => {
        setUser({ ...user, edad: 21 });
    }, []);

    return <h2>{user.nombre} - {user.edad}</h2>;
}

export default Usuario;

// Solución: Usando el Operador Spread (...) (La más común)
// Los tres puntitos (...) sirven para "copiar" o desparramar todas las propiedades
// que ya tenía el objeto viejo, y después simplemente le agregás al lado la propiedad
// que querés modificar o agregar. De esta forma, el nuevo objeto tendrá todas las
// propiedades del objeto viejo, pero con la propiedad "edad" actualizada a 21.