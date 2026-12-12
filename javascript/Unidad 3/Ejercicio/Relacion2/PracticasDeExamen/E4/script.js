// Escribe aquí tus funciones.

function validarPaseGym(cadenaTexto) {
let esValido = false;
const CADENA_DIVIDIDA = cadenaTexto.split("-");
console.log("CADENA_DIVIDIDA", CADENA_DIVIDIDA)

console.log("FUNCION", cadenaTexto)
}
// PROGRAMA PRINCIPAL
// Descomenta cada bloque completo cuando hayas implementado su función.

// BLOQUE 1 - Validar un pase con dígito de control

let pruebasPase = [
    "PN-S-042-8",
    "PN-E-007-2",
    "PN-S-043-9",
    "PN-E-007-3",
    "PN-E-000-5",
    "pn-S-042-8",
    "PN-S-0A2-8"
];
for (let p = 0; p < pruebasPase.length; p++) {
    console.log("El pase " + pruebasPase[p] + " es válido: " + validarPaseGym(pruebasPase[p]) + " (esperado: " + (p < 2) + ").");
}


// BLOQUE 2 - Procesar las entradas y salidas
/*
let paseSanta = "PN-S-042-8", paseElfo = "PN-E-007-2";
console.log("Códigos del control de aforo: [" + procesarAccesos([paseSanta,paseElfo,paseSanta,paseSanta,paseElfo,paseSanta],["ENTRA","ENTRA","ENTRA","SALE","SALE","SALE"],1) + "] (esperado: 0,5,3,0,4,4)");
console.log("Prioridad de errores: [" + procesarAccesos(["mal",paseSanta,paseSanta],["X","X","ENTRA"],0) + "] (esperado: 1,2,5)");
*/

// BLOQUE 3 - Elaborar la auditoría de accesos
/*
let s42 = "PN-S-042-8", e7 = "PN-E-007-2", e9 = "PN-E-009-4";
console.log("Informe [entradas,salidas,errores 1 a 5,pico,índice del pico,S finales,E finales]: [" + auditarAccesos([s42,e7,s42,s42,e7,s42],["ENTRA","ENTRA","ENTRA","SALE","SALE","SALE"],1) + "] (esperado: 1,1,0,0,1,2,1,1,0,0,0)");
console.log("Informe con varios usuarios: [" + auditarAccesos([s42,e7,e9,e7,"mal",s42,e9],["ENTRA","ENTRA","ENTRA","SALE","ENTRA","X","ENTRA"],2) + "] (esperado: 3,1,1,1,0,0,1,2,1,1,1)");
console.log("Informe vacío: [" + auditarAccesos([],[],3) + "] (esperado: 0,0,0,0,0,0,0,0,-1,0,0)");
*/