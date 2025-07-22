import Entypo from '@expo/vector-icons/Entypo';
import { Link } from 'expo-router';
import React, { useState } from "react";
import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function product(){

  const [isModalVisible, setIsModalVisible] = useState(false);
  
      const handleButtonClick = () => {
        setIsModalVisible(true);
      };
  
      const handleCloseModal = () => {
        setIsModalVisible(false);
      };

    const productDetail = {
       title:'Biodegradable Baby Bottle',
       description: '150ml baby bottle made of recyclable, toxin free material, suitable for new born babies and toddlers, with a soft and flexible teat that mimics the mothers breast making it easy for babies to suckle.',
       description2: '',
       grade:'Grade A',
       price:'R199,99',
    };

    return(
    <ScrollView contentContainerStyle={styles.container}>
        <View style = {styles.container2}>
          <Text></Text>
          <Link href="/Cart"><Entypo name="shopping-cart" size={35} color="forestgreen" /></Link>
        </View>

        <Image source={require('@/assets/images/babyBottle.jpg')} style={styles.image}/>
        <Text style={styles.title}>{productDetail.title}</Text>
        <Text style={styles.description}>{productDetail.description}</Text>
        <Text style={styles.description2}>{productDetail.description2}</Text>
      <View style = {styles.infoRow}>
        <Text style={styles.grade}>{productDetail.grade}</Text>
        <Text style={styles.price}>{productDetail.price}</Text>
      </View>
        
        <TouchableOpacity onPress = {handleButtonClick} style = {styles.button}>
          <Text style = {styles.buttontext}> Add To Cart</Text>
    
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>This Item has been added to your cart!</Text> 
            <Text></Text>
             <TouchableOpacity onPress = {handleCloseModal} style = {styles.button}>
              <Entypo name="thumbs-up" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

        
    </ScrollView>
    );
  }
const styles = StyleSheet.create({
    container:{
        padding:20,
        alignItems:'center',
        backgroundColor:'white',
    },
    infoRow:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%'
    },
    container2: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
  },
    image:{
        width: '100%',
        height: 450,
        borderRadius: 12,
        marginBottom: 20,
    },
    title:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:10,
        color:'forestgreen',
    },
    grade:{
        fontSize:16,
        fontWeight:'600',
        color:'black',
        marginBottom:5,
    },
description:{
        fontSize:16,
        color:'black',
        textAlign:'center',
        marginBottom:15,
    },
    description2:{
        fontSize:16,
        color:'black',
        textAlign:'center',
        marginBottom:15,
    },
    price:{
        fontSize:20,
        fontWeight:'bold',
        color:'black',
        marginBottom:20
    },
    button:{
        backgroundColor:'forestgreen',
        paddingVertical:12,
        paddingHorizontal:30,
        borderRadius:8,
    },
    buttontext:{
        color:'white',
        fontSize:16
    },
    modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
})