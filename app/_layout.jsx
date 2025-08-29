import { Stack } from "expo-router";

export default function RootLayout(){
  return(
    <Stack screenOptions={{headerTitleAlign: "center"}}>
      <Stack.Screen name="index" options={{title: "Login"}}/>
      <Stack.Screen name="camara" options={{title: "Ingresar con rostro"}}/>
      <Stack.Screen name="camaraRegister" options={{title: "Registrar rostro"}}/>
      <Stack.Screen name="inicio" options={{title:"inicio"}}/>
    </Stack>
  );
}