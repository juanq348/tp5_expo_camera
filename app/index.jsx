import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";

export default function Login(){
    return(
        <View style = {{flex: 1, padding: 24, alignItems:"center", justifyContent:"center", gap:16}}>
            <Text style={{fontStyle:24, fontWeight:"bold", fontSize:25}}>Bienvenido</Text>

            <Link href="/camara" asChild>
                <Pressable style={{backgroundColor:"#111827", paddingVertical:12, paddingHorizontal:20, borderRadius:20}}>
                    <Text style={{color:"white", fontWeight:"black", fontSize:20}}>Iniciar Sesión con Cámara</Text>
                </Pressable>
            </Link>
        </View>
    )
}