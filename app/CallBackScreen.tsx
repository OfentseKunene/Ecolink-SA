import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { supabase } from "../supabase";

export default function AuthCallBackScreen(){

    const router = useRouter();

    useEffect(() => {
        const handleDeepLink = async (event:{url:string}) => {
            const {data,error} = await supabase.auth.exchangeCodeForSession(event.url);

            if(error){
                console.error("Auth error:", error.message);
            } else {
                console.log("User session:", data.session);
                router.replace("/CustomerSignIn")
            }
            
        };

        const subscription = Linking.addEventListener("url",handleDeepLink);

        Linking.getInitialURL().then((url) => {
            if(url) handleDeepLink({url});
        });

        return () => subscription.remove();
    },[]);

    return (
        <View className = "flex-1 items-center justify-center">
            <Text>Finishing sign in</Text>
        </View>
    );
}