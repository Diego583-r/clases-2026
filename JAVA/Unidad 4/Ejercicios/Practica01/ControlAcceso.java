/*
 * Practica 01 / Programa 05 — El acceso al torneo
 * Pide codigo, edad y autorizacion. Rechaza edades negativas y permite entrar
 * solo con el codigo correcto y siendo mayor de edad o teniendo autorizacion.
 * Para practicar: bloquea a menores de 12 aunque tengan autorizacion y muestra
 * mensajes distintos para codigo incorrecto y falta de autorizacion.
 */
import java.util.Scanner;

public class ControlAcceso {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        final String CODIGO = "JAVA26";
        System.out.print("Codigo: ");
        String codigo = teclado.nextLine();
        System.out.print("Edad: ");
        int edad = teclado.nextInt();
        teclado.nextLine();
        System.out.print("Autorizacion (si/no): ");
        String permiso = teclado.nextLine();
        if (edad < 0) {
            System.out.println("Edad no valida");
        } else if (codigo.equals(CODIGO)
                && (edad >= 18 || permiso.equalsIgnoreCase("si"))) {
            System.out.println("Acceso permitido");
        } else {
            System.out.println("Acceso denegado");
        }
        teclado.close();
    }
}