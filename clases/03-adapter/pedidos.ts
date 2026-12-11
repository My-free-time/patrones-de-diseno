type Pedido = { id: string; totalCentavos: number };
type PedidoProveedor = { numero: string; importeCentavos: number };

function adaptarPedido(respuesta: PedidoProveedor): Pedido {
  return {
    id: respuesta.numero,
    totalCentavos: respuesta.importeCentavos,
  };
}

function resumirPedido(pedido: Pedido): string {
  return `${pedido.id}: ${pedido.totalCentavos} centavos`;
}

const respuesta = { numero: "P-42", importeCentavos: 2500 };
console.log(resumirPedido(adaptarPedido(respuesta)));
