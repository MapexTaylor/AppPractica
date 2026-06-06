import { useState } from "react";
import { Alert, View, Text, StyleSheet } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";


export default function ClientSearchScreen(){
    const [code, setCode] = useState("");

    const handleSearch = () => {
        if(code === ""){
            Alert.alert("Error", "Ingrese el codigo de reparacion");
            return;
        }

        Alert.alert("Búsqueda", "Buscando informacion de su reparacion")
    }

    return (
        <View style = {styles.wrapper}>
            <View>
                <Text>Consulta de reparación</Text>

                <Text>Ingrese código de reparación</Text>
                <CustomInput 
                placeholder={"Ejemplo: TC-001"} 
                value={code} 
                onChange={setCode}/>

                <CustomButton 
                title={"Buscar"} 
                onPress={handleSearch}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper:{
        flex: 1,
        backgroundColor: "#eaeaea",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    }
})