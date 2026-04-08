import { Button } from "@react-navigation/elements";
import { useState } from "react";
import { Image, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "@/styles/main";
export default function HomeScreen() {
  const [greeting, setGreeting] = useState("Welcome");
  const [inputValue, setInputValue] = useState("");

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
        <Image
          source={require("@/assets/images/icon.png")}
          style={{ width: 100, height: 100, alignSelf: "center" }}
        />

        <View style={styles.box}>
          <Text style={styles.text}>{greeting} TechCrush 1 </Text>
        </View>

        <Button onPressIn={changeGreeting}>click me</Button>

         <View style={styles.box}>
          <Text style={styles.text}>{inputValue}  </Text>
        </View>

        <View>
          <Text>Email</Text>
          <TextInput
            value={inputValue}
            onChangeText={(text) => {
              setInputValue(text);
            }}
            secureTextEntry
            placeholder="Type here..."
            style={styles.input}
            keyboardType="visible-password"
          />
        </View>

          <View>
          <Text>Password</Text>
          <TextInput
            value={inputValue}
            onChangeText={(text) => {
              setInputValue(text);
            }}
            secureTextEntry
            placeholder="Type here..."
            style={styles.input}
            keyboardType="visible-password"
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
