'use client'
import { useState, useEffect } from 'react'
import { Text, Stack, Group, Button, Modal, Autocomplete, TextInput, MultiSelect, SimpleGrid, Notification, Alert, Select, NumberInput } from '@mantine/core';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon as PokemonDisplayComponent } from '@/app/components/pokemon/pokemon';
import { PokemonService } from '../../services/pokemon-service';
import { PokemonData } from '../../services/persistence-service';

export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [skillIds, setSkillIds] = useState<number[]>([]);
    const [pokemonList, setPokemonList] = useState<PokemonData[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [archiveLimit, setArchiveLimit] = useState<number | string>(10);
    const [archiveStatus, setArchiveStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        setLoading(true);
        setError(null);
        try {
            const pokemons = await PokemonService.getAllPokemons(true);
            setPokemonList(pokemons);
        } catch (error: any) {
            console.error('Oops! Could not load the Pokemon list:', error);
            setError(error.message || 'Failed to load Pokemon.');
            setPokemonList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleAddPokemon = async () => {
        setError(null);
        try {
            const selectedPokemon = POKEMON_LIST.find(p => p.name === name);
            if (!selectedPokemon) {
                setError('Invalid Pokemon selected');
                return;
            }

            if (skillIds.length < 2) {
                setError('Please select at least one attack and one defense skill.');
                return;
            }
            
            const selectedSkillsDetails = skillIds.map(id => POKEMON_SKILLS[id - 1]).filter(Boolean); 
            const hasAttackSkill = selectedSkillsDetails.some(skill => skill.is_attack);
            const hasDefenseSkill = selectedSkillsDetails.some(skill => !skill.is_attack);

            if (!hasAttackSkill || !hasDefenseSkill) {
                setError('You must select at least one attack skill AND one defense skill.');
                return;
            }

            const pokemonToAdd = {
                pokemon_name: selectedPokemon.name,
                pokemon_type: selectedPokemon.type,
                level: 1,
                hit_points: 100,
                max_hit_points: 100,
                battles_won: 0,
                battles_lost: 0,
                image_url: selectedPokemon.image_url,
                skills: skillIds,
                seed: Math.floor(Math.random() * 10000) 
            };
            
            const newPokemon = await PokemonService.createPokemon(pokemonToAdd as unknown as PokemonData);

            if (newPokemon) {
                await loadPokemon(); 
                setName('');
                setType('');
                setSkillIds([]);
                setModalOpen(false);
                setError(null);
            } else {
                throw new Error('Service did not return the new Pokemon');
            }
        } catch (err: any) {
            if (err?.message?.includes('already exists')) {
                 setError(err.message);
            } else {
                 setError('Failed to add Pokemon');
            }
            console.error('Uh oh, adding the Pokemon failed:', err);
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
                <Alert color="red" mb="md" title="Error" withCloseButton onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {loading && <Text>Loading Pokémon...</Text>}
            
            {!loading && (
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
                    {pokemonList.map((pokemon) => (
                        <PokemonDisplayComponent
                            key={pokemon.id || 0}
                            name={pokemon.pokemon_name}
                            number={(pokemon.id || 0).toString().padStart(3, '0')}
                            type={pokemon.pokemon_type}
                            level={pokemon.level}
                            skillIds={pokemon.skills || []}
                            image_url={pokemon.image_url || ''}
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