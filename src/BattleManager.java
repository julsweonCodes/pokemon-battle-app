public class BattleManager {
    public void manageBattle(Pokemon pokemonFighterX, Pokemon pokemonFighterY) {
        Battle battle = new Battle(pokemonFighterX, pokemonFighterY);
        battle.start();

        while (pokemonFighterX.getCurrentHitPoints() > 0 && pokemonFighterY.getCurrentHitPoints() > 0) {
            battle.processTurn(pokemonFighterX, pokemonFighterY);

            if (pokemonFighterY.getCurrentHitPoints() > 0) {
                battle.processTurn(pokemonFighterY, pokemonFighterX);
            }
        }

        battle.end();

        // Output Battle Event Log
        for (String event : battle.getBattleLog()) {
            System.out.println(event);
        }
    }
}
