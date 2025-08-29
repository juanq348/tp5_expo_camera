import { View, Text, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";


export default function Inicio(){
    const router = useRouter();
    const { cuil } = useLocalSearchParams();

    return(
        <View style={{flex:1, padding:24, alignItems:"center", justifyContent:"center", gap:16}}>
            <Text style={{fontSize:25, fontWeight:"bold"}}>¡Bienvenido!</Text>
            { cuil && (
                <Text style={{fontSize:25, marginTop:8}}>CUIL: {cuil}</Text>
            )}

            <Pressable onPress={() => router.replace("/")} style={{backgroundColor:"#111827", padding:12, borderRadius:20, marginTop:8}}>
            <Text style={{color:"white", fontSize:20, fontWeight:"bold"}}>Cerrar Sesión</Text>
            </Pressable>
        </View>
    )
}