import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        Skill thunderShock = new Skill("Thunder Shock", 15);
        Skill quickAttack = new Skill("Quick Attack", 10);
        Skill ironTail = new Skill("Iron Tail", 12);

        Skill protect = new Skill("Protect", 5);
        Skill dodge = new Skill("Dodge", 8);

        Pokemon pikachu = new Pokemon(
                "Pikachu",
                100,
                Arrays.asList(thunderShock, quickAttack, ironTail),
                Arrays.asList(protect, dodge)
        );

        Skill ember = new Skill("Ember", 14);
        Skill scratch = new Skill("Scratch", 9);
        Skill flamethrower = new Skill("Flamethrower", 18);

        Skill block = new Skill("Block", 6);
        Skill parry = new Skill("Parry", 7);

        Pokemon charmander = new Pokemon(
                "Charmander",
                100,
                Arrays.asList(ember, scratch, flamethrower),
                Arrays.asList(block, parry)
        );

        BattleManager battleManager = new BattleManager();
        battleManager.manageBattle(pikachu, charmander);
    }
}
