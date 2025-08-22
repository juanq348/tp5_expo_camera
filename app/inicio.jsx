import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Inicio(){
    const router = useRouter();
    return(
        <View style={{flex:1, padding:24, alignItems:"center", justifyContent:"center", gap:16}}>
            <Text style={{fontSize:25, fontWeight:"black"}}>Login exitoso</Text>
            <Pressable onPress={() => router.replace("/")} style={{backgroundColor:"#111827", padding:12, borderRadius:20}}>
            <Text style={{color:"white", fontSize:20, fontWeight:"black"}}>Cerrar Sesión</Text>
            </Pressable>
        </View>
    )
}