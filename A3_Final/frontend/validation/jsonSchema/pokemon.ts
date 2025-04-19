import { z } from 'zod';

export const PokemonSkillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  type: z.string().min(1, "Skill type is required"),
  power: z.number().min(0, "Power must be non-negative"),
});

export const PokemonSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  level: z.number().min(1, "Level must be at least 1"),
  maxHitPoints: z.number().min(1, "Max HP must be at least 1"),
  currentHitPoints: z.number().min(0, "Current HP cannot be negative"),
  battlesWon: z.number().min(0, "Battles won must be non-negative").default(0),
  battlesLost: z.number().min(0, "Battles lost must be non-negative").default(0),
  image: z.string().optional(),
  skills: z.array(PokemonSkillSchema).min(1, "At least one skill is required"),
});

export type PokemonSkill = z.infer<typeof PokemonSkillSchema>;
export type PokemonType = z.infer<typeof PokemonSchema>; 