'use client';

import { useForm, useFieldArray, type UseFormProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PokemonSchema } from '../../../validation/jsonSchema/pokemon';
import type { PokemonType } from '../../../validation/jsonSchema/pokemon';
import type { SubmitHandler } from 'react-hook-form';

interface PokemonFormProps {
  onSubmit: (data: PokemonType) => void | Promise<void>;
  initialData?: Partial<PokemonType>;
}

// <Summary>
// Use-Case: Pokemon Upload Reactive Form
// Functional Requirement: Dynamic Rendering
// Mechanism: React Hook Form with ZOD, JSON Schema for validation
// </Summary>

export default function PokemonForm({ onSubmit, initialData }: PokemonFormProps) {
  const formConfig: UseFormProps<PokemonType> = {
    resolver: zodResolver(PokemonSchema),
    defaultValues: {
      name: initialData?.name ?? '',
      type: initialData?.type ?? '',
      level: initialData?.level ?? 1,
      maxHitPoints: initialData?.maxHitPoints ?? 1,
      currentHitPoints: initialData?.currentHitPoints ?? 0,
      battlesWon: initialData?.battlesWon ?? 0,
      battlesLost: initialData?.battlesLost ?? 0,
      skills: initialData?.skills ?? [{ name: 'Attack', type: 'ATTACK', power: 1 }]
    }
  };

  const { register, handleSubmit, formState: { errors }, control, watch } = useForm<PokemonType>(formConfig);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills'
  });

  const name = watch('name');
  const pokemonImage = name ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${name.toLowerCase()}.png` : '';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          {...register('name')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      {pokemonImage && (
        <div className="flex justify-center">
          <img
            src={pokemonImage}
            alt={name}
            className="h-32 w-32 object-contain"
            onError={(e) => {
              e.currentTarget.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
            }}
          />
        </div>
      )}

      <div>
        <label htmlFor="type" className="block text-sm font-medium text-gray-700">
          Type
        </label>
        <select
          id="type"
          {...register('type')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="">Select a type</option>
          <option value="normal">Normal</option>
          <option value="fire">Fire</option>
          <option value="water">Water</option>
          <option value="electric">Electric</option>
          <option value="grass">Grass</option>
          <option value="ice">Ice</option>
          <option value="fighting">Fighting</option>
          <option value="poison">Poison</option>
          <option value="ground">Ground</option>
          <option value="flying">Flying</option>
          <option value="psychic">Psychic</option>
          <option value="bug">Bug</option>
          <option value="rock">Rock</option>
          <option value="ghost">Ghost</option>
          <option value="dragon">Dragon</option>
          <option value="dark">Dark</option>
          <option value="steel">Steel</option>
          <option value="fairy">Fairy</option>
        </select>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="level" className="block text-sm font-medium text-gray-700">
          Level
        </label>
        <input
          type="number"
          id="level"
          {...register('level', { valueAsNumber: true })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.level && (
          <p className="mt-1 text-sm text-red-600">{errors.level.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="maxHitPoints" className="block text-sm font-medium text-gray-700">
            Max Hit Points
          </label>
          <input
            type="number"
            id="maxHitPoints"
            {...register('maxHitPoints', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.maxHitPoints && (
            <p className="mt-1 text-sm text-red-600">{errors.maxHitPoints.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="currentHitPoints" className="block text-sm font-medium text-gray-700">
            Current Hit Points
          </label>
          <input
            type="number"
            id="currentHitPoints"
            {...register('currentHitPoints', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.currentHitPoints && (
            <p className="mt-1 text-sm text-red-600">{errors.currentHitPoints.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="battlesWon" className="block text-sm font-medium text-gray-700">
            Battles Won
          </label>
          <input
            type="number"
            id="battlesWon"
            {...register('battlesWon', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.battlesWon && (
            <p className="mt-1 text-sm text-red-600">{errors.battlesWon.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="battlesLost" className="block text-sm font-medium text-gray-700">
            Battles Lost
          </label>
          <input
            type="number"
            id="battlesLost"
            {...register('battlesLost', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.battlesLost && (
            <p className="mt-1 text-sm text-red-600">{errors.battlesLost.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Skills
        </label>
        {fields.map((field, index) => (
          <div key={field.id} className="mt-2 space-y-2">
            <div className="flex space-x-2">
              <select
                {...register(`skills.${index}.name`)}
                className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="Sturdy">Sturdy</option>
                <option value="Regenerator">Regenerator</option>
                <option value="Overgrow">Overgrow</option>
                <option value="Blaze">Blaze</option>
                <option value="Torrent">Torrent</option>
                <option value="Solar Power">Solar Power</option>
                <option value="Speed Boost">Speed Boost</option>
                <option value="Wonder Guard">Wonder Guard</option>
                <option value="Attack">Attack</option>
                <option value="Scratch">Scratch</option>
                <option value="Ember">Ember</option>
                <option value="Flamethrower">Flamethrower</option>
                <option value="Endure">Endure</option>
                <option value="Block">Block</option>
                <option value="Protect">Protect</option>
              </select>
              <select
                {...register(`skills.${index}.type`)}
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="ATTACK">Attack</option>
                <option value="DEFENSE">Defense</option>
              </select>
              <input
                type="number"
                placeholder="Power"
                {...register(`skills.${index}.power`, { valueAsNumber: true })}
                className="w-24 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => remove(index)}
                className="rounded-md bg-red-600 px-2 py-1 text-white hover:bg-red-700"
              >
                Remove
              </button>
            </div>
            {errors.skills?.[index] && (
              <p className="text-sm text-red-600">
                {errors.skills[index]?.message}
              </p>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ name: 'Attack', type: 'ATTACK', power: 0 })}
          className="mt-2 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        >
          Add Skill
        </button>
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        {initialData ? 'Update Pokemon' : 'Create Pokemon'}
      </button>
    </form>
  );
} 