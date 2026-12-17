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