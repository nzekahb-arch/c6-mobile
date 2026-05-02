import { ScrollView, Text, View, } from "react-native";
import { Button } from "@react-navigation/elements";
import { useRouter } from "expo-router";
export default function dashboard () { 
     const navigator = useRouter();
    return ( 
        <ScrollView> 
            <View>
            <Text>
               Welcome to the tabs main page!
            </Text>
            <Button onPress={() =>{ navigator.push("/");}}>
     Go to Home page</Button>
            </View>
        </ScrollView>
    )
}