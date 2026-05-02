import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayOut () {
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: "#007AFF"}}>
            <Tabs.Screen
            name="dashboard"
            options={{
                title: "Home",
                tabBarIcon: ({color}) => (
                <Ionicons name="home" size={28} color={color}/>
                ),
            }}
            />
            <Tabs.Screen
            name="profile"
            options={{
                title: "profile",
                tabBarIcon: ({color}) => (
                <Ionicons name="person" size={28} color={color}/>
                ),
            }}
            /> 
        </Tabs>
    );
}