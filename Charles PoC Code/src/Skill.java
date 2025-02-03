public class Skill {
    protected String name;
    private final int damageLevel;

    public Skill(String name, int damageLevel) {
        this.name = name;
        this.damageLevel = damageLevel;
    }

    public String getName() {
        return name;
    }

    public int getDamageLevel() {
        return damageLevel;
    }
}
