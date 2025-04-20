'use client'
import { useState, useEffect } from 'react'
import { Text, Stack, Group, Button, Modal, Autocomplete, TextInput, MultiSelect, SimpleGrid, Notification } from '@mantine/core';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import Pokemon from '@/app/components/pokemon/pokemon';
import { PokemonService } from '../../services/pokemon-service';
import { Pokemon as ServicePokemon } from '../../services/cache';

interface PokemonData {
    id?: number;
    name: string;
    type: string;
    level: number;
    image_url: string;
    skillIds: number[];
}

function convertToPokemonData(pokemon: ServicePokemon): PokemonData {
    return {
        id: pokemon.id,
        name: pokemon.pokemon_name,
        type: pokemon.pokemon_type,
        level: pokemon.level,
        image_url: pokemon.image_url || '',
        skillIds: pokemon.skills.map(s => parseInt(s))
    };
}

export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [skillIds, setSkillIds] = useState<number[]>([]);
    const [pokemonList, setPokemonList] = useState<PokemonData[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Load Pokemon on mount
    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        try {
            const pokemons = await PokemonService.getAllPokemons();
            const convertedPokemon = pokemons.map(convertToPokemonData);
            setPokemonList(convertedPokemon);
        } catch (err) {
            setError('Failed to load Pokemon');
            console.error('Error loading Pokemon:', err);
        }
    };

    const handleAddPokemon = async () => {
        try {
            const selectedPokemon = POKEMON_LIST.find(p => p.name === name);
            if (!selectedPokemon) return;

            const newPokemon = await PokemonService.createPokemon({
                pokemon_name: selectedPokemon.name,
                pokemon_type: selectedPokemon.type,
                level: 1,
                hit_points: 100,
                max_hit_points: 100,
                battles_won: 0,
                battles_lost: 0,
                image_url: selectedPokemon.image_url,
                skills: skillIds.map(id => id.toString()),
                createdAt: new Date()
            });
            
            // Update local state
            setPokemonList([...pokemonList, convertToPokemonData(newPokemon)]);
            
            // Reset form
            setName('');
            setType('');
            setSkillIds([]);
            setModalOpen(false);
            setError(null);
        } catch (err) {
            setError('Failed to add Pokemon');
            console.error('Error adding Pokemon:', err);
        }
    };

    // Get available skills for the selected Pokemon type
    const getAvailableSkills = () => {
        if (!type) return [];
        return POKEMON_SKILLS
            .filter((skill, index) => skill.type === type || skill.type === 'NORMAL')
            .map((skill, index) => ({
                value: (index + 1).toString(),
                label: `${skill.name} (${skill.is_attack ? 'Attack' : 'Defense'})`
            }));
    };

    return (
        <Stack p="md">
            {error && (
                <Notification 
                    color="red" 
                    title="Error" 
                    onClose={() => setError(null)}
                >
                    {error}
                </Notification>
            )}

            <Group justify="space-between">
                <Text size="xl" fw={700}>Pokémon List</Text>
                <Button onClick={() => setModalOpen(true)}>Add Pokémon</Button>
            </Group>

            {pokemonList.length > 0 ? (
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
                    {pokemonList.map((p, index) => (
                        <Pokemon 
                            key={p.id || index} 
                            name={p.name} 
                            number={(index + 1).toString().padStart(3, '0')}
                            type={p.type}
                            level={p.level}
                            skillIds={p.skillIds}
                            image_url={p.image_url}
                        />
                    ))}
                </SimpleGrid>
            ) : (
                <Text ta="center" c="dimmed" mt="xl">No Pokémon yet. Click "Add Pokémon" to get started!</Text>
            )}

            <Modal
                opened={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Add a New Pokémon"
                size="md"
            >
                <Stack>
                    <Autocomplete
                        label="Search Pokémon"
                        placeholder="Type to search..."
                        data={POKEMON_LIST.map(p => p.name)}
                        value={name}
                        onChange={(value) => {
                            setName(value);
                            const selectedPokemon = POKEMON_LIST.find(p => p.name === value);
                            if (selectedPokemon) {
                                setType(selectedPokemon.type);
                                setSkillIds([]);
                            }
                        }}
                        limit={20}
                        comboboxProps={{ withinPortal: true }}
                    />

                    <TextInput
                        label="Level"
                        value="1"
                        readOnly
                    />

                    {type && (
                        <MultiSelect
                            label="Select Skills (max 3)"
                            placeholder="Pick skills"
                            data={getAvailableSkills()}
                            value={skillIds.map(id => id.toString())}
                            onChange={(values) => {
                                if (values.length <= 3) {
                                    setSkillIds(values.map(v => parseInt(v)));
                                }
                            }}
                            maxValues={3}
                            searchable
                            clearable
                        />
                    )}

                    <Group justify="flex-end" mt="md">
                        <Button variant="light" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddPokemon} disabled={!name || skillIds.length === 0}>
                            Add Pokémon
                        </Button>
                    </Group>
                </Stack>
            </Modal>
        </Stack>
    );
}