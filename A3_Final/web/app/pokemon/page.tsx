'use client'
import { useState, useEffect } from 'react'
import { Text, Stack, Group, Button, Modal, Autocomplete, TextInput, MultiSelect, SimpleGrid, Notification, Alert, Select, NumberInput } from '@mantine/core';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon } from '@/app/components/pokemon/pokemon';
import { PokemonService } from '../../services/pokemon-service';
import { Pokemon as ServicePokemon } from '../../services/cache';

interface PokemonData {
    id?: number;
    name: string;
    type: string;
    level: number;
    image_url: string;
    skillIds: number[];
    dbId: number;
}

function convertToPokemonData(pokemon: ServicePokemon): PokemonData {
    return {
        id: pokemon.id,
        name: pokemon.pokemon_name,
        type: pokemon.pokemon_type,
        level: pokemon.level,
        image_url: pokemon.image_url || '',
        skillIds: pokemon.skills.map(s => parseInt(s)),
        dbId: pokemon.id || 0
    };
}

export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [skillIds, setSkillIds] = useState<number[]>([]);
    const [pokemonList, setPokemonList] = useState<PokemonData[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [archiveLimit, setArchiveLimit] = useState<number | string>(10); // Default limit, adjust as needed
    const [archiveStatus, setArchiveStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        try {
            const pokemons = await PokemonService.getAllPokemons(true);
            const convertedPokemon: PokemonData[] = pokemons.map((p: any) => ({
                id: p.id || 0,
                name: p.pokemon_name,
                type: p.pokemon_type,
                level: p.level,
                image_url: p.image_url || '',
                skillIds: Array.isArray(p.skills) ? p.skills.map((s: string) => parseInt(s)) : [],
                dbId: p.id
            }));
            setPokemonList(convertedPokemon);
        } catch (error) {
            console.error('Error loading Pokemon:', error);
            setPokemonList([]);
        }
    };

    const handleAddPokemon = async () => {
        try {
            const selectedPokemon = POKEMON_LIST.find(p => p.name === name);
            if (!selectedPokemon) {
                setError('Invalid Pokemon selected');
                return;
            }

            const newPokemon = await PokemonService.createPokemon({
                pokemon_name: selectedPokemon.name,
                pokemon_type: selectedPokemon.type,
                level: 1,
                hit_points: 100,
                max_hit_points: 100,
                battles_won: 0,
                battles_lost: 0,
                image_url: selectedPokemon.image_url,
                skills: skillIds.map(id => id.toString())
            });
            
            if (newPokemon) {
                // Force refresh Pokemon list from server
                await loadPokemon();
                
                setName('');
                setType('');
                setSkillIds([]);
                setModalOpen(false);
                setError(null);
            } else {
                throw new Error('Failed to create Pokemon');
            }
        } catch (err) {
            setError('Failed to add Pokemon');
            console.error('Error adding Pokemon:', err);
        }
    };

    const handleArchive = async () => {
        setArchiveStatus(null);
        if (typeof archiveLimit !== 'number' || archiveLimit <= 0) {
            setArchiveStatus({ type: 'error', message: 'Please enter a valid positive number for the limit.' });
            return;
        }

        try {
            const response = await fetch('/api/pokemon/archive', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ limit: archiveLimit }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to archive battles');
            }

            setArchiveStatus({ type: 'success', message: data.message || 'Battles archived successfully!' });

        } catch (err: any) {
            setArchiveStatus({ type: 'error', message: err.message || 'An error occurred during archiving.' });
            console.error('Error archiving battles:', err);
        }
    };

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
        <div>
            <Group justify="space-between" mb="md">
                <Text size="xl" fw={700}>Pokemon List</Text>
                <Group>
                    <Button color="red" onClick={() => {
                        window.location.reload();
                        fetch('/api/pokemon', {cache: 'reload'});
                    }}>Clear Cache</Button>
                    <Button onClick={() => setModalOpen(true)}>Add Pokemon</Button>
                </Group>
            </Group>

            {/* Archive Section */}
            <Group mb="md">
                <NumberInput
                    label="Archive Battle Limit"
                    placeholder="Enter limit"
                    value={archiveLimit}
                    onChange={setArchiveLimit}
                    min={1}
                    step={1}
                />
                <Button onClick={handleArchive} mt="xl">Archive Battles</Button>
            </Group>

            {archiveStatus && (
                <Notification
                    color={archiveStatus.type === 'success' ? 'teal' : 'red'}
                    title={archiveStatus.type === 'success' ? 'Success' : 'Error'}
                    onClose={() => setArchiveStatus(null)}
                    mb="md"
                >
                    {archiveStatus.message}
                </Notification>
            )}

            {error && (
                <Alert color="red" mb="md">
                    {error}
                </Alert>
            )}

            <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
                {pokemonList.map((pokemon) => (
                    <Pokemon
                        key={pokemon.id || 0}
                        name={pokemon.name}
                        number={(pokemon.id || 0).toString().padStart(3, '0')}
                        type={pokemon.type}
                        level={pokemon.level}
                        skillIds={pokemon.skillIds}
                        image_url={pokemon.image_url}
                    />
                ))}
            </SimpleGrid>

            <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title="Add Pokemon">
                <Stack>
                    <Select
                        label="Pokemon"
                        placeholder="Select a Pokemon"
                        data={POKEMON_LIST.map(p => ({ value: p.name, label: p.name }))}
                        value={name}
                        onChange={(value) => {
                            setName(value || '');
                            const selected = POKEMON_LIST.find(p => p.name === value);
                            setType(selected?.type || '');
                        }}
                    />
                    
                    <MultiSelect
                        label="Skills"
                        placeholder="Select skills"
                        data={getAvailableSkills()}
                        value={skillIds.map(id => id.toString())}
                        onChange={(value) => setSkillIds(value.map(v => parseInt(v)))}
                    />

                    <Group justify="flex-end">
                        <Button variant="default" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddPokemon}>Add</Button>
                    </Group>
                </Stack>
            </Modal>
        </div>
    );
}