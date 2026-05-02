//import { Link } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";
import { useRouter } from "expo-router";
//import {Link} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
export default  function Home() {

  

  const navigator = useRouter();

  interface User{
    name:string;
    email: string;
    age: number;

  }

  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[age, setAge] = useState( 0);
  const[users, setUsers ] = useState<User[]>([]); 
  //const { user, setUser } = useContext(MyContext);
 // const user = useStore ((state: any) => state.user);
 // const setUser = useStore ((state: any) => state.setUser);

const updateDb = async ( ) => {
  // Removed SQLite functionality
  // Previously: await db.runAsync('INSERT INTO user (name, email, age) VALUES (?, ?, ?)', name, email, age);
  // const result = await db.getAllAsync<User>('SELECT * FROM users');
  // setUsers(result);
  setName("");
  setEmail("");
  setAge(0);
}

 useEffect(() => {
  const fetchData = async () =>{
    const initialName = await AsyncStorage.getItem("name");
  const initialEmail = await AsyncStorage.getItem("email");
  const initialAge = await AsyncStorage.getItem("age");
  if (initialName) setName(initialName);
  if (initialEmail) setEmail(initialEmail);
  if (initialAge) setAge(Number(initialAge));
  }
  fetchData();
 }, []);


   
const handlelogin = () => {
  if (name==="game") {
    alert("welcome to the game");
  }else{
    navigator.push("/profile");
  }
}

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name</Text>
          <TextInput value={name} 
          onChangeText={(value) => {
            setName(value);
            AsyncStorage.setItem("name", value);
            //AsyncStorage.setItem("user-storage", JSON.stringify({ ...user, name: value }));
            
          }}
            style={styles.input}/>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput value={email}
           onChangeText={(value) => {
            setEmail(value);
            AsyncStorage.setItem("email", value)}} 
           style={styles.input}/>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Age</Text>
          <TextInput value={age.toString()} 
          onChangeText={(value) => {
            setAge(Number(value));
            AsyncStorage.setItem("age", value);
          }}
              style={styles.input}/>
        </View>
               <Button onPressIn={()=> {
                updateDb();
               // handlelogin ();
               }}>
     Go to profile</Button>
      </View>
      <View style={{borderBlockColor:'red', padding:10, margin:10}}>
              {users?.map((user:User, i)=>(
                <View key={i}>
                  <Text>Name: {user.name}</Text>
                  <Text>Email:{user.email}</Text>
                  <Text>Age: {user.age}</Text>
                </View>
              ))}
      </View>
    </ScrollView>
  );
}



const styles = StyleSheet.create({
  label: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "gray", padding: 8, marginLeft: 8, marginRight: 8, borderRadius: 4 },
  inputContainer: { marginBottom: 16 },

});