'use client'
import { useState, useEffect } from 'react'
import { Text, Stack, Group, Button, Modal, Autocomplete, TextInput, MultiSelect, SimpleGrid, Notification, Alert, Select, NumberInput } from '@mantine/core';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon } from '../components/pokemon/pokemon';

// Define our own PokemonData interface for this component
interface PokemonData {
    id?: number;
    pokemon_name: string;
    pokemon_type: string;
    level: number;
    hit_points: number;
    max_hit_points: number;
    battles_won: number;
    battles_lost: number;
    image_url: string | null;
    skills: number[];
    instance_name: string | null;
    is_archived: boolean;
    createdAt: Date;
}

// Helper function to convert server Pokemon to PokemonData format
function convertToPokemonData(pokemon: any): PokemonData {
    return {
        id: pokemon.id,
        pokemon_name: pokemon.pokemon_name,
        pokemon_type: pokemon.pokemon_type,
        level: pokemon.level || 1,
        hit_points: pokemon.hit_points || 100,
        max_hit_points: pokemon.max_hit_points || 100,
        battles_won: pokemon.battles_won || 0,
        battles_lost: pokemon.battles_lost || 0,
        image_url: pokemon.image_url || null,
        skills: Array.isArray(pokemon.skills) ? pokemon.skills.map((s: string | number) => typeof s === 'string' ? parseInt(s) : s) : [],
        instance_name: pokemon.instance_name || null,
        is_archived: pokemon.is_archived || false,
        createdAt: new Date(pokemon.createdAt)
    };
}
function validateSkills(skillIds: number[]): boolean {
    // Basically go thru pokemon skill list and check by index +1 of the skill list, ensure that there is at least 1 attack and 1 defense.
    let foundAttack = false;
    let foundDefense = false;
    skillIds.map((skillId) => {
        POKEMON_SKILLS[skillId - 1].is_attack ? foundAttack = true : foundDefense = true;
    })
    return foundAttack && foundDefense;

}
export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [skillIds, setSkillIds] = useState<number[]>([]);
    const [pokemonList, setPokemonList] = useState<PokemonData[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [archiveLimit, setArchiveLimit] = useState<number | ''>(10);
    const [archiveStatus, setArchiveStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/pokemon');
            if (!response.ok) {
                throw new Error(`Failed to load Pokemon: ${response.status}`);
            }
            const data = await response.json();
            if (data && Array.isArray(data)) {
                setPokemonList(data.map(convertToPokemonData));
            } else {
                throw new Error('Invalid data format from API');
            }
        } catch (err) {
            setError('Failed to load Pokemon');
            console.error('Error loading Pokemon:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddPokemon = async () => {
        try {
            setError(null);
            const selectedPokemon = POKEMON_LIST.find(p => p.name === name);
            if (!selectedPokemon) {
                setError('Please select a valid Pokemon');
                return;
            }

            // Validate skill selection
            if (skillIds.length === 0) {
                setError('Please select at least one skill');
                return;
            }

            if (!validateSkills(skillIds)) {
                setError("Please select at least 1 attack and 1 defense.")
                return;
            }


            // Use the API endpoint instead of PokemonService to avoid client-side Prisma calls
            const response = await fetch('/api/pokemon', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    pokemon_name: selectedPokemon.name,
                    pokemon_type: selectedPokemon.type,
                    skills: skillIds.map(id => id.toString())
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `Failed to add Pokemon (status ${response.status})`);
            }

            const newPokemon = await response.json();

            // Update local state with the new Pokemon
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
            console.error('Something went wrong while archiving battles:', err);
        }
    };

    const getAvailableSkills = () => {
        if (!type) return [];
        // We need to capture the original indices of the skills and use a map to map it back to the value below
        const skillToNameIndex: Record<string, number> = {}
        POKEMON_SKILLS.forEach((skill, index) => {
            skillToNameIndex[skill.name] = index + 1
        })

        return POKEMON_SKILLS
            .filter((skill, index) => skill.type === type || skill.type === 'NORMAL')
            .map((skill, index) => ({
                value: skillToNameIndex[skill.name].toString(),
                label: `${skill.name} (${skill.is_attack ? 'Attack' : 'Defense'})`
            }));
    };

    return (
        <div>
            <Group justify="space-between" mb="md">
                <Text size="xl" fw={700}>Pokemon List</Text>
                <Group>
                    <Button color="red" onClick={() => window.location.reload()}>Clear Cache</Button>
                    <Button onClick={loadPokemon} disabled={loading}>Refresh List</Button>
                    <Button onClick={() => setModalOpen(true)}>Add Pokemon</Button>
                </Group>
            </Group>

            <Group mb="md">
                <NumberInput
                    label="Archive Battle Limit"
                    placeholder="Enter limit"
                    value={archiveLimit}
                    onChange={(val) => setArchiveLimit(val === '' ? '' : Number(val))}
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
                <Alert color="red" mb="md" title="Error" withCloseButton onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {loading && <Text>Loading Pokémon...</Text>}

            {!loading && (
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
                    {pokemonList.map((p, index) => (
                        <Pokemon
                            key={p.id || index}
                            name={p.pokemon_name}
                            number={(index + 1).toString().padStart(3, '0')}
                            type={p.pokemon_type}
                            level={p.level}
                            skillIds={p.skills}
                        />
                    ))}
                </SimpleGrid>
            )}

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