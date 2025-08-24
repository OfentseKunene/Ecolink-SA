import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { supabase } from "../supabase";

export default function ResetPassword(){
    const[newPassword,setNewPassword] = useState("");
    const router = useRouter();

    const handleUpdatePassword = async () => {
        const{error} = await supabase.auth.updateUser({password:newPassword});

        if(error){
            Alert.alert("Error",error.message);
        } else{
            Alert.alert("Success","password updated successfully");
            router.push("/CustomerSignIn")
        }
    };

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Reset Password</Text>
            <TextInput
                style={styles.input}
                placeholder="New Password"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
            />
            <TouchableOpacity style={styles.button} onPress={handleUpdatePassword}>
                <Text style={styles.buttonText}>Update Password</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "white"
    },
    title:{
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    input:{
        height: 50,
        borderColor: "forestgreen",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    button:{
        backgroundColor: "forestgreen",
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText:{
        color: "white",
        fontSize: 16,
    }
});