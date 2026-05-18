En React, un Hook es una función especial que te permite agregar funcionalidades a un componente.

Los dos hooks más usados son:

useState → para guardar datos que pueden cambiar.
useEffect → para ejecutar código cuando algo ocurre.

useEffect sirve para realizar acciones como:

llamar una API,
guardar datos en localStorage,
modificar el título de la página,
ejecutar código cuando cambia un valor.

useContext... 

Es un Hook que permitecompartir datos globalmente entre componentes, sin necesidad de pasarle variables de un componente padre a un hijo, de ahí a un nieto, y así sucesivamente (un problema conocido como Prop Drilling).
para que sirve? 
 Uso
    pasar datos de manera profunda en el arbol
    actualizar datos pasados a traves del contexto
    especificar valor por defecto
    sobreescribir el contexto para una parte del arbol
    optimizar rerenderizados al pasar objetos y funciones
 
 
solucion de problema


se usa cuando varios componenetens necesitan acceder a la misma informacion
 - usuario logueado
 - tema oscuro o claro
 - idioma de la app

 
que es context api, que problema resuelve?

   Context API es una herramienta nativa de React que permite crear un estado global centralizado para compartir información entre muchos componentes sin importar qué tan lejos estén en el árbol de la aplicación.

   Problema que resuelve: El "Prop Drilling"
   
que es el prop dribling?

   Prop Drilling es un fenómeno o problema que ocurre en React cuando los datos fluyen de arriba hacia abajo (desde un componente padre hacia un componente hijo) a través de las propiedades llamadas props.
   
   El problema surge específicamente cuando tienes un dato en un componente raíz (como el usuario logueado o el idioma) que necesita ser utilizado por un componente que se encuentra varios niveles más abajo en el árbol de la aplicación (por ejemplo, 5 niveles abajo). Para que la información llegue a su destino, te ves obligado a pasar esa propiedad a través de todos los componentes intermedios, a pesar de que a esos componentes del medio no les importa, ni necesitan, ni utilizan realmente esa información.



que hace provider

   Inyección de datos: Se encarga de "inyectar" el valor o los datos globales a los componentes que lo requieran.


   Posicionamiento estratégico: Se coloca deliberadamente en la parte superior del árbol de componentes de la aplicación.


   Envoltura de componentes: Envuelve de manera directa a todos y cada uno de los componentes individuales que van a necesitar acceder a esos datos globales compartidos.


q hace use context

   Es el gancho (hook) que utiliza cualquier componente hijo para conectarse de forma directa al proveedor (Provider).

   Extrae los datos: Permite extraer y consumir la información o los datos globales directamente.


   Evita intermediarios: Consigue los datos de manera directa sin necesidad de tener que pasarlos paso a paso a través de componentes intermedios (evitando el Prop Drilling).


que sucede cuando cambia el estado global?

   Re-renderizado automático: Cada vez que el valor del contexto cambia, todos los componentes que lo consumen se vuelven a renderizar.


   Impacto en el rendimiento: Si los datos cambian con mucha frecuencia (a cada milisegundo), este proceso puede provocar que toda la aplicación se vuelva lenta debido a los excesivos re-renderizados.


use reducer??

   Hook nativo de React que sirve para gestionar el estado de un componente, pero está diseñado específicamente para estados complejos o cuando la lógica para actualizar ese estado depende de múltiples condiciones.

   Es una alternativa avanzada al clásico useState. Si useState es ideal para estados simples (como un verdadero/falso o un texto), useReducer es perfecto para estructuras de datos más grandes (como objetos con muchas propiedades o arreglos de elementos).


   Funciona bajo un patrón de arquitectura muy ordenado (similar a cómo trabaja Redux):

      Estado (State): El valor actual de tus datos.

      Acción (Action): Un objeto que describe qué quieres hacer (por ejemplo: { type: 'AGREGAR_PRODUCTO', payload: nuevoProducto }).

      Reductor (Reducer): Una función pura que recibe el estado actual y la acción, y decide cómo se transformará el estado, devolviendo uno totalmente nuevo.

      Despachador (Dispatch): La función que tú ejecutas para enviar la acción al reductor y activar el cambio.


diferencia entre props y contexto...

   PROPS:
      Flujo de datos: Viajan de arriba hacia abajo, estrictamente de componente padre a componente hijo.
      Intermediarios: Obligatorios. Si el dato va a un componente muy profundo, debes pasarlo por todos los niveles del medio (provocando Prop Drilling).
      Alcance: Local / Limitado. Están pensadas para la comunicación directa entre componentes cercanos.
      Casos de uso comunes: Configurar un componente específico o pasarle datos a su hijo directo (ej. el texto de un botón).


   CONTEXTO:
      Flujo de datos: Fluyen a través de un "canal centralizado" accesible para cualquier componente.
      Intermediarios: Innecesarios. Cualquier componente hijo se conecta directamente al proveedor (Provider) sin tocar a los del medio.
      Alcance: Global. Está pensado para situaciones donde muchos componentes de la app necesitan la misma información.
      Casos de uso comunes: Datos globales compartidos de baja frecuencia (ej. temas de diseño, autenticación, idiomas o carritos de compra).

tarea:

-Armar Dark Mode, usuarios Globales
-un contador global, investigar como compartir el contador entre un navbar, un home y un footer
login fake, usuario global
un carrito, productos, total, cantidad
colores dinamicos, colores globales, fondo y texto
