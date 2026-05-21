import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Esto registrará automáticamente las pantallas que estén en la carpeta app */}
      <Stack.Screen name="index" /> 
      {/* Si quieres usar las de src/screens, lo ideal es moverlas a la carpeta 'app' */}
    </Stack>
  );
}