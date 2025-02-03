import java.util.ArrayList;
import java.util.List;

public class Battle {
    private final Pokemon pokemonOpponentOne;
    private final Pokemon pokemonOpponentTwo;
    private final List<String> battleLog;

    public Battle(Pokemon pokemonOpponentOne, Pokemon pokemonOpponentTwo) {
        this.pokemonOpponentOne = pokemonOpponentOne;
        this.pokemonOpponentTwo = pokemonOpponentTwo;
        this.battleLog = new ArrayList<>();
    }

    public void start() {
        pokemonOpponentOne.initialize();
        pokemonOpponentTwo.initialize();
        logEvent("Battle started between " + pokemonOpponentOne.getName() + " and " + pokemonOpponentTwo.getName());
    }

    public void processTurn(Pokemon attacker, Pokemon defender) {
        Skill attack = attacker.chooseAttack();
        Skill defense = defender.chooseDefense();

        int netDamage = Math.max(attack.getDamageLevel() - defense.getDamageLevel(), 0);
        defender.applyDamage(netDamage);

        logEvent(attacker.getName() + " used " + attack.getName() + " for " + netDamage + " damage.");
        logEvent(defender.getName() + " has " + defender.getCurrentHitPoints() + " HP remaining.");

        if (defender.getCurrentHitPoints() <= 0) {
            logEvent(defender.getName() + " has fainted! " + attacker.getName() + " wins the battle!");
        }
    }

    public void end() {
        logEvent("Battle ended.");
    }

    public List<String> getBattleLog() {
        return new ArrayList<>(battleLog);
    }

    private void logEvent(String event) {
        battleLog.add(event);
    }
}
