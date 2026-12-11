type TarifaEnvio = (subtotal: number) => number;

const retiro: TarifaEnvio = () => 0;
const estandar: TarifaEnvio = () => 500;

function totalPedido(subtotal: number, tarifa: TarifaEnvio): number {
  return subtotal + tarifa(subtotal);
}

const promocional: TarifaEnvio = (subtotal) => (subtotal >= 3000 ? 0 : 500);

console.log(totalPedido(2999, promocional));
console.log(totalPedido(3000, promocional));
console.log(totalPedido(2000, retiro));
