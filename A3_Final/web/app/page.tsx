'use client';
import { Button, Container, Stack, Title, Group } from '@mantine/core';
import Link from 'next/link';

export default function Home() {
  return (
    <Container size="lg" py="xl">
      <Title order={1} ta="center" mb="xl">Pokémon Management System</Title>
      
      <Stack>
        <Group justify="center">
          <Link href="/pokemon" passHref>
            <Button component="a" size="lg" color="blue">
              Pokemon List
            </Button>
          </Link>
          
          <Link href="/battle" passHref>
            <Button component="a" size="lg" color="red">
              Battle Arena
            </Button>
          </Link>
          
          <Link href="/tournaments" passHref>
            <Button component="a" size="lg" color="green">
              Tournaments
            </Button>
          </Link>
        </Group>
        
        <Group justify="center" mt="md">
          <Link href="/api/debug" passHref>
            <Button component="a" variant="outline">
              Database Debug
            </Button>
          </Link>
        </Group>
      </Stack>
    </Container>
  );
}
