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