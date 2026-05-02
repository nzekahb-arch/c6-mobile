import { fetchPosts } from "@/api/api-client";
import { fetchPostsData } from "@/api/axios-client";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function profile () { 
        const [posts, setposts] = useState([]);

        
        useEffect(()=>{
        const fetchData = async () => {
            const data = await fetchPostsData();
            setposts(data);
        }
        fetchData()

        }, []);

      
    return ( 
        <SafeAreaView style={{backgroundColor:"#fff", flex:1}}>
            <ScrollView> 
            <View>
            <Text>
               Welcome to your profile page!
            </Text>
            </View>

            <View>
                {
                    posts.length === 0 ? <ActivityIndicator/> :
                    
                    <View style={{borderBlockColor:'red', padding:10, margin:10}}>
              {posts?.map((post:any, i)=>(
                <View key={i}>
                  <Text>Id: {post?.id}</Text>
                  <Text>Title: {post?.title}</Text>
                  <Text>Body: {post?.body}</Text>
                </View>
              ))}
      </View>
                }
            </View>

            

        </ScrollView>

        </SafeAreaView>
        
    )
}