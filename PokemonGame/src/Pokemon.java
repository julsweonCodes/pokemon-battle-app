import java.util.*;

public class Pokemon {
    public String name;
    public int maxHP;
    public int currentHP;
    public Integer seed;
    public boolean isAlive;
    public Random random;
    public Stack<Skill> moves;
    public List<Skill> attackSkills;
    public List<Skill> defenseSkills;
    public Pokemon(String name, Map<String, Integer> attackSkills, Map<String, Integer> defenseSkills, Integer seed) {
        this.name = name;
        this.maxHP = 25;
        this.currentHP = this.maxHP;
        this.moves = new Stack<>();
        this.attackSkills = new ArrayList<>();
        this.defenseSkills = new ArrayList<>();
        this.seed = seed;
        this.random = new Random(seed);
        SkillManager skillManager = new SkillManager(this, attackSkills, defenseSkills);
        skillManager.manageSkills();
    }

    public void makeMove(Pokemon opponent) {
        double ratio = (double) currentHP / maxHP;
        int randomValue;

        if (this.isAlive()) {
            if (ratio >= 0.7) {
                // 80% of attack
                randomValue = random.nextInt(10);
                if (randomValue >= 2) {
                    int dmg = attack(opponent);
                    calculateDamage(opponent, dmg);
                } else {
                    defend(opponent);
                }
            } else if (ratio >= 0.3 && ratio < 0.7) {
                // 50% of attack
                randomValue = random.nextInt(10);
                if (randomValue >= 5) {
                    int dmg = attack(opponent);
                    calculateDamage(opponent, dmg);
                } else {
                    defend(opponent);
                }
            } else if (ratio < 0.3) {
                // 30% likelihood of attack
                randomValue = random.nextInt(10);
                if (randomValue >= 7) {
                    int dmg = attack(opponent);
                    calculateDamage(opponent, dmg);
                } else {
                    defend(opponent);
                }
            }
        }
    }

    private int attack(Pokemon opponent) {
        int randomValue = random.nextInt(attackSkills.size());
        Skill attack = attackSkills.get(randomValue);
        String name = attack.name;
        int damage = attack.damage;
        this.moves.add(attack);
        System.out.println(this.name + " is attacking " + " with " + name + " for " + damage + " damage to " + opponent.name);
        return damage;
    }

    private void defend(Pokemon opponent) {
        int randomValue = random.nextInt(defenseSkills.size());
        Skill defense = defenseSkills.get(randomValue);
        String name = defense.name;
        int damage = defense.damage;
        this.moves.add(defense);
        System.out.println(this.name + " is attempting to defend " + " with " + name);
    }

    private void calculateDamage(Pokemon opponent, int dmg) {
        //case when opponent last move is empty, then reduce their currnet health by damage.
        if (opponent.moves.isEmpty()) {
            opponent.currentHP -= dmg;
            System.out.println(opponent.name + " has receivedd " + dmg + " damage, remaining hp is " + opponent.currentHP);
        } else if (opponent.moves.peek().skillType == SkillType.DEFENSE) {
            String oppLastMove = opponent.moves.peek().name;
            int oppLastDamage = opponent.moves.peek().damage;
            int diff = Math.max(dmg - oppLastDamage, 0);
            System.out.println(opponent.name + " successfully reduced " + this.name + "'s damage by " + oppLastDamage + " with " + oppLastMove);
            opponent.currentHP -= diff;
            System.out.println(opponent.name + " has received " + diff + " dmg, remaining hp is " + opponent.currentHP);
        } else {
            opponent.currentHP -= dmg;
            System.out.println(opponent.name + " has receivedd " + dmg + " damage, remaining hp is " + opponent.currentHP);
        }
    }

    public boolean isAlive() {
        return currentHP > 0;
    }

    public void setSeed(int value) {
        this.seed = value;
    }

    public void removeSeed(int value) {
        this.seed = null;
    }

    public Integer getSeed() {
        return this.seed;
    }


}