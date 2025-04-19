'use client';

import { useState, useEffect } from 'react';
import PokemonForm from '../../components/pokemon/pokemonForm';
import { PokemonService } from '@/services/pokemonService';
import { PokemonSchema, type PokemonType } from '@/validation/jsonSchema/pokemon';
import { initDB } from '@/cache/db';

export default function CreatePokemon() {
  const [message, setMessage] = useState('');
  const [isDBReady, setIsDBReady] = useState(false);

  useEffect(() => {
    const initializeDB = async () => {
      await initDB();
      setIsDBReady(true);
    };
    initializeDB();
  }, []);

  const handleSubmit = async (data: PokemonType) => {
    try {
      if (isDBReady) {
        await PokemonService.createPokemon({
          name: data.name,
          type: data.type,
          level: data.level,
          maxHitPoints: data.maxHitPoints,
          currentHitPoints: data.currentHitPoints,
          battlesWon: data.battlesWon,
          battlesLost: data.battlesLost,
          image: data.image,
          skills: data.skills,
        });
      }

      const response = await fetch('/api/pokemon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create Pokemon');
      }

      setMessage('Pokemon created successfully!');
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(`Error: ${error.message}`);
      } else {
        setMessage('An unknown error occurred');
      }
    }
  };

  if (!isDBReady) {
    return <div>Initializing database...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-4 text-2xl font-bold">Create New Pokemon</h1>
      {message && (
        <div
          className={`mb-4 rounded-md p-4 ${
            message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
          }`}
        >
          {message}
        </div>
      )}
      <PokemonForm onSubmit={handleSubmit} />
    </div>
  );
} 