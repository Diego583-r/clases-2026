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
