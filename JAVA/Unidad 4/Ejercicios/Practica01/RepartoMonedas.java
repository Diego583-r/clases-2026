/*
 * Practica 01 / Programa 02 — Repartir un tesoro
 * Con monedas y jugadores, calcula cuantas monedas enteras recibe cada uno,
 * cuantas sobran y la media decimal; muestra tambien cuantas se reparten.
 * Para practicar: prueba 5 monedas y 8 jugadores; calcula monedas adicionales
 * necesarias para dar 3 mas a cada jugador; muestra la longitud del nombre
 * de un tesoro.
 */
public class RepartoMonedas {
    public static void main(String[] args) {
        int monedas = 47;
        int jugadores = 6;
        int porJugador = monedas / jugadores;
        int sobrantes = monedas % jugadores;
        double media = (double) monedas / jugadores;
        System.out.println("Monedas: " + monedas);
        System.out.println("Cada jugador: " + porJugador);
        System.out.println("Sobran: " + sobrantes);
        System.out.println("Media: " + media);
        System.out.println("Repartidas: "
                + (porJugador * jugadores));
    }
}