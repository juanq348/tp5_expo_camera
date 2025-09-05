import { useEffect, useMemo, useState } from "react";
import { View, Text, Pressable, TextInput, FlatList, ActivityIndicator, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";


export default function Inicio(){
    const router = useRouter();
    const { cuil, scannedCode } = useLocalSearchParams();

    const [productos, setProductos ] = useState([
        { id:"1", codigo:"44900000123", nombre:"Leche 1l", precio:2500},
        { id:"2", codigo:"44900000456", nombre:"Harina 1kg", precio:2500},
    ])

    const [editId, setEditId] = useState(null);
    const actual = useMemo(() => productos.find(producto => producto.id === editId) || null,[productos, editId]);

    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() =>{
        if(scannedCode && !editId){
            setCodigo(String(scannedCode));
            Alert.alert("Código leído", String(scannedCode));
        }
    }, [scannedCode, editId]);

    useEffect(() => {
        if(actual){
            setCodigo(String(actual.codigo));
            setNombre(String(actual.nombre));
            setPrecio(String(actual.precio));
        }
    }, [actual]);

    const limpiarForm = () => {
        setEditId(null);
        setCodigo("");
        setNombre("");
        setPrecio("");
    }

    const onGuardar = async () =>{
        if(!codigo.trim() || !nombre.trim() || !precio.trim()){
            Alert.alert("Faltan datos", "Completá código, nombre y precio.");
            return;
        }
        const precioNum = Number(precio);
        if(Number.isNaN(precioNum) || precioNum < 0){
            Alert.alert("Precio inválido", "Ingresá un número válido.");
            return;
        }

        try {
            setSaving(true);
            await new Promise(r => setTimeout(r, 500));

            if(editId){
                setProductos(prev => prev.map(p => p.id === editId ? {...p, codigo, nombre, precio: precioNum} : p));
                Alert.alert("Éxito", "Producto modificado.");
            } else {
                const existe = productos.some(p => String(p.codigo) === String(codigo));
                if(existe){
                    Alert.alert("Código duplicado", "Ya existe un producto con ese código");
                    return;
                }
                setProductos(prev => [{id:Date.now().toString(), codigo, nombre, precio:precioNum}, ...prev]);
                Alert.alert("Éxito", "Producto agregado");
            }
            limpiarForm();
        } catch (error) {
            Alert.alert("Error", String(error?.message||error));
        } finally {
            setSaving(false);
        }
    };

    const onEliminar = async (id) =>{
        Alert.alert("Confirmar", "¿Está seguro que desea eliminar el producto?",[
            {text:"Cancelar", style:"cancel"},
            {text:"Eliminar", style:"destructive", onPress:async()=>{
                try {
                    setDeletingId(id);
                    await new Promise(r => setTimeout(r, 400));
                    setProductos(prev => prev.filter(p => p.id !== id));
                    if(editId === id) limpiarForm();
                    Alert.alert("Éxito", "Producto eliminado");
                } catch (error) {
                    Alert.alert("Error", String(error?.message||error));
                } finally {
                    setDeletingId(null);
                }
            }}
        ]);
    };

    return(
        <View style={{flex:1, padding:24, alignItems:"center", justifyContent:"center", gap:16}}>
            <Text style={{fontSize:25, fontWeight:"bold"}}>¡Bienvenido!</Text>
            { cuil && (
                <Text style={{fontSize:25, marginTop:8}}>CUIL: {cuil}</Text>
            )}

            <View style={{gap:10, padding:12, borderWidth:1, borderColor:"#e5e7eb", borderRadius:12}}>
                <Text style={{fontSize:18, fontWeight:"bold"}}>Gestión de productos</Text>

                <View style={{flexDirection:"row", gap:8, flexWrap:"wrap"}}>
                    <Pressable onPress={() => router.push({pathname:"/camara", params:{mode:"barcode"}})} style={{backgroundColor:"#111827", paddingVertical:10, paddingHorizontal:14, borderRadius:10}}>
                        <Text style={{color:"white", fontWeight:"bold"}}>Escanear código</Text>
                    </Pressable>

                    <Pressable onPress={() => limpiarForm()} style={{backgroundColor:"#e5e7eb", paddingVertical:10, paddingHorizontal:14, borderRadius:10}}>
                        <Text>Nuevo producto</Text>
                    </Pressable>
                </View>

                <View style={{gap:6}}>
                    <Text>Código</Text>
                    <TextInput
                        value={codigo}
                        onChangeText={setCodigo}
                        placeholder="EAN/QR"
                        style={{borderWidth:1, borderColor:"#d1d5db", borderRadius:8, padding:10}}
                    />

                    <Text>Nombre</Text>
                    <TextInput
                        value={nombre}
                        onChangeText={setNombre}
                        placeholder="Nombre del producto"
                        style={{borderWidth:1, borderColor:"#d1d5db", borderRadius:8, padding:10}}
                    />

                    <Text>Precio</Text>
                    <TextInput
                        value={precio}
                        onChangeText={setPrecio}
                        placeholder="$0"
                        keyboardType="numeric"
                        style={{borderWidth:1, borderColor:"#d1d5db", borderRadius:8, padding:10}}
                    />

                    <Pressable onPress={onGuardar} disabled={saving} style={{opacity: saving?0.6:1, backgroundColor:"#111827", padding:12, borderRadius:10, alignItems:"center"}}>
                        { saving ? <ActivityIndicator color="#fff"/> : <Text style={{color:"white", fontWeight:"bold"}}>{editId ? "Guardar cambios": "Agregar"}</Text>}
                    </Pressable>
                </View>
            </View>

            <FlatList data={productos} keyExtractor={(item) => item.id} ItemSeparatorComponent={() => <View style={{height:8}}/>}
                renderItem={({item}) =>(
                    <View style={{padding:12, borderWidth:1, borderColor:"#e5e7eb", borderRadius:12, backgroundColor:"white"}}>
                        <Text style={{fontWeight:"bold"}}>{item.nombre}</Text>
                        <Text style={{color:"#6b7280"}}>Código: {item.codigo}</Text>
                        <Text style={{marginTop:4}}>${item.precio}</Text>

                        <View style={{flexDirection:"row", gap:8, marginTop:8}}>
                            <Pressable onPress={() => setEditId(item.id)} style={{backgroundColor:"#111827", paddingVertical:8, paddingHorizontal:12, borderRadius:8}}>
                                <Text style={{color:"white", fontWeight:"bold"}}>Editar</Text>
                            </Pressable>

                            <Pressable onPress={() => onEliminar(item.id)} style={{backgroundColor:"#ef4444", paddingVertical:8, paddingHorizontal:12, borderRadius:8}}>
                                {deletingId === item.id
                                ? <ActivityIndicator color="#fff"/>
                                : <Text style={{color:"white", fontWeight:"bold"}}>Eliminar</Text>}
                            </Pressable>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text>No hay productos </Text>}
            />

            <Pressable onPress={() => router.replace("/")} style={{backgroundColor:"#111827", padding:12, borderRadius:20, marginTop:8}}>
            <Text style={{color:"white", fontSize:20, fontWeight:"bold"}}>Cerrar Sesión</Text>
            </Pressable>
        </View>
    )
}