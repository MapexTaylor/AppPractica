import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View, Text, StyleSheet, Image } from "react-native";
import { RootStackParamList } from "../navigation/StackNavigation";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props){

    return(
        <View style={styles.wrapper}>
            <View style = {styles.container}>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper:{
        alignItems: 'center'
    },
    container:{

    },
    title:{
        fontWeight:'bold',
        fontSize:25,
        marginBottom:10,
        textAlign:'center'
    },
    input:{
        
    },
    image:{
        width:150,
        height:200,
        resizeMode:"contain",
    }
})