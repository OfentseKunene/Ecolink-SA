import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

 export default function SignIn() {
    const router = useRouter();
    const[email,setEmail] = useState('');
    const[password,setPassWord] = useState('');

    const HandleSignIn = () => {
      const validEmail = 'ofentsekunene222@gmail.com';
      const validPassword = 'Kunene@03';

      if(email!==validEmail){
        Alert.alert ('Please enter your email');
        return
      }
      if (password!==validPassword){
        Alert.alert('Please enter password');
        return
      }
      
        router.push('/HomePage')
    };

    return(
      <View style = {styles.container}>
        <Text style = {styles.logo}>Ec🍀LinkSA</Text>
        <Text style = {styles.heading}>Business Portal</Text>
        <Text style = {styles.title}>Sign In</Text>
        <TextInput 
          style ={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType ="email-address"
          value ={email}
          onChangeText={setEmail}
        />
        <TextInput 
          style ={styles.input}
          placeholder ="Password"
          secureTextEntry
          value={password}
          onChangeText ={setPassWord}
        />

        <TouchableOpacity style ={styles.button} onPress={HandleSignIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Link href="/ForgotPassword"><Text style={styles.forgotPasswordText}>Forgot Password?</Text></Link>
        </TouchableOpacity>

        <TouchableOpacity >
          <Link href="/Registration"><Text style={styles.createaccountText}>Create account</Text></Link>
        </TouchableOpacity>

        <TouchableOpacity>
            <Link href = "/BusinessDocuments"><Text style ={styles.documentsText}>Submit Documents</Text></Link>
        </TouchableOpacity>
      </View>
    );
   } 

   const styles = StyleSheet.create({
    container:{
      flex:1,
      justifyContent:'center',
      paddingHorizontal: 30,
      backgroundColor: 'white',
    },
    logo:{
      fontSize: 38,
      fontWeight: 'bold',
      color: '#2e7d32',
      marginBottom: 10,
      textAlign: 'center',
    },
    heading:{
        fontSize:32,
        fontWeight:'bold',
        marginBottom:30,
        textAlign:'center',
        color:'black',
    },
    title:{
      fontSize:28,
      fontWeight:'bold',
      marginBottom:30,
      textAlign:'center',
      color:'black',
    },
    input:{
      height: 50,
      borderColor: 'forestgreen',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 15,
      marginBottom: 20,
      backgroundColor: 'white',
    },
     button: {
      backgroundColor: 'forestgreen',
      paddingVertical: 15,
      borderRadius: 8,
      alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  forgotPasswordText:{
    color:'forestgreen',
    textAlign:'center',
    marginTop:10,
    fontWeight:'500',
  },
  createaccountText:{
    color:'forestgreen',
    textAlign:'center',
    marginTop:10,
    fontWeight:'500',
  },
   documentsText:{
    color:'forestgreen',
    textAlign:'center',
    marginTop:10,
    fontWeight:'500',
   }
 });