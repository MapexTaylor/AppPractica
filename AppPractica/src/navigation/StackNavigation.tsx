import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import TabsNavigation from "./TabsNavigation";
import ClientSearchScreen from "../screens/ClientSearchScreen";


export type RootStackParamList = {
    Login: undefined;
    Home: undefined;
    UserTabs: undefined;
    ClientSearch: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator(){
    return(
        <Stack.Navigator initialRouteName="Login" screenOptions={{headerShown: false}}>
            <Stack.Screen name="Login" component={LoginScreen}/>
            <Stack.Screen name="Home" component={HomeScreen}/>
            <Stack.Screen name="UserTabs" component={TabsNavigation}/>
            <Stack.Screen name="ClientSearch" component={ClientSearchScreen}/>
        </Stack.Navigator>
    )
}

