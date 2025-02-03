import java.util.List;
import java.util.Random;

public class Pokemon {
    private final String name;
    private final int maxHitPoints;
    protected int currentHitPoints;
    protected List<Skill> attackSkills;
    protected List<Skill> defenseSkills;

    public Pokemon(String name, int maxHitPoints, List<Skill> attackSkills, List<Skill> defenseSkills) {
        this.name = name;
        this.maxHitPoints = maxHitPoints;
        this.currentHitPoints = maxHitPoints; // Start at full health
        this.attackSkills = attackSkills;
        this.defenseSkills = defenseSkills;
    }

    public void initialize() {
        this.currentHitPoints = maxHitPoints;
    }

    public Skill chooseAttack() {
        Random random = new Random();
        return attackSkills.get(random.nextInt(attackSkills.size()));
    }

    public Skill chooseDefense() {
        Random random = new Random();
        return defenseSkills.get(random.nextInt(defenseSkills.size()));
    }

    public void applyDamage(int damage) {
        this.currentHitPoints -= damage;
        if (this.currentHitPoints < 0) {
            this.currentHitPoints = 0;
        }
    }

    public String getName() {
        return name;
    }

    public int getCurrentHitPoints() {
        return currentHitPoints;
    }

    public int getMaxHitPoints() {
        return maxHitPoints;
    }
}
