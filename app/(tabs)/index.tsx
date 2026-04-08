import { Button } from "@react-navigation/elements";
import { useState } from "react";
import {ScrollView,  View, Text, Image,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "@/styles/main";
import { Collapsible } from "@/components/ui/collapsible";
import { ExternalLink } from "@/components/external-link";
import { ThemedText } from "@/components/themed-text";
export default function HomeScreen() {
  const [greeting, setGreeting] = useState("Welcome");

  const changeGreeting = () => {
    if (greeting === "Welcome") {
      setGreeting("Goodbye");
    } else {
      setGreeting("Welcome");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
    <ScrollView>
      <Image   style={{height: 200, width: 150}}
      source = {{
 uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6YMXWzod5ZemmePlmmTyNnSgGkjgg-It3Rw&s"
}}/>
<Image
          source={require('@/assets/images/icon.png')}
          style={{ width: 100, height: 100, alignSelf: 'center' }}
        />

        <View style={ styles.box}>
        <Text style={styles.text}>{greeting} TechCrush 1 </Text>
        </View>
        <Button style={ styles.button} onPressIn={changeGreeting}>click me</Button>
    
    </ScrollView>
    </SafeAreaView>
  );
}

