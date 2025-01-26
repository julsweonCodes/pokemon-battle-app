public class Battle {
    Pokemon winner;
    public Battle(Pokemon pokemon1, Pokemon pokemon2) {

        //check if poke are alive:

        if (pokemon1.isAlive() && pokemon2.isAlive()) {
            System.out.println("Welcome to the thunder dome!");
            System.out.println("Setting Seed");
            pokemon1.setSeed(10);
            pokemon2.setSeed(11);

            System.out.println("Battle between " + pokemon1.name + " & " + pokemon2.name);

            while (pokemon1.isAlive() && pokemon2.isAlive()) {
                pokemon1.makeMove(pokemon2);
                pokemon2.makeMove(pokemon1);
            }

            System.out.println("END OF GAME!!!");

            if (pokemon1.isAlive()) {
                winner = pokemon1;
            } else {
                winner = pokemon2;
            }

            System.out.println("The winner is " + winner.name);
        }
    }
}