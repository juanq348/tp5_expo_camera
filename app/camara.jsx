import { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, ActivityIndicator, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import { recognizeFace } from "../utils/api";

export default function Camara(){
    const router = useRouter();
    const { mode } = useLocalSearchParams();
    const isBarcode = String(mode || "") === "barcode";

    const [permission, requestPermission] = useCameraPermissions();
    const [ ready, setReady ] = useState(false);
    const [ processing, setProcessing ] = useState(false);
    const [scanning, setScanning] = useState(true);
    const cameraRef = useRef(null);

    useEffect(() => {
        if (!permission) return;
        if (!permission.granted) requestPermission();
    },[permission]);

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
                    <Text style={{color:"white", fontWeight:"bold"}}>Conceder Permiso</Text>
                </Pressable>
            </View>
        );
    }

    const handleRecognize = async() =>{
        if(!ready) return;
        setProcessing(true);
        try {
            const photo = await cameraRef.current?.takePictureAsync({
                base64:false, skipProcessing:true
            });
            const data = await recognizeFace({photoUri: photo?.uri});
            console.log("Reconocimiento Respuesta: =>", data);

            if(Array.isArray(data?.matches) && data.matches.length > 0){
                const cuilReconocido = data.matches[0];
                Alert.alert(`Rostro reconocido, coincide con el CUIL: ${cuilReconocido}`);
                router.replace({pathname:"/inicio", params:{cuil: cuilReconocido}});
            }else{
                Alert.alert("No reconocido", data?.message || "No se reconocio tu rostro");
            }
        } catch (err) {
            Alert.alert("Error", String(err?.message || err));
        } finally {
            setProcessing(false);
        }
    };

    const onBarCodeScanned = async ({ type, data}) =>{
        if(!ready || !scanning) return;
        setScanning(false);
        setProcessing(true);
        try {
            const codigo = String(data);
            Alert.alert("Código leído", codigo);
            router.replace({pathname:"/inicio", params: {scannedCode:codigo}});
        } catch (error) {
            Alert.alert("Error", String(error?.message||error));
            setScanning(true);
        }finally{
            setProcessing(false);
        }
    }

    return(
        <View style={{flex: 1}}>
            <CameraView ref={cameraRef} style={{flex:1}} facing={isBarcode ? "back" : "front"} onCameraReady={() => setReady(true)} {...(isBarcode ? {
                barcodeScannerSettings:{
                    barcodeTypes:["qr", "ean13", "ean8"]
                },
                onBarcodeScanned: scanning ? onBarCodeScanned : undefined
            } : {})}
            />

            <View style={{position:"absolute", left:0, right:0, bottom:0, padding:16, backgroundColor:"rgba(0,0,0,0.45)", alignItems:"center", gap:10}}>
                <Text style={{color:"white"}}>
                    {isBarcode ? "Apuntá al QR o código de barras" : "Ubica tu rostro para iniciar sesión"}
                </Text>

                {!isBarcode && (
                <Pressable disabled={!ready || processing} onPress={handleRecognize} style={{opacity: !ready || processing ? 0.6:1, backgroundColor:"white", paddingVertical:12, paddingHorizontal:20, borderRadius:999}}>
                    <Text style={{fontWeight:"bold"}}>{processing ? "Procesando..." : "Reconocer"}</Text>
                </Pressable>)}

                {isBarcode && (
                    <Pressable onPress={() => setScanning(s => !s)} style={{backgroundColor:"white", paddingVertical:10, paddingHorizontal:16, borderRadius:999}}>
                        <Text style={{fontWeight:"bold"}}>{scanning ? "Pausar" : "Reanudar"}</Text>
                    </Pressable>
                )}

                <Pressable onPress={() => router.back()} style={{backgroundColor:"black", paddingVertical:12, paddingHorizontal:20, borderRadius:999}}>
                    <Text style = {{color:"white", textDecorationLine:"underline", fontWeight:"bold"}}>Volver</Text>
                </Pressable>

                {processing && <ActivityIndicator style={{marginTop:8}} color="#fff"/>}
            </View>
        </View>
    )
}