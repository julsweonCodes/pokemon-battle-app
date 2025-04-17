'use client'
import { useEffect, useState } from 'react'

import {
    Text,
    Stack,
    Group,
    Button,
    TextInput,
    Modal,
    Select,
} from '@mantine/core';
import Pokemon from '@/app/components/pokemon/pokemon';
export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [level, setLevel] = useState('');
    // const [skillInput, setSkillInput] = useState('');
    // const [skills, setSkills] = useState<string[]>([]);
    const [pokemonList, setPokemonList] = useState<
        { pokemon_id: number; pokemon_name: string; number: string; type?: string }[]>([]);

    const typeOptions = [
        "BUG", "DRAGON", "FAIRY", "FIRE", "GHOST", "GROUND",
        "NORMAL", "PSYCHIC", "STEEL", "DARK", "ELECTRIC",
        "FIGHTING", "FLYING", "GRASS", "ICE", "POISON",
        "ROCK", "WATER",
    ];
    useEffect(() => {
        fetch('/api/pokemon')
            .then((res) => res.json())
            .then((data) => setPokemonList(data.pokemons));
    }, []);

    // const addSkill = () => {
    //   if (skillInput.trim()) {
    //     setSkills([...skills, skillInput.trim()]);
    //     setSkillInput('');
    //   }
    // };

    const handleAddPokemon = async () => {
        const newPokemon = {
            name,
            type,
            level,
        };

        console.log(newPokemon);

        const response = await fetch('/api/pokemon', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPokemon),
        });

        const saved = await response.json();
        console.log('Current pokemonList:', pokemonList);
        setPokemonList([...pokemonList, saved]);

        // Reset form
        setName('');
        setType('');
        setLevel('');
        // setSkills([]);
        setModalOpen(false);
    };
    return (
        <Stack>
            <Text>This is the page where we can select all the Pokémon 1222</Text>

            <Button onClick={() => setModalOpen(true)}>Add Pokémon</Button>

            <Group>
                {pokemonList && pokemonList.length > 0 ? (
                    pokemonList.map((p) => {
                        //console.log(p);
                        return <Pokemon key={p.pokemon_id} name={p.pokemon_name} number={(p.pokemon_id).toString().padStart(3, '0')} />;
                    })
                ) : (
                    <Text>No Pokémon yet...</Text>
                )}
            </Group>

            <Modal
                opened={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Add a New Pokémon"
            >
                <Stack>
                    <TextInput
                        label="Name"
                        value={name}
                        onChange={(e) => setName(e.currentTarget.value)}
                    />
                    <Select
                        label="Select Pokémon Type"
                        placeholder="Pick one"
                        data={typeOptions}
                        value={type}
                        onChange={(value)=> setType(value||'')}
                        searchable
                        clearable
                    />
                    <TextInput
                        type="number"
                        label="Level"
                        value={level}
                        onChange={(e) => setLevel(e.currentTarget.value)}
                    />
                    <Button onClick={handleAddPokemon}>Submit Pokémon</Button>
                </Stack>
            </Modal>
        </Stack>
    );
}