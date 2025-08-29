import { useRef, useState } from "react";
import { View, Pressable, Text, ActivityIndicator, TextInput, Alert} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { registerFace } from "../utils/api";

export default function CamaraRegister(){
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);

    const [ready, setReady] = useState(false);
    const [cuil, setCuil] = useState("");
    const [loading, setLoading] = useState(false);


    if(!permission){
        return(
            <View style={{flex: 1, alignItems:"center", justifyContent:"center"}}>
                <ActivityIndicator/>
            </View>
        );
    }

    if (!permission.granted){
        return(
            <View style={{flex:1, alignItems:"center", justifyContent:"center", padding:24}}>
                <Text style={{textAlign:"center"}}>
                    Se necesita conceder permisos para acceder a la camara
                </Text>
                <Pressable onPress={requestPermission} style={{backgroundColor:"blue", padding:24, borderRadius:12}}>
                    <Text style={{color:"white", fontWeight:"bold"}}>Conceder permisos</Text>
                </Pressable>
            </View>
        );
    }

    const handleRegister = async () =>{
        if (!ready || !cuil.trim()){
            Alert.alert("Falta CUIL", "Ingresa el CUIL antes de tomar la foto");
            return;
        }
        setLoading(true);
        try {
            const photo = await cameraRef.current?.takePictureAsync({
                skipProcessing : true,
                base64 : false
            });
            const resp = await registerFace({ cuil, photoUri: photo?.uri });
            console.log("Registro Respuesta =>", resp);

            Alert.alert("Listo", resp?.message || "Rostro registrado con éxito");
            router.back();
        }catch(err){
            Alert.alert("Error", String(err?.message || err));
        } finally{
            setLoading(false);
        }
    };

    return(
        <View style={{flex:1}}>
            <CameraView ref={cameraRef} style={{flex:1}} facing="front" onCameraReady={() => setReady(true)}/>
            <View style={{left:0, right:0, top:0, padding:16, backgroundColor:"white", gap:10}}>
                <TextInput value={cuil} onChangeText={setCuil} placeholder="CUIL" keyboardType="number-pad" style={{backgroundColor:"white", borderWidth:1, borderColor:"black", borderStyle:"solid", borderRadius:20, paddingHorizontal:10, paddingVertical:10}}/>

                <Pressable disabled={!ready || loading} onPress={handleRegister} style={{opacity:!ready || loading ? 0.6: 1, alignItems:"center", backgroundColor:!ready || loading ? "white":"black", padding:12, borderRadius:999, width:200, borderWidth:3, borderColor:"black", borderStyle:"solid", alignSelf:"center"}}>
                    {loading ? <ActivityIndicator/> : <Text style={{color:"white",fontWeight:"bold"}}>Registrar rostro</Text>}
                </Pressable>

                <Pressable onPress={() => router.back()} style={{alignItems:"center", backgroundColor:"white", padding:12, borderRadius:999, width:200, borderWidth:3, borderColor:"black", borderStyle:"solid", alignSelf:"center"}}>
                    <Text style={{color:"black", fontWeight:"bold"}}>Volver</Text>
                </Pressable>
            </View>
        </View>
    )
}