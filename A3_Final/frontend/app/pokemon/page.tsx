import { Text, Stack, Image, Group } from '@mantine/core';
import Pokemon from '@/app/components/pokemon/pokemon';
export default function Page() {
  return (
    <Stack>
      <Text>This is the page where we can select all the pokemon</Text>
      <Group>
        <Pokemon name="Bulbasaur" number={'001'} />
      </Group>
    </Stack>
  );
}
