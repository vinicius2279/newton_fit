import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Início' }}
      />
      <Stack.Screen
        name="cadastro"
        options={{ title: 'Cadastro' }}
      />
      <Stack.Screen
        name="planos"
        options={{ title: 'Planos' }}
      />
      
      <Stack.Screen
      name="contratacao"
      options={{ title: 'Contratação' }}
      />
    </Stack>
  );
}
