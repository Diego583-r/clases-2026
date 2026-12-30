/*
 * Practica 01 / Programa 03 — Tu carnet gamer
 * Lee edad, nombre completo y juego favorito. Muestra el nombre en mayusculas,
 * el juego, la longitud del nombre y la edad del proximo ano.
 * Para practicar: observa que ocurre si quitas el nextLine() que limpia el
 * salto de linea; pide tambien la ciudad y muestrala en minusculas; muestra la
 * inicial si el nombre no esta vacio.
 */
import java.util.Scanner;

public class CarnetGamer {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print("Edad: ");
        int edad = teclado.nextInt();
        teclado.nextLine();
        System.out.print("Nombre completo: ");
        String nombre = teclado.nextLine();
        System.out.println("Cuidad:");
        String ciudad = teclado.nextLine();
        System.out.print("Juego favorito: ");
        String juego = teclado.nextLine();
        System.out.println(nombre.toUpperCase());
        System.out.println("Juego: " + juego);
        System.out.println("Letras y espacios: " + nombre.length());
        System.out.println("El proximo año: " + (edad + 1));
        System.out.println("Ciudad: " + ciudad.toLowerCase());
        if (!nombre.isEmpty()) {
            System.out.println("Inicial: " + nombre.charAt(0));
        }
        teclado.close();
    }
}