import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // We'll use our custom header
        gestureEnabled: true,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{
          title: "Home",
        }}
      />
      <Stack.Screen 
        name="result" 
        options={{
          title: "Breed Analysis",
          gestureEnabled: true,
        }}
      />
    </Stack>
  );
}
