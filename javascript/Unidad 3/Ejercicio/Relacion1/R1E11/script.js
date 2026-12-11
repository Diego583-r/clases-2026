function juegoPiedraPapelTijeras(eleccionJugador) {
  let opciones = ["piedra", "papel", "tijeras"]
  let indice = Math.floor(Math.random() * opciones.length)
  let eleccionMaquina = opciones[indice]
  let resultado = "Empate"
  if (eleccionJugador !== eleccionMaquina) {
    let gana = (eleccionJugador === "piedra" && eleccionMaquina === "tijeras") ||
               (eleccionJugador === "papel" && eleccionMaquina === "piedra") ||
               (eleccionJugador === "tijeras" && eleccionMaquina === "papel")
    if (gana) {
      resultado = "Ganas"
    } else {
      resultado = "Pierdes"
    }
  }
  return [eleccionMaquina, resultado]
}

// PROGRAMA PRINCIPAL
let eleccion = prompt("Elige piedra, papel o tijeras.")
if (eleccion !== null) {
  eleccion = eleccion.trim().toLowerCase()
}
if (["piedra", "papel", "tijeras"].includes(eleccion)) {
  let partida = juegoPiedraPapelTijeras(eleccion)
  alert("Has elegido " + eleccion + " y la máquina ha elegido " + partida[0] + ". Resultado: " + partida[1] + ".")
} else {
  alert("No se ha jugado la partida porque la elección no es válida o se ha cancelado.")
}