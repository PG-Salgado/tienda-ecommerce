const assert = require("node:assert");
const { Pedido } = require("../js/pedidos.js");

const pedido = new Pedido(1, "Ana Pérez", [
  { nombre: "Zapatillas", precio: 39990, cantidad: 1 },
  { nombre: "Calcetines", precio: 4990, cantidad: 2 }
]);

assert.strictEqual(pedido.calcularTotal(), 49970);
pedido.cambiarEstado("pagado");
assert.strictEqual(pedido.estado, "pagado");
assert.throws(() => pedido.cambiarEstado("inexistente"));
console.log("Pruebas superadas");