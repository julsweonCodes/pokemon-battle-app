import { BarChart } from '@mantine/charts';
import { Text, Stack } from '@mantine/core';
export default function Page() {
  const data = [
    {
      month: 'Bulbasaur',
      BattlesWon: 1200,
      BattlesLost: 900,
      AttacksUsed: 200,
    },
  ];
  return (
    <Stack>
      <Text> We can do charts too - probably some cool pokemon stats here</Text>
      <BarChart
        h={300}
        data={data}
        dataKey="month"
        series={[
          { name: 'BattlesWon', color: 'blue.6' },
          { name: 'BattlesLost', color: 'red.6' },
          { name: 'AttacksUsed', color: 'teal.6' },
        ]}
        tickLine="y"
      />
    </Stack>
  );
}
