//--- Funcion que obtiene el carrito del LocalStorage, lo pasa a un array y lo retorna ---//
function obtenerCarrito() {
    let carritoGuardado = localStorage.getItem("carrito");
    
    // Si existe, lo parseamos. Si no, devolvemos un array vacío.
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado);
    } else {
        return [];
    }
}

function cargarProductosCarrito() {
    let tabla = document.getElementById("tabla-carrito");
    let carrito = obtenerCarrito(); 
    let total = 0;

    // Reseteamos el contenido de la tabla dejando solo el encabezado original
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
    `;

    // Recorremos el listado de productos para agregarlos a la tabla
    carrito.forEach(producto => {
        // Validamos que la cantidad sea un número válido y mínimo de 1
        if (producto.cantidad >= 1) {
            // Sumamos la fila a la tabla
            tabla.innerHTML += `
                <tr>
                    <td>${producto.nombre}</td>
                    <td>${producto.cantidad}</td>
                    <td>$${producto.precio}</td>
                </tr>
            `;
            // Calculamos el total multiplicando precio por cantidad 
            total += (producto.precio * producto.cantidad);
        }
    });

    // Actualizamos el valor final a pagar (si no hay nada, el total quedó en 0 por defecto)
    let elementoValorFinal = document.getElementById("valor-final");
    elementoValorFinal.textContent = "El valor final a pagar es de: $" + total;
}

function limpiarCarrito() {
    // Borramos el carrito del LocalStorage 
    localStorage.removeItem("carrito");

    // Mostramos el alert confirmando la acción 
    alert("Carrito limpiado correctamente");

    // Volvemos a llamar a la función para que recargue la tabla (ahora vacía) y ponga el total en $0
    cargarProductosCarrito();
}

// Asociar evento al botón
window.addEventListener("DOMContentLoaded", () => {
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});