console.log("60");
console.log("kyoto drip");
console.log("Siphon");
console.log("Prensa francesa");

// lista de metodos, se llaman arrays
const metodos = ["V60", "Kyoto drip", "Siphon", "Prensa francesa"];

// instruccion que recorre la lista y que hace algo con cada element

for (const metodo of metodos) {
    console.log(metodo);
}

console.log("Fin del programa")

// ejemplo de bucle de reservas en un dia

const reservas = [2, 1, 2, 1, 2];
let total = 0;

// for (const cantidad of reserva) {
// total = total + cantidad;
// }
// ejemplo de un for que corre pero no hace lo que queremos
for (const cantidad of reservas) {
    total = cantidad;
}

console.log(total)