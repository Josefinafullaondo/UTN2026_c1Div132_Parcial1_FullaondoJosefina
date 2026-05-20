//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() {
    let carritoGuardado = localStorage.getItem("carrito");
    
   
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado);
    } else {
        return [];
    }
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) {
  
    console.log(carrito);
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function sumarAlCarrito(e) {
    // Obtenemos la referencia al elemento clickeado 
    let elementoClickeado = e.target;
    
    // Buscamos todos los botones de sumar para encontrar el índice del clickeado
    let botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    
    // Usamos el Spread Operator para convertir NodeList a Array y usar indexOf 
    let index = [...botonesSumar].indexOf(elementoClickeado);
    
    // Con ese índice, capturamos la información exacta del producto en el DOM
    let nombres = document.querySelectorAll(".nombre-producto");
    let precios = document.querySelectorAll(".precio-producto");
    
    let nombreProd = nombres[index].textContent;
    // Removemos el signo '$' y lo convertimos a número usando un operador
    let precioProd = precios[index].textContent.replace("$", "") * 1; 

    // Obtenemos el carrito actual
    let carrito = obtenerCarrito();
    
    // Buscamos si el producto ya existe en el carrito
    let indexProducto = carrito.findIndex(prod => prod.nombre === nombreProd);

    if (indexProducto !== -1) {
        // Si existía, solo se aumenta la cantidad en 1
        carrito[indexProducto].cantidad += 1;
    } else {
        // Si no existía, se agrega comenzando su cantidad en 1 
        carrito.push({ nombre: nombreProd, precio: precioProd, cantidad: 1 });
    }

    // Mostrar un alert() con el nombre del producto agregado
    alert("Un/una: " + nombreProd + " fue agregado al carrito");

    // Guardamos la actualización
    guardarCarrito(carrito);
}

function restarDelCarrito(e) {
    let elementoClickeado = e.target;
    let botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");
    let index = [...botonesRestar].indexOf(elementoClickeado);

    let nombres = document.querySelectorAll(".nombre-producto");
    let nombreProd = nombres[index].textContent;

    let carrito = obtenerCarrito();

    // En caso de intentar eliminar con carrito vacío, avisar con alert 
    if (carrito.length === 0) {
        alert("No hay ningún producto guardado en el carrito");
        return; // No sigue buscando 
    }

    let indexProducto = carrito.findIndex(prod => prod.nombre === nombreProd);

    if (indexProducto !== -1) {
        // Si existía, se decrementa la cantidad en 1 
        carrito[indexProducto].cantidad -= 1;
        
        // Mostrar alert con el nombre del producto eliminado
        alert("Un/una: " + nombreProd + " fue eliminado del carrito");

        // El carrito no guarde ningún producto con cantidad en 0 
        if (carrito[indexProducto].cantidad === 0) {
            carrito.splice(indexProducto, 1);
        }
    } else {
        //Si no existía el producto previamente, mostrar alert 
        alert("No hay más " + nombreProd + " en el carrito");
    }

    //Lograr que al tocar el botón "-" se decremente en LocalStorage
    guardarCarrito(carrito);
}

//--- Asociacion del evento "click" a los botones "+" y "-" ---//
window.addEventListener("DOMContentLoaded", () => {
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
