import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function BusinessCustomer(){
    return(
        <View style = {styles.container}>
            <Text style = {styles.title}> Register with EcoLinkSA</Text>
            <Text style = {styles.subtitle}> What are you? </Text>
            <View style = {styles.usersContainer}>
                <Link href = "/SupplierRegistration" asChild> 
                    <TouchableOpacity>
                        <View style = {styles.userBox}>
                            <Image source = {require('../assets/images/suppliers.png')} style = {styles.imageButton}/>
                            <Text>Supplier</Text>
                        </View>
                    </TouchableOpacity>
                </Link>

                <Link href = '/CustomerSignIn' asChild>
                    <TouchableOpacity>
                        <View style = {styles.userBox}>
                            <Image source = {require('../assets/images/customer.jpeg')} style = {styles.imageButton}/>
                            <Text>Customer</Text>
                        </View>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
      flex:1,
      justifyContent:'center',
      paddingHorizontal: 30,
      backgroundColor: 'white',
      alignItems: 'center'
    },
    title:{
      fontSize:28,
      fontWeight:'bold',
      textAlign:'center',
      color:'forestgreen',
      marginTop: 0,
      marginBottom: 20,
    },
    subtitle:{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: 'forestgreen',
        marginTop: 20,
    },
    usersContainer:{
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    imageButton:{
        width: 120,
        height: 120,
        resizeMode: 'contain',
        color: 'forestgreen',
        borderRadius: 10,
        padding: 'auto',
    },
    userBox:{
        alignItems: 'center',
        marginHorizontal: 10,
    }


})

