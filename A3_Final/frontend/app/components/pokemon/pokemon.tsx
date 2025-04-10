'use client';
import { Card, Image, Stack, Tooltip } from '@mantine/core';
import { useRouter } from 'next/navigation';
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
            <Image src={pokemonImageURL} w="100px" h="auto" />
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
  const constructedPokemon: PokemonType = {
    name: name,
    number: number,
    imageLink: imageLink,
  };
  return constructedPokemon;
}
