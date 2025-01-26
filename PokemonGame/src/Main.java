import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello world!");

        Map<String, Integer> attacks = new HashMap<>();
        Map<String, Integer> defenses = new HashMap<>();

        attacks.put("Punch", 1);
        attacks.put("Kick", 2);
        attacks.put("thunderbolt", 3);

        defenses.put("hide", 1);
        defenses.put("endure", 2);
        defenses.put("aaaa", 3);

        Pokemon p1 = new Pokemon("Pikachu", attacks, defenses, 10);
        Pokemon p2 = new Pokemon("Raichu", attacks, defenses, 11);

        Battle battle = new Battle(p1, p2);


    }
}