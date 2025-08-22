import { Stack } from "expo-router";

export default function RootLayout(){
  return(
    <Stack screenOptions={{headerTitleAlign: "center"}}>
      <Stack.Screen name="index" options={{title: "Login"}}/>
      <Stack.Screen name="camara" options={{title: "Reconocimiento"}}/>
      <Stack.Screen name="inicio" options={{title:"inicio"}}/>
    </Stack>
  );
}