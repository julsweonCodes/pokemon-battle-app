'use client';
import { Card, Image, Stack, Tooltip } from '@mantine/core';
import { useRouter } from 'next/navigation';
import { FullPokemon } from '@/app/battle/page';

export default function Pokemon({
  name,
  number,
}: {
  name: string;
  number: string;
}) {
  const router = useRouter();
  const pokemonImageURL = getImageLink(number);
  return (
    <Tooltip
      label={`Inspect ${name}`}
      onClick={() => router.push(`/pokemon/${number}`)}
    >
      <Card withBorder p="lg">
        <Stack align="center">
          <Card.Section>
            <Image src={pokemonImageURL} w="100px" h="auto" alt={`Image of ${name}`} />
          </Card.Section>
          <Card.Section>{name}</Card.Section>
        </Stack>
      </Card>
    </Tooltip>
  );
}

function getImageLink(pokemonNumber: string) {
  const url = `https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/${pokemonNumber}.png`;
  return url;
}

// This is just an example, we will replace this with prisma / jsonschema and our UML fields
export type PokemonType = {
  name: string;
  number: string;
  imageLink: string;
};

export function pokemonFactory({
  name,
  number,
}: {
  name: string;
  number: string;
}) {
  const imageLink = getImageLink(number);
  const constructedPokemon: FullPokemon = {
    name: name,
    imageLink: imageLink,
    hp: 100, // Default HP value
    attackSkills: [{ name: 'Tackle', damage: 10 }], // Default attack skills with damage
    defenseSkills: [{ name: 'Shield', damage: 5 }], // Default defense skills with damage
  };
  return constructedPokemon;
}
