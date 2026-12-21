/*
 * Practica 01 / Programa 04 — Entradas con descuento
 * Lee precio y cantidad de entradas, rechaza valores no positivos y calcula
 * el total. Aplica un 20 % de descuento desde cinco entradas y un 10 % desde
 * tres. Para practicar: anade un 30 % desde diez entradas y muestra tambien
 * el precio original.
 */
import java.util.Locale;
import java.util.Scanner;

public class TiendaEntradas {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        System.out.print("Precio de entrada: ");
        double precio = teclado.nextDouble();
        System.out.print("Numero de entradas: ");
        int cantidad = teclado.nextInt();
        if (precio <= 0 || cantidad <= 0) {
            System.out.println("Datos no validos");
        } else {
            double total = precio * cantidad;
            if (cantidad >= 5) {
                total *= 0.80;
            } else if (cantidad >= 3) {
                total *= 0.90;
            }
            System.out.printf(Locale.US, "Total: %.2f EUR%n", total);
        }
        teclado.close();
    }
}
