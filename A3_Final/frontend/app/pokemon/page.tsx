'use client'
import { useEffect, useState } from 'react'

import {
    Text,
    Stack,
    Group,
    Button,
    TextInput,
    Modal,
    Select} from '@mantine/core';
import Pokemon from '@/app/components/pokemon/pokemon';
/*
function getImageLink(pokemonID: number) {
    const pokemonNumber = (pokemonID).toString().padStart(3, '0');
    const url = `https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/${pokemonNumber}.png`;
    return url;
}*/

export default function Page() {
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [level, setLevel] = useState('');
    const [pokemonDict, setPokemonDict] = useState('');
    //const [imgUrl, setImgUrl] = useState('');
    // const [skillInput, setSkillInput] = useState('');
    // const [skills, setSkills] = useState<string[]>([]);
    const [pokemonList, setPokemonList] = useState<
        { pokemon_id: number; pokemon_name: string; number: string; type?: string }[]>([]);
    const [dictList, setDictList] = useState<
        {
            id: number;
            pokemon_name: string,
            pokemon_type1?: string,
            pokemon_type2?: string
        }[]>([]);
    const typeOptions = ["NORMAL", "FIRE", "WATER", "GRASS", "ROCK", "FIGHTING", "PSYCHIC", "GHOST", "BUG", "POISON", "FLYING", "ELECTRIC", "GROUND", "ICE", "DRAGON", "DARK", "STEEL", "FAIRY", "STELLAR",];
    useEffect(() => {
        fetch('/api/pokemon')
            .then((res) => res.json())
            .then((data) => setPokemonList(data.pokemons));
    }, []);

    useEffect(() => {
        fetch('/api/pokemon/dict')
            .then((res)=>res.json())
            .then((data)=> setDictList(data.dictionary))
    }, []);
    // const addSkill = () => {
    //   if (skillInput.trim()) {
    //     setSkills([...skills, skillInput.trim()]);
    //     setSkillInput('');
    //   }
    // };
    const selectDict = dictList.map((dict) => ({
        value: dict.id.toString(),  // Must be a string
        label: dict.pokemon_name,
    }));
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
            <Text size="lg" fw={500}>Pokémon List</Text>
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
                        label="Name your Pokemon"
                        value={name}
                        onChange={(e) => setName(e.currentTarget.value)}
                    />
                    <Select
                        label="Select Pokémon"
                        placeholder="Pick one"
                        data={selectDict}
                        value={pokemonDict}
                        onChange={(pokemonDict)=> {
                            setPokemonDict(pokemonDict || '');
                            console.log(pokemonDict);
                            }
                        }
                        searchable
                        clearable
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