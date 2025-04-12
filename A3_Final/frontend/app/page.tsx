'use client';
import { Group, Text, Card, Stack, Button } from '@mantine/core';
import Pokemon from './components/pokemon/pokemon';

export default function Home() {
  return (
    <Group gap="lg" justify="center">
      <Card withBorder w={'40vw'} h={'75vh'}>
        <Stack justify="space-around" h={'100%'}>
          <Card.Section></Card.Section>
          <Card.Section>
            <Pokemon name="Squirtle" number="007" />
          </Card.Section>
          <Card.Section>
            <Stack>
              <Button>Attack</Button>
              <Button>Defend</Button>
            </Stack>
          </Card.Section>
        </Stack>
      </Card>
      <Text fw={700}>VS.</Text>
      <Card withBorder w={'40vw'} h={'75vh'}>
        <Stack justify="space-around" h={'100%'}>
          <Card.Section></Card.Section>
          <Card.Section>
            <Pokemon name="Charmander" number="004" />
          </Card.Section>
          <Card.Section>
            <Stack>
              <Button disabled>Attack</Button>
              <Button disabled>Defend</Button>
            </Stack>
          </Card.Section>
        </Stack>
      </Card>
    </Group>
  );
}
