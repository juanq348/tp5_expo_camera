import { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";

export default function Camara(){
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [ ready, setReady ] = useState(false);
    const [ processing, setProcessing ] = useState(false);
    const cameraRef = useRef(null);

    if(!permission){
        return(
            <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
                <ActivityIndicator/>
            </View>
        );
    }

    if (!permission.granted){
        return(
            <View style={{flex:1, alignItems:"center", justifyContent:"center", padding:24}}>
                <Text style={{textAlign:"center", marginBottom:12}}>Se necesita el permiso de la cámara para acceder.</Text>
                <Pressable onPress={requestPermission} style={{backgroundColor:"#111827", padding:12, borderRadius: 10}}>
                    <Text style={{color:"white", fontWeight:"black"}}>Conceder Permiso</Text>
                </Pressable>
            </View>
        );
    }

    const handleSimulate = async() =>{
        if(!ready) return;
        setProcessing(true);

        try {
            await cameraRef.current?.takePictureAsync({
                quality:1,
                base64:false,
                skipProcessing: true
            })
        } catch {}

        setTimeout(() =>{
            setProcessing(false);
            router.replace("/inicio");
        }, 1200);
    };

    return(
        <View style={{flex: 1}}>
            <CameraView ref={cameraRef} style={{flex:1}} facing="front" onCameraReady={() => setReady(true)} />
            <View style={{position:"absolute", left:0, right:0, bottom:0, padding:16, backgroundColor:"rgba(0,0,0,0.45)", alignItems:"center", gap:10}}>
                <Text style={{color:"white"}}>
                    Ubica tu rostro para iniciar sesión
                </Text>

                <Pressable disabled={!ready || processing} onPress={handleSimulate} style={{opacity: !ready || processing ? 0.6:1, backgroundColor:"white", paddingVertical:12, paddingHorizontal:20, borderRadius:999}}>
                    <Text style={{fontWeight:"bold"}}>{processing ? "Procesando..." : "Reconocer"}</Text>
                </Pressable>

                <Pressable onPress={() => router.back()} style={{backgroundColor:"black", paddingVertical:12, paddingHorizontal:20, borderRadius:999}}>
                    <Text style = {{color:"white", textDecorationColor:"underline", fontWeight:"bold"}}>Volver</Text>
                </Pressable>
            </View>
        </View>
    )
}