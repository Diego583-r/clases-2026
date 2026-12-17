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