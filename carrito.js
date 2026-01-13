let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    total += precio;
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalSpan = document.getElementById("total");
    document.getElementById("contador").textContent = carrito.length

    lista.innerHTML = "";

    carrito.forEach(function(producto, index) {
        const li = document.createElement("li");
        li.innerHTML =
            producto.nombre + " - $" + producto.precio +
            ' <button onclick="eliminarDelCarrito(' + index + ')">❌</button>';
        lista.appendChild(li);
    });

    totalSpan.textContent = total;
}

function eliminarDelCarrito(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    mostrarCarrito();
}

function enviarWhatsApp() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    let mensaje = "🛒 Pedido:%0A";

    carrito.forEach(function(producto) {
        mensaje += "- " + producto.nombre + ": $" + producto.precio + "%0A";
    });

    mensaje += "%0ATotal: $" + total;

    const numero = "18492496558";
    const url = "https://wa.me/" + numero + "?text=" + mensaje;

    window.open(url, "_blank");
}
function toggleCarrito() {
    const body = document.getElementById("carrito-body");

    if (body.style.display === "none" || body.style.display === "") {
        body.style.display = "block";
    } else {
        body.style.display = "none";
    }
}