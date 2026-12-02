// Crea una función elementoAleatorio  que reciba un array como parámetro y devuelva un elemento aleatorio de ese array. Por ejemplo, si el array es ['a', 'b', 'c'] , la función podría devolver b  o cualquier otro elemento del array.
function elementoAleatorio(arr) {
    let resultado;
    if (arr.length === 0) {
        resultado = null;
    } else {
        const indiceRandom = Math.floor(Math.random() * arr.length);
        resultado = arr[indiceRandom];
    }
    return resultado;
}
const array = [];
let numUsuario
let finPrograma = false
do {
    numUsuario = prompt("Introduce los elementos en el array:\n('fin' para terminar)").toLowerCase().trim();
    if (numUsuario === "fin") {
        finPrograma = true;
    } else if (numUsuario !== "") {
        array.push(numUsuario);
    }
} while (!finPrograma);
console.log("Array completo:", array);
console.log("Elemento aleatorio:", elementoAleatorio(array));