/*
 * Practica 01 / Programa 01 — Una ficha de jugador
 * Declara una constante META y variables para nombre, puntos, energia y rango.
 * Aumenta los puntos, calcula si se alcanza la meta e imprime la ficha.
 * Para practicar: cambia los puntos iniciales a 90; anade una variable vidas
 * y resta una vida antes de mostrarla; usa print/println para mostrar nombre
 * y rango en una sola linea.
 */
public class FichaJugador {
    public static void main(String[] args) {
        final int META = 100;
        String nombre = "Alex";
        int puntos = 25;
        double energia = 8.5;
        char rango = 'B';
        puntos += 10;
        puntos++;
        boolean superaMeta = puntos >= META;
        System.out.println("Jugador: " + nombre);
        System.out.println("Puntos: " + puntos);
        System.out.println("Energia: " + energia);
        System.out.println("Rango: " + rango);
        System.out.println("Meta alcanzada: " + superaMeta);
    }
}