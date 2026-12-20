class Pedido {
  constructor(id, cliente, productos) {
    this.id = id;
    this.cliente = cliente;
    this.productos = productos;
    this.estado = "pendiente";
  }

  calcularTotal() {
    return this.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0
    );
  }

  cambiarEstado(nuevoEstado) {
    const estadosValidos = ["pendiente", "pagado", "enviado", "entregado", "cancelado"];
    if (!estadosValidos.includes(nuevoEstado)) {
      throw new Error("Estado de pedido no válido");
    }
    this.estado = nuevoEstado;
  }
}

class GestorPedidos {
  constructor() {
    this.pedidos = [];
  }

  agregarPedido(pedido) {
    this.pedidos.push(pedido);
  }

  buscarPorId(id) {
    return this.pedidos.find((pedido) => pedido.id === id);
  }
}

if (typeof module !== "undefined") {
  module.exports = { Pedido, GestorPedidos };
}