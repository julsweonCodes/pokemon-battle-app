'use client'
import { AppShell, Button, ButtonGroup, Stack, Burger, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconBrandMantine, IconHome } from "@tabler/icons-react";
export default function MainAppShell({ children }: { children: React.ReactNode }){

    return (
        <AppShell
        header={{ height: 60 }}
        navbar={{
          width: '10vw',
          breakpoint: 'sm',
        }}
        padding="md"
      >

<AppShell.Header>
        <Group h="100%" px="md">
 
          <Text size="xl">Pokemon App Team 38 CS6310</Text>
        </Group>
      </AppShell.Header>
        <AppShell.Navbar p="md">
          <Stack align="center">
          <IconBrandMantine/>
          </Stack>
      
        <Stack align="center" justify="space-between" h="70vh" mt="10vh">
        
            <Stack gap="lg">
                <Button variant="light" component="a" href="/pokemon">
                     Pokemon
                </Button>
                <Button variant="light" component="a" href="/battle">
                     Battles
                </Button>
                <Button variant="light" component="a" href="/statistics">
                     Statistics
                </Button>
            </Stack>
            <IconHome/>
        </Stack>
        </AppShell.Navbar>
  
        <AppShell.Main>{children}</AppShell.Main>
      </AppShell>
    )
}