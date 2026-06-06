import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ProfileScreen from "../components/Tabs/ProfileScreen";
import SettingsScreen from "../components/Tabs/SettingsScreen";
import HomeScreen from "../screens/HomeScreen";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./StackNavigation";
import HistorialScreen from "../components/Tabs/HistorialScreen";


type TabsParamList={
    Profile: undefined;
    Settings:undefined;
    Home: undefined;
    Historial: undefined;
}

type Props = NativeStackScreenProps<RootStackParamList,"UserTabs">;

const Tab = createBottomTabNavigator<TabsParamList>();

export default function TabsNavigation(){
    return(
        <Tab.Navigator 
        screenOptions={{tabBarActiveTintColor: '#1150af'}}>
            <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
                title: "Inicio",
                tabBarIcon:({color, size}) => (
                    <Ionicons name="home" size={size} color={color}/>
                ),    
            }}
            />

            <Tab.Screen
            name="Historial"
            component={HistorialScreen}
            options={{
                title: "Historial",
                tabBarIcon:({color, size}) => (
                    <Ionicons name="clipboard" size={size} color={color}/>
                ),
            }}
            />    


            <Tab.Screen
            name = "Profile"
            component={ProfileScreen}
            options={{
                title: "Perfil",
                tabBarIcon:({color, size}) => (
                    <Ionicons name="person" size = {size} color = {color}/>
                ),
            }}
            />

            <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
                title: "Settings",
                tabBarIcon:({color, size}) => (
                    <Ionicons name="settings" size={size} color={color}/>
                ),
            }}
            />

            
        </Tab.Navigator>

    )
}