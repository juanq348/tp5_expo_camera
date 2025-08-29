import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";

export default function Login(){
    return(
        <View style = {{flex: 1, padding: 24, alignItems:"center", justifyContent:"center", gap:16}}>
            <Text style={{fontWeight:"bold", fontSize:25}}>Bienvenido</Text>

            <Link href="/camara" asChild>
                <Pressable style={{backgroundColor:"#111827", paddingVertical:12, paddingHorizontal:20, borderRadius:20}}>
                    <Text style={{color:"white", fontWeight:"bold", fontSize:20}}>Ingresar con Rostro</Text>
                </Pressable>
            </Link>

            <Link href="/camaraRegister" asChild>
                <Pressable style={{backgroundColor:"#111827", paddingVertical:12, paddingHorizontal:20, borderRadius:20}}>
                    <Text style={{color:"white", fontWeight:"bold", fontSize:20}}>Registrar Rostro</Text>
                </Pressable>
            </Link>
        </View>
    )
}