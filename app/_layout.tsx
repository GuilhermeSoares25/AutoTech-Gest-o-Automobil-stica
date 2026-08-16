import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="clientes" />
      <Stack.Screen name="novo-cliente" />
      <Stack.Screen name="veiculos" />
    </Stack>
  );
}