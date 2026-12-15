function aMinutos(horaTexto) {
    let partes = horaTexto.split(':');
    let horas = Number(partes[0]);
    let minutos = Number(partes[1]);
    return (horas * 60) + minutos;
}

function pedirHoraValida(mensaje) {
    let minutosTotales;
    let horaTexto;

    do {
        horaTexto = prompt(mensaje);
        let partes = horaTexto.split(':');
        let horas = Number(partes[0]);
        let minutos = Number(partes[1]);

        if (partes.length !== 2 || isNaN(horas) || isNaN(minutos) || horas < 0 || horas > 23 || minutos < 0 || minutos > 59) {
            alert("Formato inválido o fuera del día (00:00 a 23:59). Vuelve a intentarlo.");
            minutosTotales = -1;
        } else {
            minutosTotales = aMinutos(horaTexto);
        }
    } while (minutosTotales < 0 || minutosTotales > 1439);  

    return horaTexto;
}
function citasSolapadas(inicio1, fin1, inicio2, fin2) {
    let i1 = aMinutos(inicio1);
    let f1 = aMinutos(fin1);
    let i2 = aMinutos(inicio2);
    let f2 = aMinutos(fin2);

    return i1 < f2 && i2 < f1;
}
let horaInicio1 = pedirHoraValida("Introduce la hora de inicio 1:\n(formato 00:00)");
let horaFin1 = pedirHoraValida("Introduce la hora de fin 1:\n(formato 00:00)");
let horaInicio2 = pedirHoraValida("Introduce la hora de inicio 2:\n(formato 00:00)");
let horaFin2 = pedirHoraValida("Introduce la hora de fin 2:\n(formato 00:00)");
let resultado = citasSolapadas(horaInicio1, horaFin1, horaInicio2, horaFin2)

console.log(`Cita 1: ${horaInicio1}-${horaFin1} | Cita 2: ${horaInicio2}-${horaFin2} | ¿Está solapado?: ${resultado}`);