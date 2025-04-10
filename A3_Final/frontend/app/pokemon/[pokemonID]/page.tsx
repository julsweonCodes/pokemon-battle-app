import { Text } from '@mantine/core';
export default async function Page({
  params,
}: {
  params: Promise<{ pokemonID: number }>;
}) {
  const { pokemonID } = await params;

  return (
    <Text>
      This would be a page with information about pokemon number {pokemonID}
    </Text>
  );
}
