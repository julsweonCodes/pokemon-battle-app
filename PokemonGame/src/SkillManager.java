import java.util.*;
public class SkillManager {
    Pokemon pokemon;
    List<Skill> attackSkills;
    List<Skill> defenseSkills;
    public SkillManager(Pokemon pokemon, Map<String, Integer> attacks, Map<String, Integer> defenses) {
        this.pokemon = pokemon;
        this.attackSkills = new ArrayList<>();
        this.defenseSkills = new ArrayList<>();
        for (Map.Entry<String, Integer>  entry : attacks.entrySet()) {
            Skill attackSkill = new Skill(SkillType.ATTACK, entry.getKey(), entry.getValue());
            this.attackSkills.add(attackSkill);
        }

        for (Map.Entry<String, Integer>  entry : defenses.entrySet()) {
            Skill defenseSkill = new Skill(SkillType.DEFENSE, entry.getKey(), entry.getValue());
            this.defenseSkills.add(defenseSkill);
        }

    }

    public void manageSkills() {
        this.pokemon.attackSkills = this.attackSkills;
        this.pokemon.defenseSkills = this.defenseSkills;
    }
}